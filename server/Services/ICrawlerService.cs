using server.DTO;

namespace server.Services
{
    public interface ICrawlerService
    {
        CrawlerResultDto RunCrawler(long crawlingId, CrawlCreateRequest request);
    }
}
