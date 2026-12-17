"""Offline tests for local knowledge loading and the FastAPI chat boundary."""

import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import httpx

import main
from prompts import build_system_prompt, load_docs


class FakeOllamaResponse:
    def raise_for_status(self) -> None:
        return None

    async def __aenter__(self) -> "FakeOllamaResponse":
        return self

    async def __aexit__(self, *args: object) -> None:
        return None

    async def aiter_lines(self):
        yield json.dumps({"message": {"content": "Hello"}})
        yield json.dumps({"done": True})


class FakeOllamaClient:
    def __init__(self, *args: object, **kwargs: object) -> None:
        return None

    async def __aenter__(self) -> "FakeOllamaClient":
        return self

    async def __aexit__(self, *args: object) -> None:
        return None

    def stream(self, *args: object, **kwargs: object) -> FakeOllamaResponse:
        return FakeOllamaResponse()


class KnowledgeTests(unittest.TestCase):
    def test_load_docs_is_sorted_and_bounded(self) -> None:
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            (root / "b.md").write_text("second", encoding="utf-8")
            (root / "a.txt").write_text("first", encoding="utf-8")
            (root / "ignored.json").write_text("ignored", encoding="utf-8")

            result = load_docs(root, max_chars=24)

        self.assertLessEqual(len(result), 24)
        self.assertIn("a.txt", result)
        self.assertNotIn("ignored", result)

    def test_docs_prompt_contains_reference_and_scope(self) -> None:
        with tempfile.TemporaryDirectory() as folder:
            (Path(folder) / "reference.md").write_text(
                "Only known facts.",
                encoding="utf-8",
            )
            prompt = build_system_prompt("docs", folder)

        self.assertIn("Answer only from the reference documents", prompt)
        self.assertIn("Only known facts.", prompt)


class ChatApiTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self) -> None:
        transport = httpx.ASGITransport(app=main.app)
        self.client = httpx.AsyncClient(
            transport=transport,
            base_url="http://testserver",
        )

    async def asyncTearDown(self) -> None:
        await self.client.aclose()

    async def test_rejects_missing_internal_key(self) -> None:
        with patch.object(main, "INTERNAL_KEY", "expected-key"):
            response = await self.client.post(
                "/chat",
                json={"mode": "docs", "messages": [{
                    "role": "user",
                    "content": "What is documented?",
                }]},
            )

        self.assertEqual(response.status_code, 401)

    async def test_streams_mocked_ollama_tokens(self) -> None:
        with (
            patch.object(main, "INTERNAL_KEY", "expected-key"),
            patch("main.httpx.AsyncClient", FakeOllamaClient),
        ):
            response = await self.client.post(
                "/chat",
                headers={"X-Internal-Key": "expected-key"},
                json={"mode": "docs", "messages": [{
                    "role": "user",
                    "content": "What is documented?",
                }]},
            )

        self.assertEqual(response.status_code, 200)
        self.assertIn('data: {"token": "Hello"}', response.text)
        self.assertIn('data: {"done": true}', response.text)

    async def test_rejects_unsupported_chat_mode(self) -> None:
        response = await self.client.post(
            "/chat",
            json={"mode": "admin", "messages": [{
                "role": "user",
                "content": "Hello",
            }]},
        )

        self.assertEqual(response.status_code, 422)


if __name__ == "__main__":
    unittest.main()