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
}
