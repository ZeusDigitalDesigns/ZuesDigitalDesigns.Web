using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.FileProviders;
using ZuesDigitalDesigns.Controllers;
using ZuesDigitalDesigns.Models;
using ZuesDigitalDesigns.Services;
using ZuesDigitalDesigns.ViewModels;

namespace ZuesDigitalDesigns.Tests.Unit;

public class ServicesControllerTests
{
    private sealed class FakeWebHostEnvironment(string contentRootPath) : IWebHostEnvironment
    {
        public string ApplicationName { get; set; } = "ZuesDigitalDesigns";
        public IFileProvider WebRootFileProvider { get; set; } = new NullFileProvider();
        public string WebRootPath { get; set; } = contentRootPath;
        public string EnvironmentName { get; set; } = "Development";
        public string ContentRootPath { get; set; } = contentRootPath;
        public IFileProvider ContentRootFileProvider { get; set; } = new NullFileProvider();
    }

    private sealed class FakeTechnicalWritingService(List<TechnicalWritingService> services)
        : ITechnicalWritingService
    {
        public Task<List<TechnicalWritingService>> GetAllServicesAsync() =>
            Task.FromResult(services);

        public Task<TechnicalWritingService?> GetServiceByIdAsync(int id) =>
            Task.FromResult(services.FirstOrDefault(s => s.Id == id));
    }

    [Fact]
    public void Index_ReturnsViewResult()
    {
        ServicesController controller = new(new FakeTechnicalWritingService([]));

        IActionResult result = controller.Index();

        Assert.IsType<ViewResult>(result);
    }

    [Fact]
    public async Task TechnicalWriting_PopulatesViewModelWithServicesAndFirstFeatured()
    {
        List<TechnicalWritingService> items =
        [
            new() { Id = 1, Title = "SOP Audits", Description = "Audit field SOPs", Category = "SOP", DisplayOrder = 1 },
            new() { Id = 2, Title = "API Docs", Description = "Reference documentation", Category = "Docs", DisplayOrder = 2 }
        ];
        ServicesController controller = new(new FakeTechnicalWritingService(items));

        IActionResult result = await controller.TechnicalWriting();

        ViewResult view = Assert.IsType<ViewResult>(result);
        TechnicalWritingShowcaseViewModel model = Assert.IsType<TechnicalWritingShowcaseViewModel>(view.Model);
        Assert.Equal(2, model.Services.Count);
        Assert.Same(items[0], model.FeaturedService);
    }

    [Fact]
    public async Task TechnicalWriting_WhenNoServices_SetsFeaturedServiceNull()
    {
        ServicesController controller = new(new FakeTechnicalWritingService([]));

        IActionResult result = await controller.TechnicalWriting();

        ViewResult view = Assert.IsType<ViewResult>(result);
        TechnicalWritingShowcaseViewModel model = Assert.IsType<TechnicalWritingShowcaseViewModel>(view.Model);
        Assert.Empty(model.Services);
        Assert.Null(model.FeaturedService);
    }

    [Theory]
    [InlineData(0)]
    [InlineData(-5)]
    public async Task ServiceDetails_WithNonPositiveId_ReturnsBadRequest(int id)
    {
        ServicesController controller = new(new FakeTechnicalWritingService([]));

        IActionResult result = await controller.ServiceDetails(id);

        Assert.IsType<BadRequestResult>(result);
    }

    [Fact]
    public async Task ServiceDetails_WhenMissing_ReturnsNotFound()
    {
        ServicesController controller = new(new FakeTechnicalWritingService([]));

        IActionResult result = await controller.ServiceDetails(42);

        Assert.IsType<NotFoundResult>(result);
    }

    [Fact]
    public async Task ServiceDetails_WhenFound_ReturnsViewWithService()
    {
        TechnicalWritingService item = new() { Id = 7, Title = "Runbooks", Category = "Ops" };
        ServicesController controller = new(new FakeTechnicalWritingService([item]));

        IActionResult result = await controller.ServiceDetails(7);

        ViewResult view = Assert.IsType<ViewResult>(result);
        Assert.Same(item, view.Model);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("")]
    [InlineData("   ")]
    public void SamplePdf_WithMissingFilename_ReturnsBadRequest(string? file)
    {
        ServicesController controller = new(new FakeTechnicalWritingService([]));

        IActionResult result = controller.SamplePdf(file);

        Assert.IsType<BadRequestResult>(result);
    }

    [Theory]
    [InlineData("../appsettings.json")]
    [InlineData("Knowledge/SOP-HVAC-104_ Commercial RTU Preventive Maintenance.pdf")]
    [InlineData("not-in-allowlist.pdf")]
    public void SamplePdf_WithDisallowedOrTraversalFilename_ReturnsNotFound(string file)
    {
        ServicesController controller = new(new FakeTechnicalWritingService([]));

        IActionResult result = controller.SamplePdf(file);

        Assert.IsType<NotFoundResult>(result);
    }

    [Fact]
    public void SamplePdf_WithAllowedExistingPdf_ReturnsPhysicalPdfFile()
    {
        string tempRoot = Path.Combine(Path.GetTempPath(), $"zdd-pdf-{Guid.NewGuid()}");
        string knowledgeDir = Path.Combine(tempRoot, "Knowledge");
        Directory.CreateDirectory(knowledgeDir);
        const string sampleName = "SOP-HVAC-104_ Commercial RTU Preventive Maintenance.pdf";
        string samplePath = Path.Combine(knowledgeDir, sampleName);

        try
        {
            File.WriteAllBytes(samplePath, "%PDF-1.4\n"u8.ToArray());
            ServicesController controller = new(
                new FakeTechnicalWritingService([]),
                new FakeWebHostEnvironment(tempRoot));

            IActionResult result = controller.SamplePdf(sampleName);

            PhysicalFileResult fileResult = Assert.IsType<PhysicalFileResult>(result);
            Assert.Equal("application/pdf", fileResult.ContentType);
            Assert.Equal(samplePath, fileResult.FileName);
        }
        finally
        {
            Directory.Delete(tempRoot, recursive: true);
        }
    }
}
