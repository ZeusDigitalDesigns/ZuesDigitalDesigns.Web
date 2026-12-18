using System.Net;
using System.Text;
using Microsoft.AspNetCore.Mvc.Testing;

namespace ZuesDigitalDesigns.Tests.Integration;

public class ChatEndpointIntegrationTests
{
    private const string ValidPayload =
        """{"mode":"docs","messages":[{"role":"user","content":"Show SOP examples"}]}""";

    private static HttpRequestMessage CreatePost(string json, string? csrfToken = null)
    {
        HttpRequestMessage request = new(HttpMethod.Post, "/api/chat/stream")
        {
            Content = new StringContent(json, Encoding.UTF8, "application/json")
        };
        if (csrfToken is not null)
        {
            request.Headers.Add("X-CSRF-TOKEN", csrfToken);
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
    public async Task Stream_WhenInternalKeyMissing_ReturnsServiceUnavailable()
    {
        using TestWebApplicationFactory factory = new() { AiServiceInternalKey = string.Empty };
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage response = await client.SendAsync(CreatePost(ValidPayload, token));

        Assert.Equal(HttpStatusCode.ServiceUnavailable, response.StatusCode);
    }

    [Theory]
    [InlineData("""{"mode":"invalid","messages":[{"role":"user","content":"hi"}]}""")]
    [InlineData("""{"mode":"docs","messages":[]}""")]
    public async Task Stream_WithInvalidRequestPayload_ReturnsBadRequest(string invalidJson)
    {
        using TestWebApplicationFactory factory = new();
        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage response = await client.SendAsync(CreatePost(invalidJson, token));

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Stream_WhenUpstreamFails_ReturnsBadGateway()
    {
        using TestWebApplicationFactory factory = new();
        factory.AiServiceHandler.Responder = (_, _) =>
            Task.FromResult(new HttpResponseMessage(HttpStatusCode.InternalServerError));

        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage response = await client.SendAsync(CreatePost(ValidPayload, token));

        Assert.Equal(HttpStatusCode.BadGateway, response.StatusCode);
    }

    [Fact]
    public async Task Stream_WhenUpstreamSucceeds_ForwardsInternalKeyAndStreamsSse()
    {
        using TestWebApplicationFactory factory = new() { AiServiceInternalKey = "secret-ai-key" };
        factory.AiServiceHandler.Responder = (_, _) =>
        {
            HttpResponseMessage upstream = new(HttpStatusCode.OK)
            {
                Content = new StringContent("data: hello\n\ndata: [DONE]\n\n", Encoding.UTF8, "text/event-stream")
            };
            return Task.FromResult(upstream);
        };

        using HttpClient client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = true });
        string token = await factory.GetAntiforgeryTokenAsync(client);

        using HttpResponseMessage response = await client.SendAsync(CreatePost(ValidPayload, token));

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal("text/event-stream", response.Content.Headers.ContentType?.MediaType);
        Assert.Equal("secret-ai-key", factory.AiServiceHandler.LastInternalKey);
        string body = await response.Content.ReadAsStringAsync();
        Assert.Contains("data: hello", body);
        Assert.Contains("data: [DONE]", body);
    }
}
