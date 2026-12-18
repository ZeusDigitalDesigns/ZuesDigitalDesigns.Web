using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;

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
}
