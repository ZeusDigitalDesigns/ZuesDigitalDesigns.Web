using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using ZuesDigitalDesigns.Data;

namespace ZuesDigitalDesigns.Tests.Integration;

public class PageRoutesIntegrationTests
{
    [Theory]
    [InlineData("/", "Zues Digital Designs")]
    [InlineData("/Home/About", "About")]
    [InlineData("/Home/TechnicalDocs", "Technical Docs")]
    [InlineData("/Home/Privacy", "Privacy")]
    [InlineData("/Portfolio", "Portfolio")]
    [InlineData("/Contact", "Contact")]
    [InlineData("/Contact/ThankYou", "Thank You")]
    public async Task GetPageRoute_ReturnsSuccessHtmlWithLayoutAntiforgeryMetaTag(string route, string expectedText)
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = true
        });

        HttpResponseMessage response = await client.GetAsync(route);

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("text/html", response.Content.Headers.ContentType?.MediaType);
        string html = await response.Content.ReadAsStringAsync();
        Assert.Contains(expectedText, html, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("request-verification-token", html);
    }

    [Fact]
    public async Task Portfolio_RendersProjectCarouselsAndServesAllPortfolioImages()
    {
        using TestWebApplicationFactory factory = new();
        using (IServiceScope scope = factory.Services.CreateScope())
        {
            ApplicationDbContext db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            db.Database.EnsureCreated();
        }

        using HttpClient client = factory.CreateClient();
        HttpResponseMessage pageResponse = await client.GetAsync("/Portfolio");
        Assert.Equal(HttpStatusCode.OK, pageResponse.StatusCode);

        string html = await pageResponse.Content.ReadAsStringAsync();
        string[] expectedImages =
        [
            "/images/qrforge-logo.png",
            "/images/portfolio/QRForge-1.png",
            "/images/portfolio/QRForge-2.png",
            "/images/Nexus-logo.png",
            "/images/portfolio/nexus-sports-1.png",
            "/images/portfolio/nexus-sports-2.png",
            "/images/dance-logo.png",
            "/images/portfolio/edsbanner.png",
            "/images/portfolio/edslandingpage.png"
        ];

        foreach (string imagePath in expectedImages)
        {
            Assert.Contains(imagePath, html);

            using HttpResponseMessage imageResponse = await client.GetAsync(imagePath);
            Assert.Equal(HttpStatusCode.OK, imageResponse.StatusCode);
            Assert.Equal("image/png", imageResponse.Content.Headers.ContentType?.MediaType);
        }
    }

    [Theory]
    [InlineData("/")]
    [InlineData("/Home/About")]
    [InlineData("/Contact")]
    [InlineData("/Portfolio")]
    [InlineData("/Home/TechnicalDocs")]
    public async Task Pages_RenderGitHubAndFacebookSocialLinksWithSafeExternalAttributes(string route)
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync(route);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        Assert.Contains("https://github.com/zkimball85", html);
        Assert.Contains("https://www.facebook.com/profile.php?id=61585670681699", html);
        Assert.Contains("rel=\"noopener noreferrer\"", html);
    }

    [Theory]
    [InlineData("/")]
    [InlineData("/Home/About")]
    [InlineData("/Home/TechnicalDocs")]
    [InlineData("/Portfolio")]
    [InlineData("/Contact")]
    public async Task Layout_WhenChatDisabled_OmitsFloatingChatWidgetAndScriptButKeepsBootstrap(string route)
    {
        using TestWebApplicationFactory factory = new() { EnableChat = false };
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync(route);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        Assert.DoesNotContain("<zdd-chat", html);
        Assert.DoesNotContain("zdd-chat.js", html);
        Assert.Contains("bootstrap.bundle.min.js", html);
    }

    [Fact]
    public async Task Layout_InProductionWithoutOverrides_DefaultsChatWidgetToDisabled()
    {
        using TestWebApplicationFactory factory = new() { EnvironmentName = "Production" };
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync("/");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        Assert.DoesNotContain("<zdd-chat", html);
        Assert.DoesNotContain("zdd-chat.js", html);
        Assert.Contains("bootstrap.bundle.min.js", html);
    }

    [Fact]
    public async Task Layout_WhenChatEnabled_RendersFloatingChatWidgetAndScript()
    {
        using TestWebApplicationFactory factory = new() { EnableChat = true };
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync("/");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        Assert.Contains("<zdd-chat", html);
        Assert.Contains("mode=\"docs\"", html);
        Assert.Contains("floating=\"true\"", html);
        Assert.Contains("zdd-chat.js", html);
        Assert.Contains("bootstrap.bundle.min.js", html);
    }

    [Fact]
    public async Task Contact_WhenChatEnabled_RendersScoperChatWidget()
    {
        using TestWebApplicationFactory factory = new() { EnableChat = true };
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync("/Contact");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        Assert.Contains("id=\"project-scoper\"", html);
        Assert.Contains("mode=\"scoper\"", html);
        Assert.Contains("zdd-chat.js", html);
    }

    [Fact]
    public async Task Home_RendersPlainEnglishOutcomesWithoutTechArsenalOrBlockingSplash()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync("/");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        Assert.Contains("Affordable Custom Websites.", html);
        Assert.Contains("Get Found Online", html);
        Assert.Contains("Mobile-Friendly Layout", html);
        Assert.Contains("Business Tools &amp; Team Guides", html);
        Assert.Contains("/Home/TechnicalDocs", html);
        Assert.Contains("/Home/About#under-the-hood", html);

        Assert.DoesNotContain("The Tech Arsenal", html);
        Assert.DoesNotContain(".NET 10", html);
        Assert.DoesNotContain("SQL Server", html);
        Assert.DoesNotContain("matrix-splash", html);
    }

    [Fact]
    public async Task About_RendersUnderTheHoodTechStackFlipCards()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync("/Home/About");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        string decoded = System.Text.RegularExpressions.Regex.Replace(
            WebUtility.HtmlDecode(html),
            @"\s+",
            " ");
        Assert.Contains("id=\"under-the-hood\"", html);
        Assert.Contains("Under the Hood", html);
        Assert.Contains("flip-card--tech", html);
        Assert.Contains("aria-pressed=\"false\"", html);
        Assert.Contains("tech-stack-flip.js", html);
        Assert.Contains("What it does for you", decoded);
        Assert.Contains("Hover or tap to flip", decoded);
        Assert.Contains(".NET 10", decoded);
        Assert.Contains("SQL Server", decoded);
        Assert.Contains("Docker", decoded);
        Assert.Contains("Powers reliable, custom business logic and backend workflows tailored to how your company operates.", decoded);
        Assert.Contains("Runs fast, secure web apps and customer portals built to scale with your business.", decoded);
        Assert.Contains("Keeps customer records, orders, and business data organized, searchable, and safely backed up.", decoded);
        Assert.Contains("Automates repetitive office tasks, data cleanup, and reporting so your team saves hours every week.", decoded);
        Assert.Contains("Makes buttons, forms, and interactive tools respond instantly without frustrating page reloads.", decoded);
        Assert.Contains("Ensures your site looks sharp and works smoothly on phones, tablets, and desktop screens.", decoded);
        Assert.Contains("Packages your app so it runs consistently everywhere—meaning fewer “it worked on my machine” surprises at launch.", decoded);
        Assert.Contains("Tracks every code change safely so updates can be tested, reviewed, and rolled back anytime.", decoded);
    }

    [Fact]
    public async Task TechnicalDocs_RendersPlainEnglishOfferingsComparisonTableAndLowFrictionCta()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync("/Home/TechnicalDocs");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        string decoded = System.Text.RegularExpressions.Regex.Replace(
            WebUtility.HtmlDecode(html),
            @"\s+",
            " ");
        Assert.Contains("Onboarding new hires", decoded);
        Assert.Contains("opening/closing checklists", decoded);
        Assert.Contains("Repeatable customer", decoded);
        Assert.Contains("Which One Do I Need?", decoded);
        Assert.Contains(
            "Not sure what you need? Tell me what's slowing you down and I'll point you to the right option.",
            decoded);
        Assert.Contains("/Contact?topic=docs", html);
        Assert.Contains("SOP-HVAC-104", html);
        Assert.Contains("QSG-SW-402", html);
    }

    [Fact]
    public async Task ServicesTechnicalWritingAndDetails_RenderSeededPlainEnglishOfferings()
    {
        using TestWebApplicationFactory factory = new();
        using (IServiceScope scope = factory.Services.CreateScope())
        {
            ApplicationDbContext db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            db.Database.EnsureCreated();
        }

        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage listResponse = await client.GetAsync("/Services/TechnicalWriting");
        Assert.Equal(HttpStatusCode.OK, listResponse.StatusCode);
        string listHtml = await listResponse.Content.ReadAsStringAsync();
        Assert.Contains("Step-by-Step Team Checklists &amp; Playbooks", listHtml);
        Assert.Contains("Standard Operating Procedure (SOP)", listHtml);
        Assert.Contains("/Services/ServiceDetails/1", listHtml);
        Assert.Contains("/Contact?topic=docs", listHtml);

        using HttpResponseMessage detailResponse = await client.GetAsync("/Services/ServiceDetails/1");
        Assert.Equal(HttpStatusCode.OK, detailResponse.StatusCode);
        string detailHtml = await detailResponse.Content.ReadAsStringAsync();
        Assert.Contains("Step-by-Step Team Checklists &amp; Playbooks", detailHtml);
        Assert.Contains("SOP-HVAC-104", detailHtml);
        Assert.Contains("SOP-MFG-208", detailHtml);
    }

    [Fact]
    public async Task ServicesSamplePdf_ServesKnownKnowledgePdfAndRejectsTraversal()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage pdfResponse = await client.GetAsync(
            "/Services/SamplePdf?file=SOP-HVAC-104_%20Commercial%20RTU%20Preventive%20Maintenance.pdf");
        Assert.Equal(HttpStatusCode.OK, pdfResponse.StatusCode);
        Assert.Equal("application/pdf", pdfResponse.Content.Headers.ContentType?.MediaType);

        using HttpResponseMessage blockedResponse = await client.GetAsync(
            "/Services/SamplePdf?file=../appsettings.json");
        Assert.Equal(HttpStatusCode.NotFound, blockedResponse.StatusCode);
    }

    [Fact]
    public async Task Contact_WithDocsTopic_RendersPlainEnglishGuidanceAndStarterMessage()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync("/Contact?topic=docs");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        Assert.Contains("Not sure which document fits?", html);
        Assert.Contains("What&#x27;s slowing us down right now:", html);
    }

    [Theory]
    [InlineData("/")]
    [InlineData("/Services")]
    public async Task HomeAndServices_RenderThreeWebAppTiersPricingAddOnsAndContactLinks(string route)
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync(route);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        Assert.Contains("Starter / Simple Site", html);
        Assert.Contains("Business / Interactive Site", html);
        Assert.Contains("Custom Web App / Portal", html);
        Assert.Contains("Starting at $1,200", html);
        Assert.Contains("Starting at $2,800", html);
        Assert.Contains("Starting at $5,500", html);
        Assert.Contains("Documentation &amp; SOP Starter Pack", html);
        Assert.Contains("Hosting, Backups &amp; Maintenance", html);
        Assert.Contains("/Contact?tier=starter", html);
        Assert.Contains("/Contact?tier=business", html);
        Assert.Contains("/Contact?tier=custom-portal", html);
        Assert.Contains("/Contact?addon=docs-sop-pack", html);
        Assert.Contains("/Contact?addon=hosting-maintenance", html);
    }

    [Fact]
    public async Task Contact_WithSelectedTier_RendersSelectionBannerAndCarriesTierIntoForm()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.GetAsync("/Contact?tier=business");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        string html = await response.Content.ReadAsStringAsync();
        string decoded = WebUtility.HtmlDecode(html);
        Assert.Contains("Selected Tier:", decoded);
        Assert.Contains("Business / Interactive Site", decoded);
        Assert.Contains("Starting at $2,800", decoded);
        Assert.Contains("3–5 weeks", decoded);
    }
}
