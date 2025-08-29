using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace server.Models
{
    public class CrawlerResult
    {
        [Required]
        public bool Success { get; set; }

        [Required]
        public string Message { get; set; } = string.Empty;

        // Thay object bằng Dictionary hoặc một class chi tiết hơn nếu muốn
        public Dictionary<string, List<string>>? ExtractedData { get; set; }

        // Danh sách sản phẩm đã lưu (nếu crawl thành công)
        public List<Product>? SavedProducts { get; set; }

        // Số lượng ảnh đã crawl
        public int SavedImagesCount { get; set; } = 0;
    }
}
