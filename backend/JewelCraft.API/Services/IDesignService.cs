using JewelCraft.API.Models.DTOs;

namespace JewelCraft.API.Services;

public interface IDesignService
{
    Task<DesignResponseDto> SaveDesignAsync(int userId, SaveDesignDto dto);
    Task<DesignResponseDto> UpdateDesignAsync(int userId, int designId, SaveDesignDto dto);
    Task<List<DesignResponseDto>> GetUserDesignsAsync(int userId);
    Task<DesignResponseDto?> GetDesignAsync(int userId, int designId);
    Task<bool> DeleteDesignAsync(int userId, int designId);
}
