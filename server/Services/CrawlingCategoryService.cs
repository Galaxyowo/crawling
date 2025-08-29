using Microsoft.EntityFrameworkCore;
using server.DTO;
using server.Models;
using server.Models.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace server.Services
{
    public class CrawlingCategoryService : ICrawlingCategoryService
    {
        private readonly AppDbContext _context;

        public CrawlingCategoryService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<CrawlingCategoryDTO>> GetAllAsync()
        {
            return await _context.CrawlingCategories
                .Select(c => new CrawlingCategoryDTO
                {
                    Id = c.Id,
                    Name = c.Name,
                    TotalCrawls = _context.CrawlConfigs.Count(cc => cc.CategoryId == c.Id)
                })
                .ToListAsync();
        }

        public async Task<CrawlingCategoryDTO> GetByIdAsync(int id)
        {
            var category = await _context.CrawlingCategories.FindAsync(id);
            if (category == null) return null;

            return new CrawlingCategoryDTO
            {
                Id = category.Id,
                Name = category.Name,
                TotalCrawls = await _context.CrawlConfigs.CountAsync(cc => cc.CategoryId == id)
            };
        }

        public async Task<CrawlingCategoryDTO> CreateAsync(CrawlingCategoryDTO dto)
        {
            var entity = new CrawlingCategory { Name = dto.Name };
            _context.CrawlingCategories.Add(entity);
            await _context.SaveChangesAsync();

            dto.Id = entity.Id;
            dto.TotalCrawls = 0;
            return dto;
        }

        public async Task<bool> UpdateAsync(int id, CrawlingCategoryDTO dto)
        {
            var entity = await _context.CrawlingCategories.FindAsync(id);
            if (entity == null) return false;

            entity.Name = dto.Name;
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var hasCrawls = await _context.CrawlConfigs.AnyAsync(cc => cc.CategoryId == id);
            if (hasCrawls) return false;

            var entity = await _context.CrawlingCategories.FindAsync(id);
            if (entity == null) return false;

            _context.CrawlingCategories.Remove(entity);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
