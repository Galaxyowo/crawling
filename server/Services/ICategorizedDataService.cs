// File: Services/ICategorizedDataService.cs
using System.Collections.Generic;
using System.Threading.Tasks;
using server.DTO;

namespace server.Services
{
    public interface ICategorizedDataService
    {
        Task<IEnumerable<CrawlCreateRequest>> GetCrawlsByDataCategoryAsync(int dataCategoryId);
    }
}
