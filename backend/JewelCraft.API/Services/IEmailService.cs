namespace JewelCraft.API.Services;

public interface IEmailService
{
    Task SendOrderConfirmationAsync(string toEmail, string orderNumber, decimal totalAmount);
}
