using System.ComponentModel.DataAnnotations;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;

namespace ZuesDigitalDesigns.Controllers;

[ApiController]
[Route("api/chat")]
public sealed class ChatController(
    IHttpClientFactory httpClientFactory,
    IConfiguration configuration) : ControllerBase
{
    private static readonly JsonSerializerOptions JsonOptions =
        new(JsonSerializerDefaults.Web);

    [HttpPost("stream")]
    [ValidateAntiForgeryToken]
    [RequestSizeLimit(64 * 1024)]
    public async Task Stream(
        [FromBody] ChatRequest request,
        CancellationToken cancellationToken)
    {
        string? internalKey = configuration["AiService:InternalKey"];
        if (string.IsNullOrWhiteSpace(internalKey))
        {
            Response.StatusCode = StatusCodes.Status503ServiceUnavailable;
            return;
        }

        HttpClient client = httpClientFactory.CreateClient("AiService");
        string payload = JsonSerializer.Serialize(request, JsonOptions);
        using HttpRequestMessage upstream = new(HttpMethod.Post, "chat")
        {
            Content = new StringContent(payload, Encoding.UTF8, "application/json")
        };
        upstream.Headers.TryAddWithoutValidation("X-Internal-Key", internalKey);

        using HttpResponseMessage response = await client.SendAsync(
            upstream,
            HttpCompletionOption.ResponseHeadersRead,
            cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            Response.StatusCode = StatusCodes.Status502BadGateway;
            return;
        }

        Response.StatusCode = StatusCodes.Status200OK;
        Response.ContentType = "text/event-stream";
        Response.Headers.CacheControl = "no-cache, no-transform";
        Response.Headers["X-Accel-Buffering"] = "no";

        await using Stream body = await response.Content.ReadAsStreamAsync(
            cancellationToken);
        byte[] buffer = new byte[4096];
        int bytesRead;
        while ((bytesRead = await body.ReadAsync(
                   buffer,
                   cancellationToken)) > 0)
        {
            await Response.Body.WriteAsync(
                buffer.AsMemory(0, bytesRead),
                cancellationToken);
            await Response.Body.FlushAsync(cancellationToken);
        }
    }

    public sealed class ChatRequest
    {
        [Required]
        [RegularExpression("^(scoper|docs)$")]
        public string Mode { get; init; } = string.Empty;

        [Required]
        [MinLength(1)]
        [MaxLength(20)]
        public List<ChatTurn> Messages { get; init; } = [];
    }

    public sealed class ChatTurn
    {
        [Required]
        [RegularExpression("^(user|assistant)$")]
        public string Role { get; init; } = string.Empty;

        [Required]
        [StringLength(4000, MinimumLength = 1)]
        public string Content { get; init; } = string.Empty;
    }
}