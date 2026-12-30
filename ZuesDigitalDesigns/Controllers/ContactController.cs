using Microsoft.AspNetCore.Mvc;
using ZuesDigitalDesigns.Data;
using ZuesDigitalDesigns.Models;
using ZuesDigitalDesigns.Services;

namespace ZuesDigitalDesigns.Controllers;

public class ContactController : Controller
{
    private readonly ApplicationDbContext _context;
    private readonly EmailService _emailService;
    private readonly ILogger<ContactController> _logger;

    public ContactController(
        ApplicationDbContext context,
        EmailService emailService,
        ILogger<ContactController> logger)
    {
        _context = context;
        _emailService = emailService;
        _logger = logger;
    }

    [HttpGet]
    public IActionResult Index(string? topic = null, string? tier = null, string? addon = null)
    {
        WebAppTier? selectedTier = ServicePricingCatalog.FindTierBySlug(tier);
        ServiceAddOn? selectedAddOn = ServicePricingCatalog.FindAddOnBySlug(addon);

        if (selectedTier is not null || selectedAddOn is not null)
        {
            if (selectedTier is not null)
            {
                ViewData["SelectedTier"] = selectedTier;
            }

            if (selectedAddOn is not null)
            {
                ViewData["SelectedAddOn"] = selectedAddOn;
            }

            List<string> messageLines = [];
            if (selectedTier is not null)
            {
                messageLines.Add(
                    $"Selected Tier: {selectedTier.Name} ({selectedTier.StartingPrice}, typical turnaround {selectedTier.Turnaround})");
            }

            if (selectedAddOn is not null)
            {
                messageLines.Add(
                    $"Optional Add-On: {selectedAddOn.Name} ({selectedAddOn.StartingPrice})");
            }

            messageLines.Add("About our business & project:");
            messageLines.Add("- What we do: ");
            messageLines.Add("- Must-have pages or features: ");
            messageLines.Add("- Ideal timeline: ");

            return View(new ContactInquiry
            {
                Name = string.Empty,
                Email = string.Empty,
                Message = string.Join("\n", messageLines)
            });
        }

        if (string.Equals(topic, "docs", StringComparison.OrdinalIgnoreCase))
        {
            ViewData["DocsCtaPrompt"] =
                "Not sure which document fits? Briefly describe what keeps slowing your crew or customers down, and we will point you to the right option.";

            return View(new ContactInquiry
            {
                Name = string.Empty,
                Email = string.Empty,
                Message =
                    "What's slowing us down right now:\n" +
                    "- Task or bottleneck (e.g., onboarding new hires, opening/closing checklist, customer guide): \n" +
                    "- Who will use it: "
            });
        }

        return View();
    }


    [HttpGet]
    public IActionResult ThankYou()
    {
        return View();
    }
    
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> SubmitQuote(ContactInquiry inquiry, string? botTrapWebsite)
    {
        // Honeypot Check: Send bots to the success page too
        if (!string.IsNullOrEmpty(botTrapWebsite))
        {
            return RedirectToAction("ThankYou");
        }

        if (ModelState.IsValid)
        {
            _context.ContactInquiries.Add(inquiry);
            await _context.SaveChangesAsync();

            try
            {
                await _emailService.SendEmailAsync(
                    inquiry.Name,
                    inquiry.Email,
                    inquiry.Message);
            }
            catch (Exception ex)
            {
                _logger.LogError(
                    ex,
                    "Saved contact inquiry {InquiryId} to database, but notification email delivery failed.",
                    inquiry.Id);
            }

            // Redirect actual users to the new page
            return RedirectToAction("ThankYou");
        }

        return View("Index", inquiry);
    }

    
}
