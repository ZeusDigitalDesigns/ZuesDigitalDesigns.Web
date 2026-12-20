using Microsoft.EntityFrameworkCore;
using ZuesDigitalDesigns.Data;
using ZuesDigitalDesigns.Models;

namespace ZuesDigitalDesigns.Services;

/// <summary>
/// Entity Framework Core backed repository for technical writing offerings.
/// </summary>
public sealed class EfTechnicalWritingService(ApplicationDbContext context) : ITechnicalWritingService
{
    public async Task<List<TechnicalWritingService>> GetAllServicesAsync() =>
        await context.TechnicalWritingServices
            .AsNoTracking()
            .OrderBy(service => service.DisplayOrder)
            .ThenBy(service => service.Id)
            .ToListAsync();

    public async Task<TechnicalWritingService?> GetServiceByIdAsync(int id) =>
        await context.TechnicalWritingServices
            .AsNoTracking()
            .FirstOrDefaultAsync(service => service.Id == id);
}
