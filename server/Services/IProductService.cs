using server.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace server.Services
{
    public interface IProductService
    {
        Task<List<ProductDTO>> GetByCrawlIdAsync(long crawlId);
        Task<ProductDTO?> GetByIdAsync(int id);
        Task<ProductDTO> CreateAsync(ProductCreateDTO dto);
        Task<ProductDTO?> UpdateAsync(int id, ProductUpdateDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}
