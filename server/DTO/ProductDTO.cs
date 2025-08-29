using System;
using System.Collections.Generic;

namespace server.DTO
{
    // =========================
    // Output DTO (GET)
    // =========================
    public class ProductDTO
    {
        public int Id { get; set; }
        public int CrawlingId { get; set; }
        public string Url { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Price { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public string Description { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;

        // Metadata
        public List<ProductMetadataDTO> Metadata { get; set; } = new List<ProductMetadataDTO>();
    }

    // =========================
    // Input DTO cho Create
    // =========================
    public class ProductCreateDTO
    {
        public int CrawlingId { get; set; }
        public string Url { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Price { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;

        // Metadata động
        public List<ProductMetadataDTO>? Metadata { get; set; }
    }

    // =========================
    // Input DTO cho Update
    // =========================
    public class ProductUpdateDTO
    {
        public int Id { get; set; }
        public int CrawlingId { get; set; }
        public string Url { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Price { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;

        // Metadata động
        public List<ProductMetadataDTO>? Metadata { get; set; }
    }

    // =========================
    // Request DTO dùng cho POST/PUT
    // =========================
    public class ProductRequestDTO
    {
        public int CrawlingId { get; set; }
        public string Url { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Price { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;

        // Metadata động
        public List<ProductMetadataDTO>? Metadata { get; set; }
    }
}
