using AutoMapper;
using server.DTO;
using server.Models;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<CrawlingCategoryDTO, CrawlingCategory>();
        CreateMap<CrawlingCategory, CrawlingCategoryDTO>();
    }
}
