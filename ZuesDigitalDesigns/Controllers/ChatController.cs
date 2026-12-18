using System.ComponentModel.DataAnnotations;
using System.Text;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using ZuesDigitalDesigns.Services;

namespace ZuesDigitalDesigns.Controllers;

[ApiController]
[Route("api/chat")]
public sealed class ChatController(
    IHttpClientFactory httpClientFactory,
    IConfiguration configuration,
    ChatPromptService promptService,
    ILogger<ChatController> logger) : ControllerBase
{
    private const string DefaultModel = "gemini-2.5-flash-lite";
    private const int DefaultMaxOutputTokens = 600;
    private const string BusyErrorMessage = "Chat is busy right now — try again in a minute.";

    private static readonly JsonSerializerOptions JsonOptions =
        new(JsonSerializerDefaults.Web);

    [HttpPost("stream")]
    [ValidateAntiForgeryToken]
    [EnableRateLimiting("ChatStream")]
    [RequestSizeLimit(64 * 1024)]
    public async Task Stream(
        [FromBody] ChatRequest request,
        CancellationToken cancellationToken)
    {
        if (!configuration.GetValue<bool>("Features:EnableChat"))
        {
            Response.StatusCode = StatusCodes.Status404NotFound;
            return;
        }

        if (request.Messages.Any(turn => string.IsNullOrWhiteSpace(turn.Content)) ||
            !string.Equals(request.Messages[^1].Role, "user", StringComparison.Ordinal))
        {
            Response.StatusCode = StatusCodes.Status400BadRequest;
            return;
        }

        string? apiKey = configuration["Gemini:ApiKey"];
        if (string.IsNullOrWhiteSpace(apiKey))
        {
            Response.StatusCode = StatusCodes.Status503ServiceUnavailable;
            return;
        }

        string model = configuration["Gemini:Model"] ?? DefaultModel;
        int maxOutputTokens = configuration.GetValue<int?>("Gemini:MaxOutputTokens") ?? DefaultMaxOutputTokens;
        string systemPrompt = promptService.BuildSystemPrompt(request.Mode);

        object geminiPayload = new
        {
            systemInstruction = new
            {
                parts = new[] { new { text = systemPrompt } }
            },
            contents = request.Messages.Select(turn => new
            {
                role = string.Equals(turn.Role, "assistant", StringComparison.Ordinal) ? "model" : "user",
                parts = new[] { new { text = turn.Content } }
            }),
            generationConfig = new
            {
                maxOutputTokens
            }
        };

        StartSseResponse();

        try
        {
            HttpClient client = httpClientFactory.CreateClient("Gemini");
            string requestUri = $"models/{Uri.EscapeDataString(model)}:streamGenerateContent?alt=sse";
            using HttpRequestMessage upstream = new(HttpMethod.Post, requestUri)
            {
                Content = new StringContent(
                    JsonSerializer.Serialize(geminiPayload, JsonOptions),
                    Encoding.UTF8,
                    "application/json")
            };
            upstream.Headers.TryAddWithoutValidation("x-goog-api-key", apiKey);

            using HttpResponseMessage response = await client.SendAsync(
                upstream,
                HttpCompletionOption.ResponseHeadersRead,
                cancellationToken);

            if (!response.IsSuccessStatusCode)
            {
                logger.LogWarning(
                    "Gemini streaming request failed with HTTP {StatusCode}.",
                    (int)response.StatusCode);
                await WriteSseEventAsync(new { error = BusyErrorMessage }, CancellationToken.None);
                return;
            }

            await using Stream body = await response.Content.ReadAsStreamAsync(cancellationToken);
            using StreamReader reader = new(body, Encoding.UTF8);

            while (await reader.ReadLineAsync(cancellationToken) is { } line)
            {
                if (!line.StartsWith("data:", StringComparison.Ordinal))
                {
                    continue;
                }

                string data = line[5..].Trim();
                if (string.IsNullOrEmpty(data) || string.Equals(data, "[DONE]", StringComparison.Ordinal))
                {
                    continue;
                }

                foreach (string token in ExtractGeminiTokens(data))
                {
                    await WriteSseEventAsync(new { token }, cancellationToken);
                }
            }

            await WriteSseEventAsync(new { done = true }, cancellationToken);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            // Client disconnected; terminate stream silently.
        }
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException or JsonException or IOException)
        {
            logger.LogWarning(ex, "Gemini streaming call failed.");
            await WriteSseEventAsync(new { error = BusyErrorMessage }, CancellationToken.None);
        }
    }

    private void StartSseResponse()
    {
        Response.StatusCode = StatusCodes.Status200OK;
        Response.ContentType = "text/event-stream";
        Response.Headers.CacheControl = "no-cache, no-transform";
        Response.Headers["X-Accel-Buffering"] = "no";
    }

    private async Task WriteSseEventAsync(object payload, CancellationToken cancellationToken)
    {
        string sseLine = $"data: {JsonSerializer.Serialize(payload, JsonOptions)}\n\n";
        await Response.WriteAsync(sseLine, Encoding.UTF8, cancellationToken);
        await Response.Body.FlushAsync(cancellationToken);
    }

    private static IEnumerable<string> ExtractGeminiTokens(string json)
    {
        using JsonDocument doc = JsonDocument.Parse(json);
        if (!doc.RootElement.TryGetProperty("candidates", out JsonElement candidates) ||
            candidates.ValueKind != JsonValueKind.Array ||
            candidates.GetArrayLength() == 0)
        {
            yield break;
        }

        JsonElement firstCandidate = candidates[0];
        if (!firstCandidate.TryGetProperty("content", out JsonElement content) ||
            !content.TryGetProperty("parts", out JsonElement parts) ||
            parts.ValueKind != JsonValueKind.Array)
        {
            yield break;
        }

        foreach (JsonElement part in parts.EnumerateArray())
        {
            if (part.TryGetProperty("text", out JsonElement textElement) &&
                textElement.ValueKind == JsonValueKind.String)
            {
                string? token = textElement.GetString();
                if (!string.IsNullOrEmpty(token))
                {
                    yield return token;
                }
            }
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
