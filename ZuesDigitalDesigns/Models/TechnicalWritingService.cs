namespace ZuesDigitalDesigns.Models;

public class TechnicalWritingService
{
    public int Id { get; set; }

    public string Title { get; set; } = string.Empty;

    public string BusinessProblem { get; set; } = string.Empty;

    public string PlainEnglishExamples { get; set; } = string.Empty;

    public string TechnicalTerm { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string Category { get; set; } = string.Empty;

    public string SamplePdfPrimary { get; set; } = string.Empty;

    public string SamplePdfSecondary { get; set; } = string.Empty;

    public int DisplayOrder { get; set; }
}
