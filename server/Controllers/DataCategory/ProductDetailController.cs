using Microsoft.AspNetCore.Mvc;
using server.Services;
using server.DTO;
using System.Threading.Tasks;
using System;

namespace server.Controllers
{
    [ApiController]
    [Route("api/product-detail")]
    public class ProductDetailController : ControllerBase
    {
        private readonly IProductService _service;

        public ProductDetailController(IProductService service)
        {
            _service = service;
        }

        // GET: api/product-detail/by-crawl/{crawlId}
        [HttpGet("by-crawl/{crawlId:long}")]
        public async Task<IActionResult> GetByCrawl(long crawlId)
        {
            try
            {
                var list = await _service.GetByCrawlIdAsync(crawlId);
                return Ok(list);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Lỗi GetByCrawl({crawlId}): {ex}");
                return StatusCode(500, new { message = "Lỗi server khi lấy sản phẩm" });
            }
        }

        // GET: api/product-detail/{id}
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var product = await _service.GetByIdAsync(id);
                if (product == null) return NotFound(new { message = "Không tìm thấy sản phẩm" });
                return Ok(product);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Lỗi GetById({id}): {ex}");
                return StatusCode(500, new { message = "Lỗi server khi lấy chi tiết sản phẩm" });
            }
        }

        // POST: api/product-detail
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ProductRequestDTO dto)
        {
            if (dto == null) return BadRequest(new { message = "Dữ liệu sản phẩm không hợp lệ" });

            try
            {
                var created = await _service.CreateAsync(new ProductCreateDTO
                {
                    CrawlingId = dto.CrawlingId,
                    Url = dto.Url,
                    Name = dto.Name,
                    Price = dto.Price,
                    Description = dto.Description,
                    ImageUrl = dto.ImageUrl,
                    Metadata = dto.Metadata
                });

                return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Lỗi Create: {ex}");
                return StatusCode(500, new { message = "Lỗi server khi tạo sản phẩm" });
            }
        }

        // PUT: api/product-detail/{id}
        [HttpPut("{id:int}")]
        public async Task<IActionResult> Update(int id, [FromBody] ProductRequestDTO dto)
        {
            if (dto == null) return BadRequest(new { message = "Dữ liệu sản phẩm không hợp lệ" });

            try
            {
                var updated = await _service.UpdateAsync(id, new ProductUpdateDTO
                {
                    CrawlingId = dto.CrawlingId,
                    Url = dto.Url,
                    Name = dto.Name,
                    Price = dto.Price,
                    Description = dto.Description,
                    ImageUrl = dto.ImageUrl,
                    Metadata = dto.Metadata
                });

                if (updated == null) return NotFound(new { message = "Không tìm thấy sản phẩm để cập nhật" });
                return Ok(updated);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Lỗi Update({id}): {ex}");
                return StatusCode(500, new { message = "Lỗi server khi cập nhật sản phẩm" });
            }
        }

        // DELETE: api/product-detail/{id}
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var ok = await _service.DeleteAsync(id);
                if (!ok) return NotFound(new { message = "Không tìm thấy sản phẩm để xóa" });
                return NoContent();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Lỗi Delete({id}): {ex}");
                return StatusCode(500, new { message = "Lỗi server khi xóa sản phẩm" });
            }
        }
    }
}
