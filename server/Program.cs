using Microsoft.AspNetCore.Builder;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.EntityFrameworkCore;
using server.Models.Data;
using server.Services;
using AutoMapper;

var builder = WebApplication.CreateBuilder(args);

// Lấy connection string từ appsettings.json
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// Đăng ký AppDbContext với MySQL
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(
        connectionString,
        new MySqlServerVersion(new Version(8, 0, 26)) // đổi đúng version MySQL của anh
    )
);

// Đăng ký AutoMapper với profile đã tạo
builder.Services.AddAutoMapper(typeof(MappingProfile));

// Đăng ký các Service
// Đăng ký các Service
builder.Services.AddScoped<ICrawlerService, CrawlerService>();
builder.Services.AddScoped<ICrawlingCategoryService, CrawlingCategoryService>();
builder.Services.AddScoped<ICrawlConfigService, CrawlConfigService>();
builder.Services.AddScoped<IDataCategoryService, DataCategoryService>();
builder.Services.AddScoped<ICategorizedDataService, CategorizedDataService>();
builder.Services.AddScoped<IProductService, ProductService>();

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Cấu hình CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowLocalDev", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });

    options.AddPolicy("AllowAllDev", p =>
    {
        p.AllowAnyOrigin()
         .AllowAnyHeader()
         .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowLocalDev");

app.MapControllers();

app.Run();
