using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace server.Models
{
    public class ClassNameItem
    {
        public int Id { get; set; }
        public int CrawlId { get; set; }
        public int CategoryId { get; set; }
        [Required]
        public string Label { get; set; } = string.Empty;
        [Required]
        public string Classname { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }
}
