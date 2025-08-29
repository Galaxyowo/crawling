// Controllers/CrawlerController.cs
using Microsoft.AspNetCore.Mvc;
using server.DTO;
using server.Models;
using server.Services;
using System;

namespace server.Controllers
{
    [ApiController]
    [Route("crawler")]
    public class CrawlerController : ControllerBase
    {
        private readonly ICrawlerService _crawlerService;

        public CrawlerController(ICrawlerService crawlerService)
        {
            _crawlerService = crawlerService;
        }

        // POST /crawler/run/{crawlingId}
        [HttpPost("run/{crawlingId:long}")]
        public IActionResult RunCrawler([FromRoute] long crawlingId, [FromBody] CrawlCreateRequest request)
        {
            if (request == null || string.IsNullOrWhiteSpace(request.Url))
            {
                return BadRequest("URL không hợp lệ");
            }

            try
            {
                var result = _crawlerService.RunCrawler(crawlingId, request);

                if (result == null)
                    return StatusCode(500, "Lỗi khi chạy crawler");

                if (!result.Success)
                    return BadRequest(result.Message);

                return Ok(result);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"[CrawlerController] Exception: {ex}");
                return StatusCode(500, "Lỗi hệ thống");
            }
        }
    }
}
