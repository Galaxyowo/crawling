using System.Collections.Generic;
using System.Threading.Tasks;
using server.Models;
using server.DTO;

namespace server.Services
{
    public interface ICrawlConfigService
    {
        Task<IEnumerable<CrawlConfig>> GetAllAsync();
        Task<IEnumerable<CrawlConfig>> GetByCategoryAsync(int categoryId);
        Task<CrawlConfig?> GetByIdAsync(int id);              // long → int
        Task<CrawlConfig> CreateAsync(CrawlCreateRequest req);
        Task<bool> UpdateAsync(int id, CrawlUpdateRequest req); // long → int
        Task<bool> DeleteAsync(int id);                        // long → int
    }

}
