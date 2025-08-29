// File: Services/CategorizedDataService.cs
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using server.DTO;
using server.Models.Data; // AppDbContext

namespace server.Services
{
    public class CategorizedDataService : ICategorizedDataService
    {
        private readonly AppDbContext _db;

        public CategorizedDataService(AppDbContext db)
        {
            _db = db;
        }

        /// <summary>
        /// Lấy các crawl config thuộc 1 dataCategory + đếm tổng số bản ghi product (theo CrawlingId)
        /// </summary>
        public async Task<IEnumerable<CrawlCreateRequest>> GetCrawlsByDataCategoryAsync(int dataCategoryId)
        {
            var query =
                from c in _db.CrawlConfigs.AsNoTracking()
                where c.DataCategoryId == dataCategoryId   // lọc theo Data Category
                select new CrawlCreateRequest
                {
                    Id = c.Id,
                    Url = c.Url,
                    Name = c.Name,
                    // Đếm sản phẩm theo CrawlingId
                    TotalItems = _db.Products.Count(p => p.CrawlingId == c.Id)
                };

            return await query.ToListAsync();
        }
    }
}
