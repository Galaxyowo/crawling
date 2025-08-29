namespace server.DTO
{
    public class DataCategoryDTO
    {
        public int Id { get; set; }
        public required string Name { get; set; }
        public int TotalPages { get; set; } = 0;
    }
}
