namespace Menager.RequestDto
{
    public class CreateStudentRequestDto
    {
        public Guid Id { get; set; }
        public double AdvisorId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Surname { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public double StudentSchoolId { get; set; }
        public string Department { get; set; }
    }
}
