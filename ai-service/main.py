"""Local FastAPI bridge between the MVC app and Ollama."""

from __future__ import annotations

import json
import os
import secrets
from collections.abc import AsyncIterator
from pathlib import Path
from typing import Literal

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, Header, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, ConfigDict, Field, field_validator

from prompts import build_system_prompt

SERVICE_DIRECTORY = Path(__file__).resolve().parent
load_dotenv(SERVICE_DIRECTORY / ".env")

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://127.0.0.1:11434").rstrip("/")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "llama3.2:latest")
INTERNAL_KEY = os.getenv("INTERNAL_API_KEY", "")
KNOWLEDGE_DIR = Path(os.getenv("KNOWLEDGE_DIR", "knowledge"))
if not KNOWLEDGE_DIR.is_absolute():
    KNOWLEDGE_DIR = SERVICE_DIRECTORY / KNOWLEDGE_DIR

app = FastAPI(title="ZuesDigitalDesigns AI Microservice")


class Turn(BaseModel):
    model_config = ConfigDict(extra="forbid")

    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=4000)

    @field_validator("content")
    @classmethod
    def content_must_not_be_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Message content must not be blank.")
        return value


class ChatPayload(BaseModel):
    model_config = ConfigDict(extra="forbid")

    mode: Literal["scoper", "docs"]
    messages: list[Turn] = Field(min_length=1, max_length=20)


def _event(data: dict[str, object]) -> str:
    return f"data: {json.dumps(data, ensure_ascii=False)}\n\n"


@app.get("/health")
async def health() -> dict[str, str]:
    """Report ready only when Ollama and the configured model are available."""
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            response = await client.get(f"{OLLAMA_URL}/api/tags")
            response.raise_for_status()
    except httpx.HTTPError as error:
        raise HTTPException(
            status_code=503,
            detail="Ollama is unavailable.",
        ) from error

    try:
        available_models = {
            model.get("name", model.get("model"))
            for model in response.json().get("models", [])
            if isinstance(model, dict)
        }
    except (AttributeError, ValueError) as error:
        raise HTTPException(
            status_code=503,
            detail="Ollama returned an invalid model list.",
        ) from error
    if OLLAMA_MODEL not in available_models:
        raise HTTPException(
            status_code=503,
            detail="The configured Ollama model is unavailable.",
        )

    return {"status": "ok", "model": OLLAMA_MODEL}


@app.post("/chat")
async def chat_stream(
    payload: ChatPayload,
    x_internal_key: str = Header(default=""),
) -> StreamingResponse:
    """Stream only validated chat turns from the trusted MVC reverse proxy."""
    if not INTERNAL_KEY:
        raise HTTPException(
            status_code=503,
            detail="AI service authentication is not configured.",
        )
    if not secrets.compare_digest(x_internal_key, INTERNAL_KEY):
        raise HTTPException(status_code=401, detail="Invalid internal API key.")
    if payload.messages[-1].role != "user":
        raise HTTPException(
            status_code=422,
            detail="The latest chat message must be from the user.",
        )

    messages = [
        {
            "role": "system",
            "content": build_system_prompt(payload.mode, KNOWLEDGE_DIR),
        },
        *(turn.model_dump() for turn in payload.messages),
    ]

    async def stream() -> AsyncIterator[str]:
        try:
            timeout = httpx.Timeout(
                connect=10.0,
                read=None,
                write=10.0,
                pool=5.0,
            )
            async with httpx.AsyncClient(timeout=timeout) as client:
                async with client.stream(
                    "POST",
                    f"{OLLAMA_URL}/api/chat",
                    json={
                        "model": OLLAMA_MODEL,
                        "messages": messages,
                        "stream": True,
                    },
                ) as response:
                    response.raise_for_status()
                    async for line in response.aiter_lines():
                        if not line:
                            continue

                        chunk = json.loads(line)
                        message = chunk.get("message", {})
                        token = message.get("content", "")
                        if isinstance(token, str) and token:
                            yield _event({"token": token})
                        if chunk.get("done"):
                            break

            yield _event({"done": True})
        except (httpx.HTTPError, json.JSONDecodeError, TypeError):
            yield _event({"error": "The AI service could not complete this request."})

    return StreamingResponse(
        stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache, no-transform",
            "X-Accel-Buffering": "no",
        },
    )