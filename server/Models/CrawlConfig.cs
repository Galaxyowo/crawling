// File: Models/CrawlConfig.cs
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace server.Models
{
    [Table("crawl_config")]
    public class CrawlConfig
    {
        [Key]
        public int Id { get; set; }

        [Required, MaxLength(500)]
        public string Url { get; set; } = string.Empty;

        [MaxLength(255)]
        public string? Name { get; set; }                // ✔ mới

        public int? CategoryId { get; set; }             // crawl category
        public int? DataCategoryId { get; set; }         // data category ✔ mới

        public int TotalData { get; set; } = 0;          // tuỳ chọn lưu tổng (cache)

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
    }
}
