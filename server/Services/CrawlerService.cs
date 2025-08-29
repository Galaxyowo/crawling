using OpenQA.Selenium;
using OpenQA.Selenium.Chrome;
using OpenQA.Selenium.Support.UI;
using server.DTO;
using server.Models;
using server.Models.Data;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Threading;

namespace server.Services
{
    public class CrawlerService : ICrawlerService
    {
        private readonly AppDbContext _context;

        public CrawlerService(AppDbContext context)
        {
            _context = context;
        }

        public CrawlerResultDto RunCrawler(long crawlingId, CrawlCreateRequest request)
        {
            var resultDto = new CrawlerResultDto();

            if (request == null || string.IsNullOrWhiteSpace(request.Url))
            {
                resultDto.Success = false;
                resultDto.Message = "URL không hợp lệ";
                return resultDto;
            }

            var results = new Dictionary<string, List<string>>();
            var images = new List<string>();
            var products = new List<Product>();

            try
            {
                var options = new ChromeOptions();
                if (request.UseHeadless)
                    options.AddArgument("--headless=new");
                options.AddArgument("--no-sandbox");
                options.AddArgument("--disable-dev-shm-usage");
                options.AddArgument("--disable-gpu");
                options.AddArgument("--ignore-certificate-errors");
                if (!string.IsNullOrWhiteSpace(request.UserAgentOverride))
                    options.AddArgument($"--user-agent={request.UserAgentOverride}");

                using var driver = new ChromeDriver(options);
                driver.Manage().Timeouts().PageLoad = TimeSpan.FromSeconds(60);
                driver.Navigate().GoToUrl(request.Url);

                var js = (IJavaScriptExecutor)driver;

                int times = Math.Max(1, request.LoadMoreTimes);
                int delay = request.LoadMoreDelayMs > 0 ? request.LoadMoreDelayMs : 800;

                if (request.EnableLoadMore)
                {
                    for (int i = 0; i < times; i++)
                    {
                        js.ExecuteScript("window.scrollTo(0, document.body.scrollHeight);");
                        Thread.Sleep(delay);
                    }
                }
                else if (request.EnableAntiBot)
                {
                    for (int i = 0; i < Math.Max(3, times); i++)
                    {
                        js.ExecuteScript("window.scrollBy(0,200);");
                        Thread.Sleep(delay);
                    }
                }

                var wait = new WebDriverWait(driver, TimeSpan.FromSeconds(10));

                // Crawl theo classname
                if (request.ClassNames != null)
                {
                    foreach (var batch in request.ClassNames)
                    {
                        if (batch?.ClassNames == null) continue;

                        foreach (var item in batch.ClassNames)
                        {
                            try
                            {
                                wait.Until(d => d.FindElements(By.CssSelector(item.Classname)).Count > 0);
                                var els = driver.FindElements(By.CssSelector(item.Classname));
                                results[item.Label ?? item.Classname] = els
                                    .Select(e => e.Text.Trim())
                                    .Where(t => !string.IsNullOrWhiteSpace(t))
                                    .ToList();
                            }
                            catch
                            {
                                results[item.Label ?? item.Classname] = new List<string>();
                            }
                        }
                    }
                }

                // Crawl ảnh
                if (!string.IsNullOrWhiteSpace(request.ImageSelector))
                {
                    try
                    {
                        wait.Until(d => d.FindElements(By.CssSelector(request.ImageSelector)).Count > 0);
                        images = driver.FindElements(By.CssSelector(request.ImageSelector))
                            .Select(e => e.GetAttribute("src"))
                            .Where(s => !string.IsNullOrWhiteSpace(s))
                            .ToList();
                    }
                    catch { }
                }

                driver.Quit();

                // Lưu DB và ảnh
                string crawlFolder = Path.Combine("img", request.CrawlName ?? "crawl");
                if (!Directory.Exists(crawlFolder)) Directory.CreateDirectory(crawlFolder);
                using var wc = new WebClient();

                var names = results.ContainsKey("name") ? results["name"] : new List<string>();
                var prices = results.ContainsKey("price") ? results["price"] : new List<string>();

                for (int i = 0; i < names.Count; i++)
                {
                    string name = names[i];
                    string price = i < prices.Count ? prices[i] : "";
                    string imageUrl = i < images.Count ? images[i] : "";

                    bool exists = _context.Products.Any(p =>
                        p.CrawlingId == (int)crawlingId &&
                        p.Name == name &&
                        p.Price == price &&
                        p.Url == request.Url
                    );
                    if (exists) continue;

                    var product = new Product
                    {
                        CrawlingId = (int)crawlingId,
                        Name = name,
                        Price = price,
                        Url = request.Url,
                        ImageUrl = imageUrl,
                        CreatedAt = DateTime.UtcNow
                    };
                    _context.Products.Add(product);
                    _context.SaveChanges();

                    // lưu ảnh
                    if (!string.IsNullOrWhiteSpace(imageUrl))
                    {
                        try
                        {
                            string ext = Path.GetExtension(imageUrl);
                            if (string.IsNullOrWhiteSpace(ext) || ext.Length > 5) ext = ".jpg";
                            string safeName = string.Join("_", name.Split(Path.GetInvalidFileNameChars()));
                            string filePath = Path.Combine(crawlFolder, $"{safeName}_{product.Id}{ext}");
                            wc.DownloadFile(imageUrl, filePath);
                        }
                        catch { }
                    }

                    products.Add(product);
                }

                resultDto.Success = true;
                resultDto.Message = "Crawl thành công";
                resultDto.Data = new
                {
                    CrawlingId = crawlingId,
                    Url = request.Url,
                    ExtractedData = results,
                    SavedProducts = products,
                    SavedImagesCount = images.Count
                };
            }
            catch (Exception ex)
            {
                resultDto.Success = false;
                resultDto.Message = "Lỗi crawl: " + ex.Message;
            }

            return resultDto;
        }
    }
}
