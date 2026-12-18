using Microsoft.Extensions.Configuration;
using MimeKit;
using ZuesDigitalDesigns.Services;

namespace ZuesDigitalDesigns.Tests.Unit;

public class EmailServiceTests
{
    private static IConfiguration BuildConfig(Dictionary<string, string?> values) =>
        new ConfigurationBuilder()
            .AddInMemoryCollection(values)
            .Build();

    private static Dictionary<string, string?> ValidValues() => new()
    {
        ["Email:Address"] = "app@zuesdigitaldesigns.test",
        ["Email:Host"] = "smtp.example.test",
        ["Email:Port"] = "587",
        ["Email:Password"] = "super-secret"
    };

    [Fact]
    public void LoadSettings_WithValidConfiguration_ReturnsParsedSettings()
    {
        IConfiguration config = BuildConfig(ValidValues());

        EmailService.SmtpSettings settings = EmailService.LoadSettings(config);

        Assert.Equal("app@zuesdigitaldesigns.test", settings.Address);
        Assert.Equal("smtp.example.test", settings.Host);
        Assert.Equal(587, settings.Port);
        Assert.Equal("super-secret", settings.Password);
    }

    [Theory]
    [InlineData("Email:Address")]
    [InlineData("Email:Host")]
    [InlineData("Email:Port")]
    [InlineData("Email:Password")]
    public void LoadSettings_WhenRequiredSettingMissingOrWhitespace_ThrowsNamingKey(string missingKey)
    {
        Dictionary<string, string?> values = ValidValues();
        values[missingKey] = "   ";
        IConfiguration config = BuildConfig(values);

        InvalidOperationException ex = Assert.Throws<InvalidOperationException>(
            () => EmailService.LoadSettings(config));

        Assert.Contains(missingKey, ex.Message);
    }

    [Theory]
    [InlineData("abc")]
    [InlineData("0")]
    [InlineData("-1")]
    [InlineData("65536")]
    public void LoadSettings_WithInvalidPort_ThrowsInvalidOperationException(string badPort)
    {
        Dictionary<string, string?> values = ValidValues();
        values["Email:Port"] = badPort;
        IConfiguration config = BuildConfig(values);

        InvalidOperationException ex = Assert.Throws<InvalidOperationException>(
            () => EmailService.LoadSettings(config));

        Assert.Contains("Email:Port", ex.Message);
        Assert.Contains(badPort, ex.Message);
    }

    [Fact]
    public void BuildMessage_PopulatesHeadersSubjectReplyToAndBody()
    {
        MimeMessage message = EmailService.BuildMessage(
            appAddress: "app@zuesdigitaldesigns.test",
            name: "Jane Builder",
            emailAddress: "jane@example.test",
            messageBody: "Need a quoting portal and SOPs.");

        MailboxAddress from = Assert.IsType<MailboxAddress>(Assert.Single(message.From));
        Assert.Equal("Zues Digital Web", from.Name);
        Assert.Equal("app@zuesdigitaldesigns.test", from.Address);

        MailboxAddress to = Assert.IsType<MailboxAddress>(Assert.Single(message.To));
        Assert.Equal("Zac Kimball", to.Name);
        Assert.Equal("app@zuesdigitaldesigns.test", to.Address);

        MailboxAddress replyTo = Assert.IsType<MailboxAddress>(Assert.Single(message.ReplyTo));
        Assert.Equal("Jane Builder", replyTo.Name);
        Assert.Equal("jane@example.test", replyTo.Address);

        Assert.Equal("New Quote Request from Jane Builder", message.Subject);
        Assert.NotNull(message.TextBody);
        Assert.Contains("Name: Jane Builder", message.TextBody);
        Assert.Contains("Email: jane@example.test", message.TextBody);
        Assert.Contains("Need a quoting portal and SOPs.", message.TextBody);
    }

    [Fact]
    public async Task SendEmailAsync_WhenUnconfigured_ThrowsBeforeConnecting()
    {
        IConfiguration emptyConfig = BuildConfig([]);
        EmailService service = new(emptyConfig);

        InvalidOperationException ex = await Assert.ThrowsAsync<InvalidOperationException>(
            () => service.SendEmailAsync("Jane", "jane@example.test", "Hello"));

        Assert.Contains("Email:Address", ex.Message);
    }
}
