namespace server.DTO
{
    public class ProductMetadataDTO
    {
        public int Id { get; set; }              // Id metadata
        public int ProductId { get; set; }       // FK -> Product
        public string Key { get; set; } = "";    // Label (ví dụ "Tên sản phẩm", "Giá")
        public string? Value { get; set; }       // ClassName (có thể rỗng)
    }
}
