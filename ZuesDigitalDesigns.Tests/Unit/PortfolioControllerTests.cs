using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ZuesDigitalDesigns.Controllers;
using ZuesDigitalDesigns.Data;
using ZuesDigitalDesigns.Models;

namespace ZuesDigitalDesigns.Tests.Unit;

public class PortfolioControllerTests
{
    private static ApplicationDbContext CreateContext()
    {
        DbContextOptions<ApplicationDbContext> options = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;
        return new ApplicationDbContext(options);
    }

    [Fact]
    public void Index_ReturnsNewestTwelveProjectsOrderedDescendingById()
    {
        using ApplicationDbContext context = CreateContext();
        for (int i = 1; i <= 15; i++)
        {
            context.Projects.Add(new Project
            {
                Id = i,
                Title = $"Project {i}",
                Description = $"Description {i}",
                ImagePath = $"/images/{i}.png",
                RepoUrl = $"https://example.test/{i}",
                Problem = $"Problem {i}",
                Solution = $"Solution {i}",
                TechStack = "C#"
            });
        }
        context.SaveChanges();

        PortfolioController controller = new(context);
        IActionResult result = controller.Index();

        ViewResult view = Assert.IsType<ViewResult>(result);
        List<Project> model = Assert.IsType<List<Project>>(view.Model);
        Assert.Equal(12, model.Count);
        Assert.Equal(15, model[0].Id);
        Assert.Equal(4, model[^1].Id);
        Assert.Equal(model.OrderByDescending(p => p.Id).Select(p => p.Id), model.Select(p => p.Id));
    }

    [Fact]
    public void Index_WhenDatabaseThrows_ReturnsEmptyListGracefully()
    {
        ApplicationDbContext context = CreateContext();
        context.Dispose();

        PortfolioController controller = new(context);
        IActionResult result = controller.Index();

        ViewResult view = Assert.IsType<ViewResult>(result);
        List<Project> model = Assert.IsType<List<Project>>(view.Model);
        Assert.Empty(model);
    }
}
