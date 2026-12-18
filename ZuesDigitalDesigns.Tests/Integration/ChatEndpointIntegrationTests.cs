using System.Net;
using System.Text;
using Microsoft.AspNetCore.Mvc.Testing;

namespace ZuesDigitalDesigns.Tests.Integration;

public class ChatEndpointIntegrationTests
{
    private const string ValidPayload =
        """{"mode":"docs","messages":[{"role":"user","content":"Show SOP examples"}]}""";

    private static HttpRequestMessage CreatePost(
        string json,
        string? csrfToken = null,
        string? forwardedFor = null)
    {
        HttpRequestMessage request = new(HttpMethod.Post, "/api/chat/stream")
        {
            Content = new StringContent(json, Encoding.UTF8, "application/json")
        };
        if (csrfToken is not null)
        {
            request.Headers.Add("X-CSRF-TOKEN", csrfToken);
        }
        if (forwardedFor is not null)
        {
            request.Headers.Add("X-Forwarded-For", forwardedFor);
        }
        return request;
    }

    [Fact]
    public async Task Stream_WithoutAntiforgeryToken_ReturnsBadRequest()
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient();

        using HttpResponseMessage response = await client.SendAsync(CreatePost(ValidPayload));

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Stream_WhenChatFeatureDisabled_ReturnsNotFoundWithoutCallingGemini()
    {
        using TestWebApplicationFactory factory = new()
        {
            EnableChat = false,
            GeminiApiKey = "secret-gemini-key"
        };
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage response = await client.SendAsync(CreatePost(ValidPayload, token));

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        Assert.Null(factory.GeminiHandler.LastRequest);
    }

    [Fact]
    public async Task Stream_WhenGeminiApiKeyMissing_ReturnsServiceUnavailable()
    {
        using TestWebApplicationFactory factory = new() { GeminiApiKey = string.Empty };
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage response = await client.SendAsync(CreatePost(ValidPayload, token));

        Assert.Equal(HttpStatusCode.ServiceUnavailable, response.StatusCode);
    }

    [Theory]
    [InlineData("""{"mode":"invalid","messages":[{"role":"user","content":"hi"}]}""")]
    [InlineData("""{"mode":"docs","messages":[]}""")]
    [InlineData("""{"mode":"docs","messages":[{"role":"user","content":"   "}]}""")]
    [InlineData("""{"mode":"docs","messages":[{"role":"assistant","content":"hi"}]}""")]
    public async Task Stream_WithInvalidRequestPayload_ReturnsBadRequest(string invalidJson)
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage response = await client.SendAsync(CreatePost(invalidJson, token));

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Theory]
    [InlineData(HttpStatusCode.TooManyRequests)]
    [InlineData(HttpStatusCode.InternalServerError)]
    public async Task Stream_WhenUpstreamReturnsErrorStatus_StreamsGracefulBusyEvent(HttpStatusCode upstreamStatus)
    {
        using TestWebApplicationFactory factory = new();
        factory.GeminiHandler.Responder = (_, _) =>
            Task.FromResult(new HttpResponseMessage(upstreamStatus));

        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage response = await client.SendAsync(CreatePost(ValidPayload, token));

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("text/event-stream", response.Content.Headers.ContentType?.MediaType);
        string body = await response.Content.ReadAsStringAsync();
        Assert.Contains("Chat is busy right now", body);
    }

    [Fact]
    public async Task Stream_WhenUpstreamThrowsTimeout_StreamsGracefulBusyEvent()
    {
        using TestWebApplicationFactory factory = new();
        factory.GeminiHandler.Responder = (_, _) =>
            Task.FromException<HttpResponseMessage>(new TaskCanceledException("Timed out"));

        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage response = await client.SendAsync(CreatePost(ValidPayload, token));

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        string body = await response.Content.ReadAsStringAsync();
        Assert.Contains("Chat is busy right now", body);
    }

    [Fact]
    public async Task Stream_WhenUpstreamSucceeds_SendsGeminiPayloadAndStreamsNormalizedSse()
    {
        using TestWebApplicationFactory factory = new() { GeminiApiKey = "secret-gemini-key" };
        factory.GeminiHandler.Responder = (_, _) =>
        {
            string sse =
                "data: {\"candidates\":[{\"content\":{\"parts\":[{\"text\":\"Hello\"}],\"role\":\"model\"}}]}\n\n" +
                "data: {\"candidates\":[{\"content\":{\"parts\":[{\"text\":\" world\"}],\"role\":\"model\"}}]}\n\n";
            HttpResponseMessage upstream = new(HttpStatusCode.OK)
            {
                Content = new StringContent(sse, Encoding.UTF8, "text/event-stream")
            };
            return Task.FromResult(upstream);
        };

        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        string conversationPayload = """
            {
              "mode": "docs",
              "messages": [
                {"role": "user", "content": "Hi"},
                {"role": "assistant", "content": "Hello!"},
                {"role": "user", "content": "Show SOP examples"}
              ]
            }
            """;

        using HttpResponseMessage response = await client.SendAsync(CreatePost(conversationPayload, token));

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("text/event-stream", response.Content.Headers.ContentType?.MediaType);
        Assert.Equal("secret-gemini-key", factory.GeminiHandler.LastApiKey);
        Assert.Equal(
            "/v1beta/models/gemini-2.5-flash-lite:streamGenerateContent?alt=sse",
            factory.GeminiHandler.LastRequest?.RequestUri?.PathAndQuery);
        Assert.Contains("Zues Digital Designs", factory.GeminiHandler.LastRequestBody);
        Assert.Contains("\"role\":\"model\"", factory.GeminiHandler.LastRequestBody);

        string body = await response.Content.ReadAsStringAsync();
        Assert.Contains("""data: {"token":"Hello"}""", body);
        Assert.Contains("""data: {"token":" world"}""", body);
        Assert.Contains("""data: {"done":true}""", body);
    }

    [Fact]
    public async Task Stream_WhenRateLimitExceeded_ReturnsTooManyRequestsPerIp()
    {
        using TestWebApplicationFactory factory = new() { ChatPerMinute = 2 };
        factory.GeminiHandler.Responder = (_, _) =>
        {
            HttpResponseMessage upstream = new(HttpStatusCode.OK)
            {
                Content = new StringContent(
                    "data: {\"candidates\":[{\"content\":{\"parts\":[{\"text\":\"ok\"}]}}]}\n\n",
                    Encoding.UTF8,
                    "text/event-stream")
            };
            return Task.FromResult(upstream);
        };

        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage first = await client.SendAsync(CreatePost(ValidPayload, token, "203.0.113.10"));
        using HttpResponseMessage second = await client.SendAsync(CreatePost(ValidPayload, token, "203.0.113.10"));
        using HttpResponseMessage thirdBlocked = await client.SendAsync(CreatePost(ValidPayload, token, "203.0.113.10"));
        using HttpResponseMessage differentIp = await client.SendAsync(CreatePost(ValidPayload, token, "203.0.113.11"));

        Assert.Equal(HttpStatusCode.OK, first.StatusCode);
        Assert.Equal(HttpStatusCode.OK, second.StatusCode);
        Assert.Equal(HttpStatusCode.TooManyRequests, thirdBlocked.StatusCode);
        Assert.Equal(HttpStatusCode.OK, differentIp.StatusCode);
    }
}
