# Zues Digital Designs AI service

This local FastAPI service streams Ollama replies to the .NET MVC reverse
proxy. It binds to loopback during development; the browser never calls this
service or receives its shared internal key.

## Run locally

1. Copy `.env.example` to `.env` and set `INTERNAL_API_KEY` to a unique random
   value. Keep that value private and use the exact same value in .NET User
   Secrets.
2. From this directory, create and activate a virtual environment, then install
   dependencies:

   ```sh
   python3 -m venv .venv
   source .venv/bin/activate
   python -m pip install -r requirements.txt
   ```

3. Ensure Ollama is running and has the configured model:

   ```sh
   ollama pull llama3.2:latest
   ```

4. From the `ZuesDigitalDesigns` project directory, set the same key and local
   service URL in User Secrets:

   ```sh
   dotnet user-secrets set "AiService:BaseUrl" "http://127.0.0.1:8000"
   dotnet user-secrets set "AiService:InternalKey" "<same-random-value>"
   ```

5. Start this service with `uvicorn main:app --host 127.0.0.1 --port 8000`,
   then run the MVC app. `GET /health` checks both Ollama and the configured
   model.

## Verify without Ollama

Run `python -m unittest discover -s tests` to exercise knowledge loading,
request validation, internal-key protection, and mocked SSE token streaming.