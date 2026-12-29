using System.ComponentModel.DataAnnotations;

namespace Portfolio.Api.Contact;

public class ContactRequest
{
    [Required(ErrorMessage = "Enter your name.")]
    [StringLength(100, ErrorMessage = "Keep your name under 100 characters.")]
    public string Name { get; init; } = "";

    [Required(ErrorMessage = "Enter your email address.")]
    [EmailAddress(ErrorMessage = "Enter a valid email address.")]
    [StringLength(200, ErrorMessage = "Keep your email under 200 characters.")]
    public string Email { get; init; } = "";

    [StringLength(150, ErrorMessage = "Keep the subject under 150 characters.")]
    public string? Subject { get; init; }

    [Required(ErrorMessage = "Write a message.")]
    [StringLength(4000, MinimumLength = 10, ErrorMessage = "Your message should be 10 to 4000 characters.")]
    public string Message { get; init; } = "";

    /// <summary>Honeypot: hidden from people, so only bots fill it in.</summary>
    public string? Website { get; init; }
}
