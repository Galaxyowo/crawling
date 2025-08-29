using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace server.Models
{
	[Table("crawl_result")]
	public class CrawlResult
	{
		[Key]
		public int Id { get; set; }

		public int CrawlingId { get; set; }

		[MaxLength(255)]
		public string Label { get; set; } = string.Empty;

		[MaxLength(1000)]
		public string Value { get; set; } = string.Empty;

		public DateTime CrawledAt { get; set; } = DateTime.UtcNow;
	}
}
