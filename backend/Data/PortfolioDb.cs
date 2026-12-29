using Microsoft.EntityFrameworkCore;

namespace Portfolio.Api.Data;

public class ContactMessage
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string Email { get; set; }
    public string? Subject { get; set; }
    public required string Message { get; set; }
    public DateTime ReceivedAtUtc { get; set; }
    public bool EmailSent { get; set; }
}

public class PortfolioDb(DbContextOptions<PortfolioDb> options) : DbContext(options)
{
    public DbSet<ContactMessage> Messages => Set<ContactMessage>();
}
