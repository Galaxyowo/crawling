using server.DTO;
using server.Models;
using server.Models.Data;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Linq;

namespace server.Services
{
    public class ProductMetadataService : IProductMetadataService
    {
        private readonly AppDbContext _db;

        public ProductMetadataService(AppDbContext db)
        {
            _db = db;
        }

        public async Task SaveMetadataAsync(long productId, List<ProductMetadataDTO> metadata)
        {
            // Xóa metadata cũ của product
            var existing = _db.ProductMetadata.Where(m => m.ProductId == (int)productId);
            _db.ProductMetadata.RemoveRange(existing);

            // Thêm metadata mới
            var entities = metadata.Select(m => new ProductMetadata
            {
                ProductId = (int)productId, // ép kiểu
                Key = m.Key ?? string.Empty,
                Value = m.Value ?? string.Empty
            }).ToList();

            await _db.ProductMetadata.AddRangeAsync(entities);
            await _db.SaveChangesAsync();
        }

        public async Task<List<ProductMetadataDTO>> GetMetadataByProductIdAsync(long productId)
        {
            return await _db.ProductMetadata
                .Where(m => m.ProductId == (int)productId)
                .Select(m => new ProductMetadataDTO { Key = m.Key, Value = m.Value })
                .ToListAsync();
        }
    }
}
