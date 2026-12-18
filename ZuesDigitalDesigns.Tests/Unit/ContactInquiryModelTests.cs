using System.ComponentModel.DataAnnotations;
using ZuesDigitalDesigns.Models;

namespace ZuesDigitalDesigns.Tests.Unit;

public class ContactInquiryModelTests
{
    private static List<ValidationResult> Validate(ContactInquiry inquiry)
    {
        List<ValidationResult> results = [];
        ValidationContext context = new(inquiry);
        Validator.TryValidateObject(inquiry, context, results, validateAllProperties: true);
        return results;
    }

    [Fact]
    public void Validation_WithValidInquiry_SucceedsAndSetsUtcSubmittedOn()
    {
        DateTimeOffset before = DateTimeOffset.UtcNow;
        ContactInquiry inquiry = new()
        {
            Name = "Alex Contractor",
            Email = "alex@example.test",
            Message = "Looking for a dispatch portal."
        };
        DateTimeOffset after = DateTimeOffset.UtcNow;

        Assert.Empty(Validate(inquiry));
        Assert.Null(inquiry.BusinessName);
        Assert.Equal(TimeSpan.Zero, inquiry.SubmittedOn.Offset);
        Assert.InRange(inquiry.SubmittedOn, before, after);
    }

    [Fact]
    public void Validation_WithInvalidEmail_Fails()
    {
        ContactInquiry inquiry = new()
        {
            Name = "Alex",
            Email = "not-an-email",
            Message = "Hello"
        };

        List<ValidationResult> results = Validate(inquiry);

        Assert.Contains(results, r => r.MemberNames.Contains(nameof(ContactInquiry.Email)));
    }

    [Fact]
    public void Validation_WithEmptyRequiredOrOverLengthValues_Fails()
    {
        ContactInquiry inquiry = new()
        {
            Name = string.Empty,
            BusinessName = new string('b', 151),
            Email = new string('e', 250) + "@a.com",
            Message = new string('m', 1001)
        };

        List<ValidationResult> results = Validate(inquiry);

        Assert.Contains(results, r => r.MemberNames.Contains(nameof(ContactInquiry.Name)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(ContactInquiry.BusinessName)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(ContactInquiry.Email)));
        Assert.Contains(results, r => r.MemberNames.Contains(nameof(ContactInquiry.Message)));
    }
}
