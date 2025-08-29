using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using server.Models;
using server.DTO;
using server.Models.Data;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace server.Controllers
{
    [ApiController]
    [Route("crawl-classnames/by-crawl")]
    public class CrawlClassNamesController : ControllerBase
    {
        private readonly AppDbContext _db;

        public CrawlClassNamesController(AppDbContext db)
        {
            _db = db;
        }

        // GET: crawl-classnames/by-crawl/{crawlId}
        [HttpGet("{crawlId:long}")]
        public async Task<IActionResult> GetByCrawl([FromRoute] long crawlId)
        {
            var items = await _db.ClassNameItems
                .Where(x => x.CrawlId == (int)crawlId) // ⚠ ép kiểu int
                .Select(i => new
                {
                    id = i.Id,
                    label = i.Label,
                    classname = i.Classname,
                    categoryId = i.CategoryId
                })
                .ToListAsync();

            return Ok(items);
        }

        // POST: crawl-classnames/by-crawl/{crawlId}
        [HttpPost("{crawlId:long}")]
        public async Task<IActionResult> CreateForCrawl([FromRoute] long crawlId, [FromBody] CrawlClassNamesBatchDTO dto)
        {
            if (dto?.ClassNames == null)
                return BadRequest("classNames required");

            var newItems = dto.ClassNames.Select(c => new ClassNameItem
            {
                CrawlId = (int)crawlId, // ⚠ ép kiểu int
                Label = c.Label,
                Classname = c.Classname,
                CategoryId = c.CategoryId,
                CreatedAt = DateTime.UtcNow
            }).ToList();

            _db.ClassNameItems.AddRange(newItems);
            await _db.SaveChangesAsync();

            var created = newItems.Select(i => new
            {
                id = i.Id,
                label = i.Label,
                classname = i.Classname,
                categoryId = i.CategoryId
            });

            return Ok(created);
        }

        // PUT: crawl-classnames/by-crawl/{crawlId}
        [HttpPut("{crawlId:long}")]
        public async Task<IActionResult> ReplaceForCrawl([FromRoute] long crawlId, [FromBody] CrawlClassNamesBatchDTO dto)
        {
            if (dto?.ClassNames == null)
                return BadRequest("classNames required");

            var oldItems = _db.ClassNameItems.Where(x => x.CrawlId == (int)crawlId); // ⚠ ép kiểu int
            _db.ClassNameItems.RemoveRange(oldItems);

            var newItems = dto.ClassNames.Select(c => new ClassNameItem
            {
                CrawlId = (int)crawlId, // ⚠ ép kiểu int
                Label = c.Label,
                Classname = c.Classname,
                CategoryId = c.CategoryId,
                CreatedAt = DateTime.UtcNow
            }).ToList();

            _db.ClassNameItems.AddRange(newItems);
            await _db.SaveChangesAsync();

            var created = newItems.Select(i => new
            {
                id = i.Id,
                label = i.Label,
                classname = i.Classname,
                categoryId = i.CategoryId
            });

            return Ok(created);
        }
    }
}
