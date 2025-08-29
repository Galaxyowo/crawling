using server.DTO;
using server.Models;
using server.Models.Data;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System;

namespace server.Services
{
    public class ProductService : IProductService
    {
        private readonly AppDbContext _db;

        public ProductService(AppDbContext db)
        {
            _db = db;
        }

        // GET list theo crawlId
        public async Task<List<ProductDTO>> GetByCrawlIdAsync(long crawlId)
        {
            try
            {
                // ép kiểu long -> int để so sánh với CrawlingId (int trong model)
                var products = await _db.Products
                    .Where(p => p.CrawlingId == (int)crawlId)
                    .Include(p => p.Metadata)
                    .ToListAsync();

                return products.Select(p => new ProductDTO
                {
                    Id = p.Id,
                    CrawlingId = p.CrawlingId,
                    Name = p.Name ?? "",
                    Price = p.Price ?? "",
                    Url = p.Url ?? "",
                    Description = p.Description ?? "",
                    ImageUrl = p.ImageUrl ?? "",
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt,
                    Metadata = p.Metadata?.Select(m => new ProductMetadataDTO
                    {
                        Key = m.Key ?? "",
                        Value = m.Value ?? ""
                    }).ToList() ?? new List<ProductMetadataDTO>()
                }).ToList();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Lỗi GetByCrawlIdAsync({crawlId}): {ex}");
                throw;
            }
        }

        // GET chi tiết
        public async Task<ProductDTO?> GetByIdAsync(int id)
        {
            try
            {
                var p = await _db.Products
                    .Include(p => p.Metadata)
                    .FirstOrDefaultAsync(x => x.Id == id);

                if (p == null) return null;

                return new ProductDTO
                {
                    Id = p.Id,
                    CrawlingId = p.CrawlingId,
                    Name = p.Name ?? "",
                    Price = p.Price ?? "",
                    Url = p.Url ?? "",
                    Description = p.Description ?? "",
                    ImageUrl = p.ImageUrl ?? "",
                    CreatedAt = p.CreatedAt,
                    UpdatedAt = p.UpdatedAt,
                    Metadata = p.Metadata?.Select(m => new ProductMetadataDTO
                    {
                        Key = m.Key ?? "",
                        Value = m.Value ?? ""
                    }).ToList() ?? new List<ProductMetadataDTO>()
                };
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Lỗi GetByIdAsync({id}): {ex}");
                throw;
            }
        }

        // CREATE
        public async Task<ProductDTO> CreateAsync(ProductCreateDTO dto)
        {
            // ép kiểu CrawlingId nếu dto chứa long
            var product = new Product
            {
                CrawlingId = (int)dto.CrawlingId,
                Name = dto.Name ?? "",
                Price = dto.Price ?? "",
                Url = dto.Url ?? "",
                Description = dto.Description ?? "",
                ImageUrl = dto.ImageUrl ?? "",
                CreatedAt = DateTime.UtcNow,
                Metadata = dto.Metadata?.Select(m => new ProductMetadata
                {
                    Key = m.Key ?? "",
                    Value = m.Value ?? "",
                    CreatedAt = DateTime.UtcNow
                }).ToList() ?? new List<ProductMetadata>()
            };

            _db.Products.Add(product);
            await _db.SaveChangesAsync();

            // load full DTO from DB (safe)
            return await GetByIdAsync(product.Id) ?? throw new Exception("Failed to create product");
        }

        // UPDATE
        public async Task<ProductDTO?> UpdateAsync(int id, ProductUpdateDTO dto)
        {
            var product = await _db.Products
                .Include(p => p.Metadata)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (product == null) return null;

            product.Name = dto.Name ?? "";
            product.Price = dto.Price ?? "";
            product.Url = dto.Url ?? "";
            product.Description = dto.Description ?? "";
            product.ImageUrl = dto.ImageUrl ?? "";
            product.CrawlingId = (int)dto.CrawlingId;
            product.UpdatedAt = DateTime.UtcNow;

            // Xóa metadata cũ, thêm mới
            if (product.Metadata != null && product.Metadata.Any())
                _db.ProductMetadata.RemoveRange(product.Metadata);

            if (dto.Metadata != null)
            {
                product.Metadata = dto.Metadata.Select(m => new ProductMetadata
                {
                    Key = m.Key ?? "",
                    Value = m.Value ?? "",
                    CreatedAt = DateTime.UtcNow
                }).ToList();
            }

            await _db.SaveChangesAsync();
            return await GetByIdAsync(product.Id);
        }

        // DELETE
        public async Task<bool> DeleteAsync(int id)
        {
            var product = await _db.Products
                .Include(p => p.Metadata)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (product == null) return false;

            if (product.Metadata != null && product.Metadata.Any())
                _db.ProductMetadata.RemoveRange(product.Metadata);

            _db.Products.Remove(product);

            await _db.SaveChangesAsync();
            return true;
        }
    }
}
