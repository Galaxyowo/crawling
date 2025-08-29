using System.Collections.Generic;

namespace server.DTO
{
    public class CrawlCreateRequest
    {
        public int Id { get; set; }
        public string Url { get; set; } = string.Empty;
        public string? Name { get; set; }
        public int TotalItems { get; set; }
        public int? CategoryId { get; set; }
        public int? DataCategoryId { get; set; }

        // --- Bổ sung / cấu hình crawl ---
        public string? CrawlName { get; set; }             // tên crawl để lưu ảnh
        public string? ImageSelector { get; set; }         // CSS selector để lấy ảnh
        public bool EnableLoadMore { get; set; } = false;
        public int LoadMoreTimes { get; set; } = 3;
        public int LoadMoreDelayMs { get; set; } = 800;
        public bool EnableAntiBot { get; set; } = false;
        public string? UserAgentOverride { get; set; }
        public bool UseHeadless { get; set; } = true;

        // Nếu muốn explicit selector để wait trước khi crawl
        public string? WaitSelector { get; set; }

        // Các nhóm classname để crawl (label + selector)
        public List<CrawlClassNamesBatchDTO>? ClassNames { get; set; } = new();
    }

    public class CrawlUpdateRequest
    {
        public int Id { get; set; }
        public string Url { get; set; } = string.Empty;
        public string? Name { get; set; }
        public int TotalItems { get; set; }
        public int? CategoryId { get; set; }
        public int? DataCategoryId { get; set; }

        // --- Bổ sung ---
        public string? CrawlName { get; set; }
        public string? ImageSelector { get; set; }
        public bool EnableLoadMore { get; set; } = false;
        public int LoadMoreTimes { get; set; } = 3;
        public int LoadMoreDelayMs { get; set; } = 800;
        public bool EnableAntiBot { get; set; } = false;
        public string? UserAgentOverride { get; set; }
        public bool UseHeadless { get; set; } = true;

        public string? WaitSelector { get; set; }

        public List<CrawlClassNamesBatchDTO>? ClassNames { get; set; } = new();
    }
}
