using Microsoft.AspNetCore.Mvc;
using ZuesDigitalDesigns.Models;
using ZuesDigitalDesigns.Services;
using ZuesDigitalDesigns.ViewModels;

namespace ZuesDigitalDesigns.Controllers;

public class ServicesController : Controller
{
    internal static readonly HashSet<string> AllowedKnowledgePdfs = new(StringComparer.Ordinal)
    {
        "SOP-HVAC-104_ Commercial RTU Preventive Maintenance.pdf",
        "SOP-MFG-208_ 3-Axis CNC Router Tool Change.pdf",
        "QSG-HW-401_ Smart Cashless Card Reader.pdf",
        "QSG-SW-402_ Admin Portal First 10 Minutes.pdf",
        "RB-MECH-501_ Evaporator Coil Icing Runbook.pdf",
        "RB-OPS-502_ HTTP 502 & SQL Pool Exhaustion.pdf",
        "SDS-CHEM-001_ Isopropyl Alcohol 99%.pdf",
        "SDS-CHEM-002_ R-410A Refrigerant Blend.pdf",
        "API Ref_ Get Machine Inventory.pdf",
        "API Ref_ Dispense Settlement Webhook.pdf",
        "ARCH-WEB-301_ Multi-Role Scheduling Web Portal.pdf",
        "ARCH-SYS-302_ Fleet Telemetry Ingestion Pipeline.pdf",
        "DEV-CS-601_ Typed HttpClient Wrapper.pdf",
        "DEV-CS-602_ Constant-Time Webhook Validator.pdf",
        "REL-2.0.0_ Major Platform Release Notes.pdf",
        "REL-2.0.3_ Critical Patch Release Notes.pdf"
    };

    private readonly ITechnicalWritingService _techWritingService;
    private readonly string _knowledgeDir;

    public ServicesController(
        ITechnicalWritingService technicalWritingService,
        IWebHostEnvironment? environment = null)
    {
        _techWritingService = technicalWritingService;
        string rootPath = environment?.ContentRootPath ?? Directory.GetCurrentDirectory();
        _knowledgeDir = Path.Combine(rootPath, "Knowledge");
    }

    [HttpGet]
    public IActionResult Index()
    {
        return View();
    }

    /// <summary>
    /// Handles GET requests for the technical writing services showcase by retrieving all available services,
    /// selecting the first service as the featured service, and returning the populated view model to the view.
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> TechnicalWriting()
    {
        List<TechnicalWritingService> allServices = await _techWritingService.GetAllServicesAsync();
        TechnicalWritingService? featured = allServices.FirstOrDefault();

        TechnicalWritingShowcaseViewModel viewModel = new TechnicalWritingShowcaseViewModel
        {
            Services = allServices,
            FeaturedService = featured,
            PageHeading = "Plain-English Guides, Checklists & Technical Docs",
            PageSubheading = "Start from what is slowing your business down—onboarding new hires, opening/closing checklists, repeatable customer guides, or system specs."
        };
        return View(viewModel);
    }

    [HttpGet]
    public async Task<IActionResult> ServiceDetails(int id)
    {
        if (id <= 0)
        {
            return BadRequest();
        }

        TechnicalWritingService? service = await _techWritingService.GetServiceByIdAsync(id);

        if (service == null)
        {
            return NotFound();
        }
        return View(service);
    }

    /// <summary>
    /// Serves an allow-listed, redacted portfolio sample PDF from the Knowledge directory.
    /// </summary>
    [HttpGet]
    public IActionResult SamplePdf(string? file)
    {
        if (string.IsNullOrWhiteSpace(file))
        {
            return BadRequest();
        }

        // Reject path segments and serve only known portfolio sample PDFs.
        string fileName = Path.GetFileName(file);
        if (!string.Equals(file, fileName, StringComparison.Ordinal) ||
            !AllowedKnowledgePdfs.Contains(fileName))
        {
            return NotFound();
        }

        string fullPath = Path.Combine(_knowledgeDir, fileName);
        if (!System.IO.File.Exists(fullPath))
        {
            return NotFound();
        }

        return PhysicalFile(fullPath, "application/pdf");
    }
}
