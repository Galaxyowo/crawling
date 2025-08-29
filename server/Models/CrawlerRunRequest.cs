using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace server.Models
{
    public class CrawlerRunRequest
    {
        public string Url { get; set; } = string.Empty;
        public string? LoadMode { get; set; }
        public int? Time { get; set; }

        // thêm cho image
        public string? ImageSelector { get; set; }

        // thêm crawl name
        public string? CrawlName { get; set; }

        public string WaitSelector { get; set; }

        public bool UseHeadless { get; set; } = true;
        public bool EnableAntiBot { get; set; } = false;
        public string? UserAgent { get; set; }
    }

}
