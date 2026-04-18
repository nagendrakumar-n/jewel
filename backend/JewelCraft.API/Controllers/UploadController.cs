using Microsoft.AspNetCore.Mvc;

namespace JewelCraft.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UploadController : ControllerBase
{
    private readonly IWebHostEnvironment _env;

    public UploadController(IWebHostEnvironment env) => _env = env;

    /// <summary>Upload a fingerprint image</summary>
    [HttpPost("fingerprint")]
    public async Task<ActionResult> UploadFingerprint(IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest(new { message = "No file uploaded." });

        // Validate file type
        var allowed = new[] { ".jpg", ".jpeg", ".png" };
        var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (!allowed.Contains(ext))
            return BadRequest(new { message = "Only JPG and PNG files are allowed." });

        // Validate file size (max 5MB)
        if (file.Length > 5 * 1024 * 1024)
            return BadRequest(new { message = "File must be less than 5MB." });

        // Save file
        var uploadsDir = Path.Combine(_env.WebRootPath ?? "wwwroot", "uploads", "fingerprints");
        Directory.CreateDirectory(uploadsDir);

        var fileName = $"{Guid.NewGuid()}{ext}";
        var filePath = Path.Combine(uploadsDir, fileName);

        using var stream = new FileStream(filePath, FileMode.Create);
        await file.CopyToAsync(stream);

        var url = $"/uploads/fingerprints/{fileName}";
        return Ok(new { url, fileName });
    }
}
