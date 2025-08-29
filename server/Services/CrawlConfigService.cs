// File: Services/CrawlConfigService.cs
using Microsoft.EntityFrameworkCore;
using server.DTO;
using server.Models;
using server.Models.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System;

namespace server.Services
{
    public class CrawlConfigService : ICrawlConfigService
    {
        private readonly AppDbContext _db;

        public CrawlConfigService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<IEnumerable<CrawlConfig>> GetAllAsync()
        {
            return await _db.CrawlConfigs.AsNoTracking().ToListAsync();
        }

        public async Task<IEnumerable<CrawlConfig>> GetByCategoryAsync(int categoryId)
        {
            return await _db.CrawlConfigs
                .AsNoTracking()
                .Where(c => c.CategoryId == categoryId)
                .ToListAsync();
        }

        // --- SỬA int ở đây ---
        public async Task<CrawlConfig?> GetByIdAsync(int id)
        {
            return await _db.CrawlConfigs.FindAsync(id);
        }

        public async Task<CrawlConfig> CreateAsync(CrawlCreateRequest req)
        {
            var config = new CrawlConfig
            {
                Url = req.Url,
                Name = req.Name,
                CategoryId = req.CategoryId,
                DataCategoryId = req.DataCategoryId
            };
            _db.CrawlConfigs.Add(config);
            await _db.SaveChangesAsync();
            return config;
        }

        // --- SỬA int ở đây ---
        public async Task<bool> UpdateAsync(int id, CrawlUpdateRequest req)
        {
            var config = await _db.CrawlConfigs.FindAsync(id);
            if (config == null) return false;

            config.Url = req.Url;
            config.Name = req.Name;
            config.CategoryId = req.CategoryId;
            config.DataCategoryId = req.DataCategoryId;
            config.UpdatedAt = DateTime.UtcNow;

            await _db.SaveChangesAsync();
            return true;
        }

        // --- SỬA int ở đây ---
        public async Task<bool> DeleteAsync(int id)
        {
            var config = await _db.CrawlConfigs.FindAsync(id);
            if (config == null) return false;

            _db.CrawlConfigs.Remove(config);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}
