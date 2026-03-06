namespace Menager.ResponseDto
{
    public class GetPersonelByIdResponseDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string Title { get; set; }
        public string Department { get; set; }
        public double PersonelSchoolId { get; set; }
    }
}
