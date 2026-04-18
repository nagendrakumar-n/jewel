namespace JewelCraft.API.Services;

/// <summary>
/// Mock email service that logs to console. Replace with SendGrid/SMTP in production.
/// </summary>
public class EmailService : IEmailService
{
    private readonly ILogger<EmailService> _logger;

    public EmailService(ILogger<EmailService> logger)
    {
        _logger = logger;
    }

    public Task SendOrderConfirmationAsync(string toEmail, string orderNumber, decimal totalAmount)
    {
        _logger.LogInformation(
            "═══════════════════════════════════════════════════════\n" +
            "  📧 ORDER CONFIRMATION EMAIL\n" +
            "  To: {Email}\n" +
            "  Order: {OrderNumber}\n" +
            "  Total: ${Amount:F2}\n" +
            "  Subject: Your JewelCraft order {OrderNumber} is confirmed!\n" +
            "  Body: Thank you for your order! Your custom jewellery\n" +
            "        is being crafted with care. We'll notify you\n" +
            "        when it ships.\n" +
            "═══════════════════════════════════════════════════════",
            toEmail, orderNumber, totalAmount, orderNumber);

        return Task.CompletedTask;
    }
}
