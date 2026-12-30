namespace ZuesDigitalDesigns.Models;

public sealed record WebAppTier(
    string Slug,
    string ModelLabel,
    string Name,
    string StartingPrice,
    string Turnaround,
    string BestFor,
    IReadOnlyList<string> Deliverables,
    bool IsPopular = false,
    string CtaLabel = "Request This Tier");

public sealed record ServiceAddOn(
    string Slug,
    string Name,
    string StartingPrice,
    string Description,
    string? DetailsController = null,
    string? DetailsAction = null,
    string? DetailsLabel = null);

public static class ServicePricingCatalog
{
    public static IReadOnlyList<WebAppTier> Tiers { get; } =
    [
        new(
            Slug: "starter",
            ModelLabel: "Model 1",
            Name: "Starter / Simple Site",
            StartingPrice: "Starting at $1,200",
            Turnaround: "1–2 weeks",
            BestFor: "Local trades, contractors, and small businesses that need a clean, trustworthy site to get found on Google and bring in calls.",
            Deliverables:
            [
                "Custom mobile-ready informational / brochure site (up to 5 pages)",
                "Local SEO basics and fast-loading page structure",
                "Click-to-call buttons and spam-protected contact / quote form",
                "Domain, SSL certificate, and launch setup assistance"
            ],
            IsPopular: false,
            CtaLabel: "Start With Starter Site"),

        new(
            Slug: "business",
            ModelLabel: "Model 2 · Most Popular",
            Name: "Business / Interactive Site",
            StartingPrice: "Starting at $2,800",
            Turnaround: "3–5 weeks",
            BestFor: "Growing businesses that want customers to search offerings, submit structured quote or intake forms, and browse live database-backed content.",
            Deliverables:
            [
                "Everything in Starter, plus custom interactive sections",
                "Searchable catalog, portfolio, or service directory",
                "Custom intake forms, quote workflows, or email notifications",
                "Database-backed features and straightforward content updates"
            ],
            IsPopular: true,
            CtaLabel: "Start With Business Site"),

        new(
            Slug: "custom-portal",
            ModelLabel: "Model 3",
            Name: "Custom Web App / Portal",
            StartingPrice: "Starting at $5,500",
            Turnaround: "6–10+ weeks",
            BestFor: "Established operations replacing spreadsheets with a tailored customer portal, scheduling tool, or multi-role business dashboard.",
            Deliverables:
            [
                "Secure user accounts, logins, and role-based permissions",
                "Custom business tools (scheduling, job tracking, or client portals)",
                "Third-party API, email, or webhook integrations",
                "Hosted SQL backend, deployment setup, and team handoff walkthrough"
            ],
            IsPopular: false,
            CtaLabel: "Scope a Custom Web App")
    ];

    public static IReadOnlyList<ServiceAddOn> AddOns { get; } =
    [
        new(
            Slug: "docs-sop-pack",
            Name: "Documentation & SOP Starter Pack",
            StartingPrice: "Starting at $450",
            Description: "Plain-English team checklists, onboarding guides, or customer quick-start docs tailored to your new site or daily workflow.",
            DetailsController: "Home",
            DetailsAction: "TechnicalDocs",
            DetailsLabel: "See sample docs"),

        new(
            Slug: "hosting-maintenance",
            Name: "Hosting, Backups & Maintenance",
            StartingPrice: "Starting at $75/mo",
            Description: "Managed hosting, SSL and security updates, automated backups, uptime checks, and small monthly text or photo updates.")
    ];

    public static WebAppTier? FindTierBySlug(string? slug)
    {
        if (string.IsNullOrWhiteSpace(slug))
        {
            return null;
        }

        string trimmed = slug.Trim();
        return Tiers.FirstOrDefault(t =>
            string.Equals(t.Slug, trimmed, StringComparison.OrdinalIgnoreCase));
    }

    public static ServiceAddOn? FindAddOnBySlug(string? slug)
    {
        if (string.IsNullOrWhiteSpace(slug))
        {
            return null;
        }

        string trimmed = slug.Trim();
        return AddOns.FirstOrDefault(a =>
            string.Equals(a.Slug, trimmed, StringComparison.OrdinalIgnoreCase));
    }
}
