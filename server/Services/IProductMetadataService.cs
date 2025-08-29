using server.DTO;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace server.Services
{
    public interface IProductMetadataService
    {
        Task SaveMetadataAsync(long productId, List<ProductMetadataDTO> metadata);
        Task<List<ProductMetadataDTO>> GetMetadataByProductIdAsync(long productId);
    }
}
