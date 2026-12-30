using ZuesDigitalDesigns.Services;

namespace ZuesDigitalDesigns.Tests.Unit;

public class ChatPromptServiceTests
{
    [Fact]
    public void LoadDocs_SortsFilesFiltersUnsupportedAndRespectsMaxChars()
    {
        string tempDir = Path.Combine(Path.GetTempPath(), $"zdd-docs-{Guid.NewGuid()}");
        Directory.CreateDirectory(tempDir);

        try
        {
            File.WriteAllText(Path.Combine(tempDir, "b.md"), "second");
            File.WriteAllText(Path.Combine(tempDir, "a.txt"), "first");
            File.WriteAllText(Path.Combine(tempDir, "ignored.json"), "ignored");

            string result = ChatPromptService.LoadDocs(tempDir, maxChars: 24);

            Assert.True(result.Length <= 24);
            Assert.Contains("a.txt", result);
            Assert.DoesNotContain("ignored", result);
        }
        finally
        {
            Directory.Delete(tempDir, recursive: true);
        }
    }

    [Fact]
    public void BuildSystemPrompt_IncludesModeGuidanceAndReferenceDocs()
    {
        string tempDir = Path.Combine(Path.GetTempPath(), $"zdd-docs-{Guid.NewGuid()}");
        Directory.CreateDirectory(tempDir);

        try
        {
            File.WriteAllText(Path.Combine(tempDir, "reference.md"), "Only known facts.");

            string docsPrompt = ChatPromptService.BuildSystemPrompt("docs", tempDir);
            string scoperPrompt = ChatPromptService.BuildSystemPrompt("scoper", tempDir);

            Assert.Contains("Answer only from the reference documents", docsPrompt);
            Assert.Contains("Only known facts.", docsPrompt);
            Assert.Contains("### Project Brief", scoperPrompt);
            Assert.Contains("Only known facts.", scoperPrompt);
        }
        finally
        {
            Directory.Delete(tempDir, recursive: true);
        }
    }

    [Fact]
    public void BuildSystemPrompt_WithProjectKnowledgeDir_IncludesPlainEnglishSopGuidance()
    {
        string knowledgeDir = Path.GetFullPath(Path.Combine(
            AppContext.BaseDirectory,
            "..", "..", "..", "..",
            "ZuesDigitalDesigns", "Knowledge"));

        string docsPrompt = ChatPromptService.BuildSystemPrompt("docs", knowledgeDir);

        Assert.Contains("onboarding new hires", docsPrompt, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("opening and closing checklists", docsPrompt, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("repeatable customer", docsPrompt, StringComparison.OrdinalIgnoreCase);
        Assert.Contains("SOP-HVAC-104", docsPrompt);
    }

    [Fact]
    public void BuildSystemPrompt_WithProjectKnowledgeDir_IncludesServicePricingTiersAndAddOns()
    {
        string knowledgeDir = Path.GetFullPath(Path.Combine(
            AppContext.BaseDirectory,
            "..", "..", "..", "..",
            "ZuesDigitalDesigns", "Knowledge"));

        string scoperPrompt = ChatPromptService.BuildSystemPrompt("scoper", knowledgeDir);

        Assert.Contains("Starter / Simple Site", scoperPrompt);
        Assert.Contains("Business / Interactive Site", scoperPrompt);
        Assert.Contains("Custom Web App / Portal", scoperPrompt);
        Assert.Contains("Starting at $1,200", scoperPrompt);
        Assert.Contains("Starting at $2,800", scoperPrompt);
        Assert.Contains("Starting at $5,500", scoperPrompt);
        Assert.Contains("Documentation & SOP Starter Pack", scoperPrompt);
        Assert.Contains("Hosting, Backups & Maintenance", scoperPrompt);
    }
}
