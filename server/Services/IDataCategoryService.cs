using System.Collections.Generic;
using System.Threading.Tasks;
using server.DTO;

namespace server.Services
{
    public interface IDataCategoryService
    {
        Task<IEnumerable<DataCategoryDTO>> GetAllAsync();
        Task<DataCategoryDTO?> GetByIdAsync(int id);
        Task<DataCategoryDTO> CreateAsync(DataCategoryDTO dto);
        Task<bool> UpdateAsync(int id, DataCategoryDTO dto);
        Task<bool> DeleteAsync(int id);
    }
}
