namespace server.DTO
{
    public class CrawlerResultDto
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public object? Data { get; set; } // thêm property Data để CrawlerService truy cập
    }
}
