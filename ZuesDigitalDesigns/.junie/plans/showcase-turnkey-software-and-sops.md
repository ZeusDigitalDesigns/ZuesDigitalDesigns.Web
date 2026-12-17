---
sessionId: session-261217-123156-e2l6
---

# Requirements

### Overview & Goals
Present custom software development together with operational documentation and SOP drafting as one turnkey offering—digital tools that connect directly to real shop-floor workflows.

### Scope
- Update the existing homepage, About, Portfolio, and Contact Razor views to explain the combined offering and direct visitors toward a quote.
- Add a technical documentation and SOP destination view, link to it from the navbar, and link the relevant homepage cards to its sections.
- Keep project records database-driven; do not hardcode project-specific claims or alter data models.
- Out of scope: controller/service wiring, new backend behavior, and unrelated `Views/Services` pages.

### Acceptance Criteria
- Homepage messaging clearly connects custom software with practical operating documentation and SOPs.
- About and Portfolio copy reinforce that the work is designed around real business and shop-floor processes.
- The Contact page prompts visitors to describe software and documentation needs.
- A navbar link opens a technical documentation/SOP view, and the documentation and SOP homepage cards target their corresponding sections.
- Existing navigation, quote flow, responsive layout, and project rendering continue to work.
- New HTML/Razor markup follows the user's strict line-length limits.

# Technical Design

### Current Implementation
- `Views/Home/Index.cshtml` contains the home hero, quote/work links, and technology grid. Existing `.hero-section` styling and `.services-section`, `.services-grid`, and `.service-card` patterns in `wwwroot/css/site.css` can support additional positioning without creating a new visual system.
- `Views/Home/About.cshtml` contains the brand narrative and trade-workflow experience.
- `Views/Portfolio/Index.cshtml` renders projects dynamically from the `List<Project>` supplied by `PortfolioController`; `Project.Description`, `Problem`, and `Solution` are database values.
- `Views/Contact/Index.cshtml` contains the existing quote form and its `Project Details` label.
- `ServicesController` and `TechnicalWritingShowcaseViewModel` point toward a separate technical-writing showcase, but the corresponding `Views/Services` files and a concrete `ITechnicalWritingService` implementation are absent.

### Proposed Changes
- Strengthen the home hero and add a compact turnkey-offering explanation using established Bootstrap and service-card classes.
- Refine About and Portfolio page-level copy to highlight how operational documentation and SOP drafting complement software built for actual workflows; keep database-sourced project details intact.
- Add a concise Contact-page prompt and clarify that quote requests can cover software, documentation, or both.
- Add a technical documentation/SOP view with distinct section anchors, a navbar link, and homepage card links to the matching sections.
- Keep changes presentation-only and wrap HTML, attributes, and Razor blocks to comply with the requested line-length limits.

# Testing

### Validation Approach
- Build the ASP.NET Core project to catch Razor compilation errors.
- Review changed `.cshtml` files for the intended software-plus-documentation message, consistent quote links, and compliance with line-length limits.
- Check the home, About, Portfolio, and Contact views at narrow and wide viewport sizes; confirm the portfolio still renders database-driven projects and the contact form remains unchanged functionally.

# Delivery Steps

### ✓ Step 1: Establish the turnkey offer on the homepage
The homepage introduces custom software and shop-floor documentation as a single practical system.
- Revise the hero copy in `Views/Home/Index.cshtml` to foreground the turnkey value proposition.
- Add a concise supporting section for custom software, operational documentation, and SOP drafting using the existing service-card styling conventions in `wwwroot/css/site.css`.
- Preserve the existing quote and portfolio links, responsive Bootstrap structure, and strict line wrapping.

### ✓ Step 2: Reinforce the offer in About and Portfolio views
The About and Portfolio pages connect software work to the real processes and documentation that make it usable.
- Update narrative and page-level copy in `Views/Home/About.cshtml` to position SOPs and operational documentation alongside workflow-focused software.
- Refine the introductory copy in `Views/Portfolio/Index.cshtml` without changing database-driven `Project` content or its rendering contract.
- Keep headings, HTML attributes, and Razor expressions within the requested line-length limits.

### ✓ Step 3: Connect quote requests to software and documentation needs
The Contact page clearly invites inquiries for software, operational documentation, SOPs, or a combined turnkey engagement.
- Add concise explanatory copy and clarify the project-details prompt in `Views/Contact/Index.cshtml`.
- Preserve the existing `ContactInquiry` model binding, anti-forgery token, validation, and form submission behavior.
- Build the project and review the changed Razor views for compilation, responsive layout, message consistency, and line-length compliance.

### ✓ Step 4: Link technical documentation and SOP cards to their showcase sections
Visitors can navigate to a dedicated technical documentation/SOP view from the navbar or directly from the relevant homepage cards.
- Add a technical documentation and SOP showcase view with stable, distinct section IDs.
- Add a navbar link to the new view and make the documentation and SOP cards link to their matching sections.
- Preserve existing navigation and responsive card behavior; keep new markup within the line-length limits.
- Build the project and inspect the resulting Razor views and link targets.