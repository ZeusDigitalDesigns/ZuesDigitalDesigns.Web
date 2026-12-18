using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ZuesDigitalDesigns.Controllers;
using ZuesDigitalDesigns.Models;

namespace ZuesDigitalDesigns.Tests.Unit;

public class HomeControllerTests
{
    [Fact]
    public void StandardActions_ReturnViewResults()
    {
        HomeController controller = new();

        Assert.IsType<ViewResult>(controller.Index());
        Assert.IsType<ViewResult>(controller.About());
        Assert.IsType<ViewResult>(controller.TechnicalDocs());
        Assert.IsType<ViewResult>(controller.Privacy());
    }

    [Fact]
    public void Error_PopulatesRequestIdFromTraceIdentifier()
    {
        HomeController controller = new()
        {
            ControllerContext = new ControllerContext
            {
                HttpContext = new DefaultHttpContext { TraceIdentifier = "trace-123" }
            }
        };

        IActionResult result = controller.Error();

        ViewResult view = Assert.IsType<ViewResult>(result);
        ErrorViewModel model = Assert.IsType<ErrorViewModel>(view.Model);
        Assert.Equal("trace-123", model.RequestId);
        Assert.True(model.ShowRequestId);
    }
}
