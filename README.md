# Zues Digital Designs

**Custom Software. Built for the Real Work.**

An ASP.NET Core 10 MVC web application showcasing custom software, operational documentation, and SOPs—paired with an embedded Svelte 5 chat widget backed directly by Google Gemini streaming.

---

## Architecture

```mermaid
flowchart LR
    Browser["Browser<br/>(Razor + Bootstrap 5 + &lt;zdd-chat&gt;)"]
    Web["ASP.NET Core 10 MVC<br/>(ZuesDigitalDesigns)"]
    Sql["SQL Server / Azure SQL<br/>(EF Core 10 + Retry)"]
    Smtp["SMTP Server<br/>(MailKit StartTLS)"]
    Gemini["Google Gemini API<br/>(gemini-2.5-flash-lite SSE)"]

    Browser -->|"HTTP / Antiforgery / Rate Limit"| Web
    Web --> Sql
    Web --> Smtp
    Web -->|"POST :streamGenerateContent (x-goog-api-key)"| Gemini
```

The browser never calls Gemini directly and never sees `Gemini:ApiKey`. All chat requests pass through the MVC app's feature-flagged, CSRF-protected, IP-rate-limited `/api/chat/stream` endpoint, where `ChatPromptService` combines mode guidance with bounded markdown references from `ZuesDigitalDesigns/Knowledge/` and streams tokens back as Server-Sent Events (SSE).

---

## Key Features

- **Home & First-Visit Splash** — Turnkey services overview (Custom Software, Operational Documentation, SOP Drafting), tech stack spec plates, and a session-gated Matrix splash animation.
- **Portfolio** — Database-backed showcase (EF Core + SQL Server with transient retry-on-failure) displaying up to the 12 newest projects with seeded sample data and a graceful empty-list fallback if the database is unavailable.
- **About** — Background narrative and branding card.
- **Technical Docs & SOPs** — Searchable showcase of sample operational documentation and standard operating procedures.
- **Contact / Quote Requests** — Validated inquiry form protected by antiforgery tokens and a honeypot field, persisted to SQL Server, and forwarded via MailKit SMTP (`try/catch` logged so transient SMTP issues never fail the visitor's confirmation).
- **Feature-Flagged AI Chat Widget (`<zdd-chat>`)** — Svelte 5 custom element supporting `docs` (floating concierge) and `scoper` (Contact page project brief assistant) modes over SSE via `/api/chat/stream`. Gated by `Features:EnableChat` (`false` in Production by default, `true` in Development).

---

## Repository Structure

```text
.
├── .github/workflows/dotnet.yml   # CI: restore, build, and test the .NET solution
├── ZuesDigitalDesigns/            # ASP.NET Core 10 MVC web app
│   ├── Controllers/               # Home, Portfolio, Contact, Services, Chat (API)
│   ├── Data/                      # ApplicationDbContext & seeded portfolio data
│   ├── Knowledge/                 # Bounded markdown references loaded by ChatPromptService
│   ├── Migrations/                # EF Core SQL Server migrations (auto-applied on startup)
│   ├── Models/                    # Project, ContactInquiry, TechnicalWritingService, ErrorViewModel
│   ├── Services/                  # EmailService (MailKit), ChatPromptService, ITechnicalWritingService
│   ├── ViewModels/                # TechnicalWritingShowcaseViewModel
│   ├── Views/                     # Razor views and shared layout
│   └── wwwroot/                   # Static assets, CSS, JS (incl. compiled zdd-chat.js)
├── ZuesDigitalDesigns.Tests/      # xUnit unit tests & WebApplicationFactory integration tests
└── chatbot-ui/                    # Svelte 5 + Vite chat widget source (see chatbot-ui/README.md)
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Web App | ASP.NET Core 10 MVC, Razor Views, Bootstrap 5 (CDN) |
| Database | SQL Server / Azure SQL, Entity Framework Core 10 (`EnableRetryOnFailure`) |
| Email | MailKit / MimeKit (SMTP with `StartTls`) |
| Chat Widget | Svelte 5 (custom element), TypeScript, Vite 6 |
| AI Backend | Direct `IHttpClientFactory` streaming to Google Gemini (`gemini-2.5-flash-lite`) |
| Testing | xUnit, EF Core InMemory, `Microsoft.AspNetCore.Mvc.Testing`, `svelte-check` |
| CI | GitHub Actions ([`.github/workflows/dotnet.yml`](./.github/workflows/dotnet.yml)) |

---

## Quick Start (Local Development)

### Prerequisites

- **.NET 10 SDK**
- **SQL Server** (local or container)
- **Optional (for AI chat):** A Google Gemini API key
- **Optional (to rebuild chat widget):** Node.js & npm

### 1. Configure .NET User Secrets

From the `ZuesDigitalDesigns/` project directory, set your connection string, SMTP credentials, and (optionally) Gemini API key:

```sh
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "<your-sql-server-connection-string>"
dotnet user-secrets set "Email:Address" "<sender-and-recipient-email>"
dotnet user-secrets set "Email:Host" "<smtp-host>"
dotnet user-secrets set "Email:Port" "587"
dotnet user-secrets set "Email:Password" "<smtp-password>"
dotnet user-secrets set "Gemini:ApiKey" "<your-gemini-api-key>"
```

### 2. Apply Database Migrations

Relational migrations run automatically on application startup, or you can apply them explicitly from `ZuesDigitalDesigns/`:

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

### 4. Rebuild Chat Widget (Optional)

See [`chatbot-ui/README.md`](./chatbot-ui/README.md) to rebuild `ZuesDigitalDesigns/wwwroot/js/zdd-chat.js`.

---

## Configuration Keys & Azure Environment Variables

On Azure App Service (Linux), replace `:` with `__` for nested configuration keys:

| Key | Azure Env Var | Notes |
|---|---|---|
| `ConnectionStrings:DefaultConnection` | `ConnectionStrings__DefaultConnection` | Required at boot; placeholder `USE_SECRETS` in `appsettings.json` |
| `Email:Address` | `Email__Address` | Sender, notification recipient, and SMTP auth username |
| `Email:Host` | `Email__Host` | SMTP server hostname |
| `Email:Port` | `Email__Port` | Valid port integer (`1–65535`, use `587` for `StartTls`) |
| `Email:Password` | `Email__Password` | SMTP password / app password |
| `Features:EnableChat` | `Features__EnableChat` | `false` in `appsettings.json`, `true` in `appsettings.Development.json` |
| `Gemini:ApiKey` | `Gemini__ApiKey` | Required when `Features:EnableChat=true` (otherwise `/api/chat/stream` returns `503`) |
| `Gemini:Model` | `Gemini__Model` | Defaults to `gemini-2.5-flash-lite` |
| `Gemini:BaseUrl` | `Gemini__BaseUrl` | Defaults to `https://generativelanguage.googleapis.com/v1beta/` |
| `Gemini:MaxOutputTokens` | `Gemini__MaxOutputTokens` | Defaults to `600` |
| `RateLimiting:ChatPerMinute` | `RateLimiting__ChatPerMinute` | Fixed-window per-IP limit for `/api/chat/stream` (defaults to `12`) |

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

GitHub Actions ([`.github/workflows/dotnet.yml`](./.github/workflows/dotnet.yml)) runs `dotnet restore`, `dotnet build`, and `dotnet test` on pushes and pull requests to `main`.

---

© 2026 Zues Digital Designs LLC. All rights reserved.
