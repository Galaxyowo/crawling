// File: Services/DataCategoryService.cs
using Microsoft.EntityFrameworkCore;
using server.Models;
using server.Models.Data;
using server.DTO;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System;

namespace server.Services
{
    public class DataCategoryService : IDataCategoryService
    {
        private readonly AppDbContext _db;

        public DataCategoryService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<IEnumerable<DataCategoryDTO>> GetAllAsync()
        {
            return await _db.DataCategories
                .Select(c => new DataCategoryDTO
                {
                    Id = c.Id,
                    Name = c.Name,
                    // lấy số lượng crawl config liên quan trực tiếp
                    TotalPages = _db.CrawlConfigs
                                    .Count(cc => cc.DataCategoryId == c.Id)
                })
                .ToListAsync();
        }

        public async Task<DataCategoryDTO?> GetByIdAsync(int id)
        {
            var c = await _db.DataCategories.FirstOrDefaultAsync(x => x.Id == id);
            if (c == null) return null;

            return new DataCategoryDTO
            {
                Id = c.Id,
                Name = c.Name,
                TotalPages = await _db.CrawlConfigs
                                      .CountAsync(cc => cc.DataCategoryId == c.Id)
            };
        }

        public async Task<DataCategoryDTO> CreateAsync(DataCategoryDTO dto)
        {
            var category = new DataCategory
            {
                Name = dto.Name,
                CreatedAt = DateTime.UtcNow
            };

            _db.DataCategories.Add(category);
            await _db.SaveChangesAsync();

            return new DataCategoryDTO
            {
                Id = category.Id,
                Name = category.Name,
                TotalPages = 0
            };
        }

        public async Task<bool> UpdateAsync(int id, DataCategoryDTO dto)
        {
            var category = await _db.DataCategories.FindAsync(id);
            if (category == null) return false;

            category.Name = dto.Name;
            category.UpdatedAt = DateTime.UtcNow;

            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var category = await _db.DataCategories.FirstOrDefaultAsync(c => c.Id == id);
            if (category == null) return false;

            // nếu có crawl config thì không cho xóa
            var hasConfig = await _db.CrawlConfigs.AnyAsync(cc => cc.DataCategoryId == id);
            if (hasConfig) return false;

            _db.DataCategories.Remove(category);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}
