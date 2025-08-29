using Microsoft.EntityFrameworkCore;
using server.Models;
using server.Models.Data;

namespace server.Models.Data
{
    public class AppDbContext : DbContext
    {
        public DbSet<ProductMetadata> ProductMetadata { get; set; } = null!;
        public DbSet<Product> Products { get; set; }
        public DbSet<CrawlResult> CrawlResults { get; set; }
        public DbSet<ClassNameItem> ClassNameItems { get; set; }
        public DbSet<CrawlingCategory> CrawlingCategories { get; set; }
        public DbSet<CrawlConfig> CrawlConfigs { get; set; }
        public DbSet<DataCategory> DataCategories { get; set; }

        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Product>()
                .HasIndex(c => c.CrawlingId);

            modelBuilder.Entity<CrawlResult>(entity =>
            {
                entity.ToTable("crawl_results");

                entity.HasKey(e => e.Id);

                entity.Property(e => e.Label).IsRequired();
                entity.Property(e => e.Value).IsRequired();
                entity.Property(e => e.CrawledAt).IsRequired();

                entity.HasIndex(e => e.CrawlingId);
            });

            modelBuilder.Entity<ClassNameItem>(entity =>
            {
                entity.HasKey(e => e.Id);

                entity.Property(e => e.Label).IsRequired();
                entity.Property(e => e.Classname).IsRequired();
                entity.Property(e => e.CreatedAt).IsRequired();
            });
        }
    }
}
