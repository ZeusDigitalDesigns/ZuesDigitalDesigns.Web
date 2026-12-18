using System.ComponentModel.DataAnnotations;
using ZuesDigitalDesigns.Models;

namespace ZuesDigitalDesigns.Tests.Unit;

public class ProjectModelTests
{
    private static List<ValidationResult> Validate(Project project)
    {
        List<ValidationResult> results = [];
        ValidationContext context = new(project);
        Validator.TryValidateObject(project, context, results, validateAllProperties: true);
        return results;
    }

    [Fact]
    public void DefaultConstructor_InitializesAllStringsToEmpty()
    {
        Project project = new();

        Assert.Equal(string.Empty, project.Title);
        Assert.Equal(string.Empty, project.Description);
        Assert.Equal(string.Empty, project.ImagePath);
        Assert.Equal(string.Empty, project.RepoUrl);
        Assert.Equal(string.Empty, project.Problem);
        Assert.Equal(string.Empty, project.Solution);
        Assert.Equal(string.Empty, project.TechStack);
    }

    [Fact]
    public void Validation_WithValidProject_Succeeds()
    {
        Project project = new()
        {
            Id = 1,
            Title = "QRForge",
            Description = "Offline QR generator built with C# and Avalonia UI.",
            ImagePath = "/images/qrforge-logo.png",
            RepoUrl = "https://github.com/example/qrforge",
            Problem = "Needed offline QR generation.",
            Solution = "Built a desktop utility.",
            TechStack = "C#, .NET 10"
        };

        List<ValidationResult> results = Validate(project);

        Assert.Empty(results);
    }

    [Fact]
    public void Validation_WithEmptyRequiredStrings_Fails()
    {
        Project project = new();

        List<ValidationResult> results = Validate(project);

        Assert.Contains(results, r => r.MemberNames.Contains(nameof(Project.Title)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(Project.Description)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(Project.ImagePath)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(Project.RepoUrl)));
    }

    [Fact]
    public void Validation_WithOverLengthFields_Fails()
    {
        Project project = new()
        {
            Title = new string('a', 101),
            Description = new string('b', 501),
            ImagePath = new string('c', 256),
            RepoUrl = new string('d', 256)
        };

        List<ValidationResult> results = Validate(project);

        Assert.Contains(results, r => r.MemberNames.Contains(nameof(Project.Title)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(Project.Description)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(Project.ImagePath)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(Project.RepoUrl)));
    }
}
