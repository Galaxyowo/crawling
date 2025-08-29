using System;
using server.DTO;

namespace server.DTO
{
    public class CrawlingCategoryDTO
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public int TotalCrawls { get; set; }
    }
}
