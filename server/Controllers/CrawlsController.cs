using Microsoft.AspNetCore.Mvc;
using server.Models;
using server.DTO;
using server.Services;
using System.Threading.Tasks;
using System;

namespace server.Controllers
{
    [ApiController]
    [Route("crawls")]
    public class CrawlsController : ControllerBase
    {
        private readonly ICrawlConfigService _service;

        public CrawlsController(ICrawlConfigService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> CreateCrawl([FromBody] CrawlCreateRequest req)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            try
            {
                var item = await _service.CreateAsync(req);  // CreateAsync nhận int
                return CreatedAtAction(nameof(GetCrawl), new { id = item.Id }, item);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"CreateCrawl error: {ex}");
                return StatusCode(500, "Lỗi server khi tạo crawl");
            }
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetCrawl([FromRoute] int id)
        {
            try
            {
                var item = await _service.GetByIdAsync(id); // nhận int
                if (item == null) return NotFound();
                return Ok(item);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"GetCrawl error: {ex}");
                return StatusCode(500, "Lỗi server khi lấy crawl");
            }
        }

        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateCrawl([FromRoute] int id, [FromBody] CrawlUpdateRequest req)
        {
            try
            {
                var success = await _service.UpdateAsync(id, req); // nhận int
                if (!success) return NotFound();
                return NoContent();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"UpdateCrawl error: {ex}");
                return StatusCode(500, "Lỗi server khi update crawl");
            }
        }

        [HttpGet]
        public async Task<IActionResult> ListAll()
        {
            try
            {
                var list = await _service.GetAllAsync();
                return Ok(list);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"ListAll error: {ex}");
                return StatusCode(500, "Lỗi server khi lấy danh sách");
            }
        }

        [HttpGet("by-category/{categoryId:int}")]
        public async Task<IActionResult> GetByCategory(int categoryId)
        {
            try
            {
                var list = await _service.GetByCategoryAsync(categoryId);
                return Ok(list);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"GetByCategory error: {ex}");
                return StatusCode(500, "Lỗi server khi lấy crawl theo category");
            }
        }

        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteCrawl(int id)
        {
            try
            {
                var success = await _service.DeleteAsync(id);
                if (!success) return NotFound();
                return NoContent();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"DeleteCrawl error: {ex}");
                return StatusCode(500, "Lỗi server khi xóa crawl");
            }
        }
    }
}
