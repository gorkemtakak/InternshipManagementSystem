namespace Menager.RequestDto
{
    public class UploadImageToFormRequestDto
    {
        public Guid Id { get; set; }
        public string CourseCode { get; set; }
        public byte[] Image { get; set; }
    }
}
