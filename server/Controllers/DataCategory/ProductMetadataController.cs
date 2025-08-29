using Microsoft.AspNetCore.Mvc;
using server.DTO;
using server.Services;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace server.Controllers
{
    [ApiController]
    [Route("api/product-meta")]
    public class ProductMetadataController : ControllerBase
    {
        private readonly IProductMetadataService _service;

        public ProductMetadataController(IProductMetadataService service)
        {
            _service = service;
        }

        [HttpPost("{productId:long}")]
        public async Task<IActionResult> SaveMetadata(long productId, [FromBody] List<ProductMetadataDTO> metas)
        {
            await _service.SaveMetadataAsync(productId, metas);
            return Ok();
        }

        [HttpGet("{productId:long}")]
        public async Task<IActionResult> GetMetadata(long productId)
        {
            var metas = await _service.GetMetadataByProductIdAsync(productId);
            return Ok(metas);
        }
    }
}
