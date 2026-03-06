namespace Menager.RequestDto
{
    public class CreatePersonelRequestDto
    {
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Email { get; set; }
        public string Title { get; set; }
        public string Department { get; set; }
        public string Password { get; set; }
        public double PersonelSchoolId { get; set; }

    }
}
