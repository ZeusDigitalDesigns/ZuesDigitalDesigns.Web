using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;

namespace ZuesDigitalDesigns.Tests.Integration;

public class ContactFormIntegrationTests
{
    [Fact]
    public async Task SubmitQuote_WithoutAntiforgeryToken_ReturnsBadRequest()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false
        });

        using FormUrlEncodedContent form = new(new Dictionary<string, string>
        {
            ["Name"] = "Taylor Shop",
            ["Email"] = "taylor@shop.test",
            ["Message"] = "Need a quoting system."
        });

        using HttpResponseMessage response = await client.PostAsync("/Contact/SubmitQuote", form);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Empty(factory.GetStoredInquiries());
        Assert.Empty(factory.EmailService.Sent);
    }

    [Fact]
    public async Task SubmitQuote_WithValidTokenAndForm_PersistsEmailsAndRedirectsToThankYou()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false,
            HandleCookies = true
        });
        string token = await factory.GetFormAntiforgeryTokenAsync(client);

        using FormUrlEncodedContent form = new(new Dictionary<string, string>
        {
            ["__RequestVerificationToken"] = token,
            ["Name"] = "Taylor Shop",
            ["BusinessName"] = "Taylor HVAC",
            ["Email"] = "taylor@shop.test",
            ["Message"] = "Need a quoting system and dispatch SOPs."
        });

        using HttpResponseMessage response = await client.PostAsync("/Contact/SubmitQuote", form);

        Assert.Equal(HttpStatusCode.Redirect, response.StatusCode);
        Assert.Equal("/Contact/ThankYou", response.Headers.Location?.OriginalString);

        var inquiry = Assert.Single(factory.GetStoredInquiries());
        Assert.Equal("Taylor Shop", inquiry.Name);
        Assert.Equal("Taylor HVAC", inquiry.BusinessName);

        var sent = Assert.Single(factory.EmailService.Sent);
        Assert.Equal("Taylor Shop", sent.Name);
        Assert.Equal("taylor@shop.test", sent.Email);
    }

    [Fact]
    public async Task SubmitQuote_WithHoneypotField_RedirectsWithoutPersistingOrEmailing()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false,
            HandleCookies = true
        });
        string token = await factory.GetFormAntiforgeryTokenAsync(client);

        using FormUrlEncodedContent form = new(new Dictionary<string, string>
        {
            ["__RequestVerificationToken"] = token,
            ["Name"] = "Spam Bot",
            ["Email"] = "bot@spam.test",
            ["Message"] = "Buy cheap links!",
            ["botTrapWebsite"] = "https://spam.test"
        });

        using HttpResponseMessage response = await client.PostAsync("/Contact/SubmitQuote", form);

        Assert.Equal(HttpStatusCode.Redirect, response.StatusCode);
        Assert.Equal("/Contact/ThankYou", response.Headers.Location?.OriginalString);
        Assert.Empty(factory.GetStoredInquiries());
        Assert.Empty(factory.EmailService.Sent);
    }

    [Fact]
    public async Task SubmitQuote_WhenEmailDeliveryFails_StillPersistsInquiryAndRedirectsToThankYou()
    {
        using TestWebApplicationFactory factory = new();
        factory.EmailService.ExceptionToThrow = new InvalidOperationException("SMTP misconfigured");
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions
        {
            AllowAutoRedirect = false,
            HandleCookies = true
        });
        string token = await factory.GetFormAntiforgeryTokenAsync(client);

        using FormUrlEncodedContent form = new(new Dictionary<string, string>
        {
            ["__RequestVerificationToken"] = token,
            ["Name"] = "Taylor Shop",
            ["BusinessName"] = "Taylor HVAC",
            ["Email"] = "taylor@shop.test",
            ["Message"] = "Need a quoting system and dispatch SOPs."
        });

        using HttpResponseMessage response = await client.PostAsync("/Contact/SubmitQuote", form);

        Assert.Equal(HttpStatusCode.Redirect, response.StatusCode);
        Assert.Equal("/Contact/ThankYou", response.Headers.Location?.OriginalString);

        var inquiry = Assert.Single(factory.GetStoredInquiries());
        Assert.Equal("Taylor Shop", inquiry.Name);
        Assert.Empty(factory.EmailService.Sent);
    }
}
