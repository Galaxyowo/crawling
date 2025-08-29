using Microsoft.AspNetCore.Mvc;
using server.Services;
using System.Threading.Tasks;

namespace server.Controllers
{
    [ApiController]
    [Route("categorized-data")]
    public class CategorizedDataController : ControllerBase
    {
        private readonly ICategorizedDataService _service;

        public CategorizedDataController(ICategorizedDataService service)
        {
            _service = service;
        }

        // GET categorized-data/by-category/{categoryId}
        [HttpGet("by-category/{categoryId:int}")]
        public async Task<IActionResult> GetByDataCategory(int categoryId)
        {
            var list = await _service.GetCrawlsByDataCategoryAsync(categoryId);
            return Ok(list);
        }
    }
}
