using server.Models;
using server.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace server.Services
{
	public interface ICrawlingCategoryService
	{
        Task<IEnumerable<CrawlingCategoryDTO>> GetAllAsync();
        Task<CrawlingCategoryDTO> GetByIdAsync(int id);
        Task<CrawlingCategoryDTO> CreateAsync(CrawlingCategoryDTO dto);
        Task<bool> UpdateAsync(int id, CrawlingCategoryDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}
