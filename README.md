# Zues Digital Designs

**Custom Software. Built for the Real Work.**

An ASP.NET Core 10 MVC web application showcasing custom software, operational documentation, and SOPs—paired with an embedded Svelte 5 chat widget and a local FastAPI + Ollama streaming AI service.

---

## Architecture

```mermaid
flowchart LR
    Browser["Browser<br/>(Razor + Bootstrap 5 + &lt;zdd-chat&gt;)"]
    Web["ASP.NET Core 10 MVC<br/>(ZuesDigitalDesigns)"]
    Sql["SQL Server<br/>(EF Core 10)"]
    Smtp["SMTP Server<br/>(MailKit)"]
    Ai["FastAPI Service<br/>(ai-service, loopback)"]
    Ollama["Ollama<br/>(llama3.2:latest)"]

    Browser -->|"HTTP / Antiforgery"| Web
    Web --> Sql
    Web --> Smtp
    Web -->|"POST /chat (X-Internal-Key)"| Ai
    Ai --> Ollama
```

The browser never calls the AI service directly and never sees its shared internal key. All chat requests pass through the MVC app's CSRF-protected `/api/chat/stream` proxy endpoint and stream back as Server-Sent Events (SSE).

---

## Key Features

- **Home & First-Visit Splash** — Turnkey services overview (Custom Software, Operational Documentation, SOP Drafting), tech stack spec plates, and a session-gated Matrix splash animation.
- **Portfolio** — Database-backed showcase (EF Core + SQL Server) displaying up to the 12 newest projects with seeded sample data and a graceful empty-list fallback if the database is unavailable.
- **About** — Background narrative and branding card.
- **Technical Docs & SOPs** — Searchable showcase of sample operational documentation and standard operating procedures.
- **Contact / Quote Requests** — Validated inquiry form protected by antiforgery tokens and a honeypot field, persisted to SQL Server, and forwarded via MailKit SMTP.
- **Embedded AI Chat Widget (`<zdd-chat>`)** — Floating Svelte 5 custom element supporting `docs` and `scoper` modes over SSE streaming via `/api/chat/stream`.

---

## Repository Structure

```text
.
├── .github/workflows/dotnet.yml   # CI: restore, build, and test the .NET solution
├── ZuesDigitalDesigns/            # ASP.NET Core 10 MVC web app
│   ├── Controllers/               # Home, Portfolio, Contact, Services, Chat (API)
│   ├── Data/                      # ApplicationDbContext & seeded portfolio data
│   ├── Migrations/                # EF Core SQL Server migrations
│   ├── Models/                    # Project, ContactInquiry, TechnicalWritingService, ErrorViewModel
│   ├── Services/                  # EmailService (MailKit), ITechnicalWritingService
│   ├── ViewModels/                # TechnicalWritingShowcaseViewModel
│   ├── Views/                     # Razor views and shared layout
│   └── wwwroot/                   # Static assets, CSS, JS (incl. compiled zdd-chat.js)
├── ZuesDigitalDesigns.Tests/      # xUnit unit tests & WebApplicationFactory integration tests
├── ai-service/                    # Local FastAPI + Ollama SSE backend (see ai-service/README.md)
└── chatbot-ui/                    # Svelte 5 + Vite chat widget source (see chatbot-ui/README.md)
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Web App | ASP.NET Core 10 MVC, Razor Views, Bootstrap 5 (CDN) |
| Database | SQL Server, Entity Framework Core 10 |
| Email | MailKit / MimeKit (SMTP with StartTLS) |
| Chat Widget | Svelte 5 (custom element), TypeScript, Vite 6 |
| AI Service | Python, FastAPI, Uvicorn, Ollama (`llama3.2:latest`) |
| Testing | xUnit, EF Core InMemory, `Microsoft.AspNetCore.Mvc.Testing`, Python `unittest`, `svelte-check` |
| CI | GitHub Actions ([`.github/workflows/dotnet.yml`](./.github/workflows/dotnet.yml)) |

---

## Quick Start (Local Development)

### Prerequisites

- **.NET 10 SDK**
- **SQL Server** (local or container)
- **Optional (for AI chat):** Python 3 and [Ollama](https://ollama.com/) with `llama3.2:latest`
- **Optional (to rebuild chat widget):** Node.js & npm

### 1. Configure .NET User Secrets

From the `ZuesDigitalDesigns/` project directory, set your connection string, SMTP credentials, and AI service key (if using chat):

```sh
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "<your-sql-server-connection-string>"
dotnet user-secrets set "Email:Address" "<sender-and-recipient-email>"
dotnet user-secrets set "Email:Host" "<smtp-host>"
dotnet user-secrets set "Email:Port" "587"
dotnet user-secrets set "Email:Password" "<smtp-password>"
dotnet user-secrets set "AiService:BaseUrl" "http://127.0.0.1:8000"
dotnet user-secrets set "AiService:InternalKey" "<shared-random-secret>"
```

### 2. Apply Database Migrations

From `ZuesDigitalDesigns/`:

```sh
dotnet ef database update
```

### 3. Run the Web App

From the repository root:

```sh
dotnet run --project ZuesDigitalDesigns/ZuesDigitalDesigns.csproj
```

Default development URLs from `launchSettings.json`:
- HTTP: `http://localhost:5295`
- HTTPS: `https://localhost:7204` (`--launch-profile https`)

### 4. Companion Services (Optional)

- **AI service (`ai-service/`):** See [`ai-service/README.md`](./ai-service/README.md) to configure `.env` and start FastAPI + Ollama.
- **Chat widget (`chatbot-ui/`):** See [`chatbot-ui/README.md`](./chatbot-ui/README.md) to rebuild `ZuesDigitalDesigns/wwwroot/js/zdd-chat.js`.

---

## Configuration Keys

| Key | Required For | Notes |
|---|---|---|
| `ConnectionStrings:DefaultConnection` | App startup & EF Core | Defaults to a placeholder password (`USE_SECRETS`) in `appsettings.json` |
| `Email:Address` | Contact form email delivery | Used for both sender, notification recipient, and SMTP auth |
| `Email:Host` | Contact form email delivery | SMTP server hostname |
| `Email:Port` | Contact form email delivery | Valid port integer (`1–65535`, typically `587`) |
| `Email:Password` | Contact form email delivery | SMTP password / app password |
| `AiService:BaseUrl` | AI chat proxy | Defaults to `http://127.0.0.1:8000` if omitted |
| `AiService:InternalKey` | AI chat proxy | Must match `INTERNAL_API_KEY` in `ai-service/.env` |

---

## Testing & CI

### .NET Solution (matches CI)

```sh
dotnet restore ZuesDigitalDesigns/ZuesDigitalDesigns.sln
dotnet build ZuesDigitalDesigns/ZuesDigitalDesigns.sln --no-restore
dotnet test ZuesDigitalDesigns/ZuesDigitalDesigns.sln --no-build --verbosity normal
```

### Chat Widget Type Check & Build

```sh
npm --prefix chatbot-ui run check
npm --prefix chatbot-ui run build
```

### AI Service Tests (no live Ollama required)

```sh
cd ai-service
.venv/bin/python -m unittest discover -s tests -v
```

GitHub Actions ([`.github/workflows/dotnet.yml`](./.github/workflows/dotnet.yml)) runs `dotnet restore`, `dotnet build`, and `dotnet test` on pushes and pull requests to `main`.

---

© 2026 Zues Digital Designs LLC. All rights reserved.
