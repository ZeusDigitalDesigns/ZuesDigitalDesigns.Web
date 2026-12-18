using System.Net;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using ZuesDigitalDesigns.Data;
using ZuesDigitalDesigns.Services;

namespace ZuesDigitalDesigns.Tests.Integration;

public sealed partial class TestWebApplicationFactory : WebApplicationFactory<Program>
{
    private readonly string _databaseName = $"zdd-tests-{Guid.NewGuid()}";

    public FakeEmailService EmailService { get; } = new();
    public StubHttpMessageHandler AiServiceHandler { get; } = new();
    public string? AiServiceInternalKey { get; set; } = "test-internal-key";
    public string EnvironmentName { get; set; } = "Development";
    public bool? EnableChat { get; set; }

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment(EnvironmentName);

        builder.ConfigureAppConfiguration((_, configBuilder) =>
        {
            Dictionary<string, string?> overrides = new()
            {
                ["ConnectionStrings:DefaultConnection"] = "Server=localhost;Database=UnusedInTests;",
                ["AiService:BaseUrl"] = "http://ai-service.test/",
                ["AiService:InternalKey"] = AiServiceInternalKey
            };
            if (EnableChat.HasValue)
            {
                overrides["Features:EnableChat"] = EnableChat.Value.ToString();
            }
            configBuilder.AddInMemoryCollection(overrides);
        });

        builder.ConfigureServices(services =>
        {
            services.RemoveAll<DbContextOptions<ApplicationDbContext>>();
            services.RemoveAll<IDbContextOptionsConfiguration<ApplicationDbContext>>();
            services.AddDbContext<ApplicationDbContext>(options =>
                options.UseInMemoryDatabase(_databaseName));

            services.RemoveAll<EmailService>();
            services.AddSingleton<EmailService>(EmailService);

            services.AddHttpClient("AiService", client =>
            {
                client.BaseAddress = new Uri("http://ai-service.test/");
                client.Timeout = Timeout.InfiniteTimeSpan;
            }).ConfigurePrimaryHttpMessageHandler(() => AiServiceHandler);
        });
    }

    public async Task<string> GetAntiforgeryTokenAsync(HttpClient client, string path = "/")
    {
        HttpResponseMessage response = await client.GetAsync(path);
        response.EnsureSuccessStatusCode();
        string html = await response.Content.ReadAsStringAsync();
        Match match = MetaTokenRegex().Match(html);
        Assert.True(match.Success, $"Could not find request-verification-token meta tag on {path}.");
        return WebUtility.HtmlDecode(match.Groups[1].Value);
    }

    public async Task<string> GetFormAntiforgeryTokenAsync(HttpClient client, string path = "/Contact")
    {
        HttpResponseMessage response = await client.GetAsync(path);
        response.EnsureSuccessStatusCode();
        string html = await response.Content.ReadAsStringAsync();
        Match match = FormTokenRegex().Match(html);
        Assert.True(match.Success, $"Could not find __RequestVerificationToken input on {path}.");
        return WebUtility.HtmlDecode(match.Groups[1].Value);
    }

    public List<Models.ContactInquiry> GetStoredInquiries()
    {
        using IServiceScope scope = Services.CreateScope();
        ApplicationDbContext db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        return db.ContactInquiries.ToList();
    }

    [GeneratedRegex("""<meta\s+name="request-verification-token"\s+content="([^"]+)""")]
    private static partial Regex MetaTokenRegex();

    [GeneratedRegex("""<input[^>]*name="__RequestVerificationToken"[^>]*value="([^"]+)""")]
    private static partial Regex FormTokenRegex();

    public sealed class FakeEmailService : EmailService
    {
        public List<(string Name, string Email, string Body)> Sent { get; } = [];

        public FakeEmailService()
            : base(new ConfigurationBuilder().Build())
        {
        }

        public override Task SendEmailAsync(string name, string emailAddress, string messageBody)
        {
            Sent.Add((name, emailAddress, messageBody));
            return Task.CompletedTask;
        }
    }

    public sealed class StubHttpMessageHandler : HttpMessageHandler
    {
        public Func<HttpRequestMessage, CancellationToken, Task<HttpResponseMessage>> Responder { get; set; } =
            (_, _) => Task.FromResult(new HttpResponseMessage(HttpStatusCode.OK));

        public HttpRequestMessage? LastRequest { get; private set; }
        public string? LastInternalKey { get; private set; }

        protected override Task<HttpResponseMessage> SendAsync(
            HttpRequestMessage request,
            CancellationToken cancellationToken)
        {
            LastRequest = request;
            LastInternalKey = request.Headers.TryGetValues("X-Internal-Key", out IEnumerable<string>? values)
                ? values.FirstOrDefault()
                : null;
            return Responder(request, cancellationToken);
        }
    }
}
