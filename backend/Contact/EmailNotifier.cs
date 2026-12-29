using MailKit;
using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Options;
using MimeKit;
using Portfolio.Api.Data;

namespace Portfolio.Api.Contact;

public class SmtpOptions
{
    public string Host { get; set; } = "";
    public int Port { get; set; } = 587;
    public string Username { get; set; } = "";
    public string Password { get; set; } = "";
    public string To { get; set; } = "";

    public bool IsConfigured => Host != "" && Username != "" && Password != "" && To != "";
}

public class EmailNotifier(IOptions<SmtpOptions> options, ILogger<EmailNotifier> logger)
{
    /// <summary>Returns false instead of throwing: the message is already saved.</summary>
    public async Task<bool> TrySendAsync(ContactMessage message)
    {
        var smtp = options.Value;
        if (!smtp.IsConfigured)
        {
            logger.LogInformation("SMTP is not configured; message {Id} is only in the database.", message.Id);
            return false;
        }

        try
        {
            using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(15));
            var mail = new MimeMessage();
            mail.From.Add(new MailboxAddress("Portfolio", smtp.Username));
            mail.To.Add(MailboxAddress.Parse(smtp.To));
            mail.ReplyTo.Add(new MailboxAddress(message.Name, message.Email));
            mail.Subject = $"Portfolio: {message.Subject ?? "New message"}";
            mail.Body = new TextPart("plain")
            {
                Text = $"From: {message.Name} <{message.Email}>\n\n{message.Message}"
            };

            using var client = new SmtpClient();
            // Never fall back to an unencrypted connection: the password is sent next.
            var security = smtp.Port == 465 ? SecureSocketOptions.SslOnConnect : SecureSocketOptions.StartTls;
            await client.ConnectAsync(smtp.Host, smtp.Port, security, timeout.Token);
            await client.AuthenticateAsync(smtp.Username, smtp.Password, timeout.Token);
            var result = await client.SendAsync(new SendRequest(mail), timeout.Token);
            await client.DisconnectAsync(true, timeout.Token);

            // A refused recipient is reported in the result, not always as an exception.
            var accepted = result.AcceptedRecipients.Count > 0 && result.RejectedRecipients.Count == 0;
            logger.Log(accepted ? LogLevel.Information : LogLevel.Error,
                "Email for message {Id}: accepted {Accepted}, rejected {Rejected}, server replied: {Response}",
                message.Id, result.AcceptedRecipients.Count, result.RejectedRecipients.Count, result.ResponseText);
            return accepted;
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Could not email message {Id}; it is saved in the database.", message.Id);
            return false;
        }
    }
}
