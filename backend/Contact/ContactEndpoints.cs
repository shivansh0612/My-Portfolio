using Portfolio.Api.Data;

namespace Portfolio.Api.Contact;

public static class ContactEndpoints
{
    public const string RateLimitPolicy = "contact";

    public static void MapContact(this IEndpointRouteBuilder app) =>
        app.MapPost("/api/contact", SubmitAsync).RequireRateLimiting(RateLimitPolicy);

    private static async Task<IResult> SubmitAsync(ContactRequest request, PortfolioDb db, EmailNotifier notifier)
    {
        // Answer bots as if it worked, but keep nothing.
        if (!string.IsNullOrEmpty(request.Website)) return Results.Accepted();

        var message = new ContactMessage
        {
            Name = request.Name.Trim(),
            Email = request.Email.Trim(),
            Subject = string.IsNullOrWhiteSpace(request.Subject) ? null : request.Subject.Trim(),
            Message = request.Message.Trim(),
            ReceivedAtUtc = DateTime.UtcNow
        };
        db.Messages.Add(message);
        await db.SaveChangesAsync();

        if (await notifier.TrySendAsync(message))
        {
            message.EmailSent = true;
            await db.SaveChangesAsync();
        }
        return Results.Accepted();
    }
}
