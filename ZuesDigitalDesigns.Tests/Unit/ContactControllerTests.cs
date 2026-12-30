using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging.Abstractions;
using ZuesDigitalDesigns.Controllers;
using ZuesDigitalDesigns.Data;
using ZuesDigitalDesigns.Models;
using ZuesDigitalDesigns.Services;

namespace ZuesDigitalDesigns.Tests.Unit;

public class ContactControllerTests
{
    private sealed class RecordingEmailService : EmailService
    {
        public List<(string Name, string Email, string Body)> Sent { get; } = [];
        public Exception? ExceptionToThrow { get; init; }

        public RecordingEmailService()
            : base(new ConfigurationBuilder().Build())
        {
        }

        public override Task SendEmailAsync(string name, string emailAddress, string messageBody)
        {
            if (ExceptionToThrow is not null)
            {
                throw ExceptionToThrow;
            }

            Sent.Add((name, emailAddress, messageBody));
            return Task.CompletedTask;
        }
    }

    private static ApplicationDbContext CreateContext()
    {
        DbContextOptions<ApplicationDbContext> options = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new ApplicationDbContext(options);
    }

    private static ContactInquiry ValidInquiry() => new()
    {
        Name = "Sam Foreman",
        BusinessName = "Summit Trades",
        Email = "sam@summit.test",
        Message = "We need custom quoting software."
    };

    [Fact]
    public void IndexAndThankYou_ReturnViewResults()
    {
        using ApplicationDbContext context = CreateContext();
        ContactController controller = new(context, new RecordingEmailService(), NullLogger<ContactController>.Instance);

        Assert.IsType<ViewResult>(controller.Index());
        Assert.IsType<ViewResult>(controller.ThankYou());
    }

    [Fact]
    public void Index_WithDocsTopic_PrepopulatesStarterMessageAndPrompt()
    {
        using ApplicationDbContext context = CreateContext();
        ContactController controller = new(context, new RecordingEmailService(), NullLogger<ContactController>.Instance);

        ViewResult view = Assert.IsType<ViewResult>(controller.Index("docs"));
        ContactInquiry model = Assert.IsType<ContactInquiry>(view.Model);
        Assert.Contains("What's slowing us down", model.Message);
        Assert.NotNull(view.ViewData["DocsCtaPrompt"]);
    }

    [Theory]
    [InlineData("starter", "Starter / Simple Site", "Starting at $1,200")]
    [InlineData("business", "Business / Interactive Site", "Starting at $2,800")]
    [InlineData("custom-portal", "Custom Web App / Portal", "Starting at $5,500")]
    public void Index_WithKnownTier_CarriesTierIntoViewDataAndStarterMessage(
        string tierSlug,
        string expectedName,
        string expectedPrice)
    {
        using ApplicationDbContext context = CreateContext();
        ContactController controller = new(context, new RecordingEmailService(), NullLogger<ContactController>.Instance);

        ViewResult view = Assert.IsType<ViewResult>(controller.Index(tier: tierSlug));
        ContactInquiry model = Assert.IsType<ContactInquiry>(view.Model);
        WebAppTier selectedTier = Assert.IsType<WebAppTier>(view.ViewData["SelectedTier"]);

        Assert.Equal(expectedName, selectedTier.Name);
        Assert.Contains(expectedName, model.Message);
        Assert.Contains(expectedPrice, model.Message);
    }

    [Fact]
    public void Index_WithKnownAddOn_CarriesAddOnIntoViewDataAndStarterMessage()
    {
        using ApplicationDbContext context = CreateContext();
        ContactController controller = new(context, new RecordingEmailService(), NullLogger<ContactController>.Instance);

        ViewResult view = Assert.IsType<ViewResult>(controller.Index(addon: "docs-sop-pack"));
        ContactInquiry model = Assert.IsType<ContactInquiry>(view.Model);
        ServiceAddOn selectedAddOn = Assert.IsType<ServiceAddOn>(view.ViewData["SelectedAddOn"]);

        Assert.Equal("Documentation & SOP Starter Pack", selectedAddOn.Name);
        Assert.Contains("Documentation & SOP Starter Pack", model.Message);
        Assert.Contains("Starting at $450", model.Message);
    }

