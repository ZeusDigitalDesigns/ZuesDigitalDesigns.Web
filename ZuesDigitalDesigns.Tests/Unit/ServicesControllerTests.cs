using Microsoft.AspNetCore.Mvc;
using ZuesDigitalDesigns.Controllers;
using ZuesDigitalDesigns.Models;
using ZuesDigitalDesigns.Services;
using ZuesDigitalDesigns.ViewModels;

namespace ZuesDigitalDesigns.Tests.Unit;

public class ServicesControllerTests
{
    private sealed class FakeTechnicalWritingService(List<TechnicalWritingService> services)
        : ITechnicalWritingService
    {
        public Task<List<TechnicalWritingService>> GetAllServicesAsync() =>
            Task.FromResult(services);

        public Task<TechnicalWritingService?> GetServiceByIdAsync(int id) =>
            Task.FromResult(services.FirstOrDefault(s => s.Id == id));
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
}
