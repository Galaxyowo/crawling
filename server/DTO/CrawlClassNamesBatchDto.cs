using System.Collections.Generic;

namespace server.DTO
{
    public class CrawlClassNamesBatchDTO
    {
        public List<ClassNameDto> ClassNames { get; set; } = new();
    }

    public class ClassNameDto
    {
        public string Label { get; set; } = string.Empty;
        public string Classname { get; set; } = string.Empty;
        // thêm nếu muốn phân loại
        public int CategoryId { get; set; }
    }
}