    [Fact]
    public void Index_WithUnknownTier_ReturnsEmptyDefaultViewWithoutPrefill()
    {
        using ApplicationDbContext context = CreateContext();
        ContactController controller = new(context, new RecordingEmailService(), NullLogger<ContactController>.Instance);

        ViewResult view = Assert.IsType<ViewResult>(controller.Index(tier: "nonexistent-tier"));
        Assert.Null(view.Model);
        Assert.Null(view.ViewData["SelectedTier"]);
    }

    [Fact]
    public async Task SubmitQuote_WithHoneypotPopulated_RedirectsWithoutSavingOrEmailing()
    {
        using ApplicationDbContext context = CreateContext();
        RecordingEmailService emailService = new();
        ContactController controller = new(context, emailService, NullLogger<ContactController>.Instance);

        IActionResult result = await controller.SubmitQuote(ValidInquiry(), "https://spam.bot");

        RedirectToActionResult redirect = Assert.IsType<RedirectToActionResult>(result);
        Assert.Equal("ThankYou", redirect.ActionName);
        Assert.Empty(context.ContactInquiries);
        Assert.Empty(emailService.Sent);
    }

    [Fact]
    public async Task SubmitQuote_WithInvalidModelState_ReturnsIndexViewWithoutSavingOrEmailing()
    {
        using ApplicationDbContext context = CreateContext();
        RecordingEmailService emailService = new();
        ContactController controller = new(context, emailService, NullLogger<ContactController>.Instance);
        ContactInquiry inquiry = ValidInquiry();
        controller.ModelState.AddModelError(nameof(ContactInquiry.Email), "Invalid email");

        IActionResult result = await controller.SubmitQuote(inquiry, null);

        ViewResult view = Assert.IsType<ViewResult>(result);
        Assert.Equal("Index", view.ViewName);
        Assert.Same(inquiry, view.Model);
        Assert.Empty(context.ContactInquiries);
        Assert.Empty(emailService.Sent);
    }

    [Fact]
    public async Task SubmitQuote_WithValidInquiry_SavesInquiryEmailsAndRedirectsToThankYou()
    {
        using ApplicationDbContext context = CreateContext();
        RecordingEmailService emailService = new();
        ContactController controller = new(context, emailService, NullLogger<ContactController>.Instance);
        ContactInquiry inquiry = ValidInquiry();

        IActionResult result = await controller.SubmitQuote(inquiry, null);

        RedirectToActionResult redirect = Assert.IsType<RedirectToActionResult>(result);
        Assert.Equal("ThankYou", redirect.ActionName);

        ContactInquiry saved = Assert.Single(context.ContactInquiries);
        Assert.Equal("Sam Foreman", saved.Name);
        Assert.Equal("sam@summit.test", saved.Email);

        (string name, string email, string body) = Assert.Single(emailService.Sent);
        Assert.Equal("Sam Foreman", name);
        Assert.Equal("sam@summit.test", email);
        Assert.Equal("We need custom quoting software.", body);
    }

    [Fact]
    public async Task SubmitQuote_WhenEmailThrows_StillPersistsInquiryAndRedirectsToThankYou()
    {
        using ApplicationDbContext context = CreateContext();
        RecordingEmailService emailService = new()
        {
            ExceptionToThrow = new InvalidOperationException("SMTP down")
        };
        ContactController controller = new(context, emailService, NullLogger<ContactController>.Instance);
        ContactInquiry inquiry = ValidInquiry();

        IActionResult result = await controller.SubmitQuote(inquiry, null);

        RedirectToActionResult redirect = Assert.IsType<RedirectToActionResult>(result);
        Assert.Equal("ThankYou", redirect.ActionName);

        ContactInquiry saved = Assert.Single(context.ContactInquiries);
        Assert.Equal("Sam Foreman", saved.Name);
        Assert.Empty(emailService.Sent);
    }
}
