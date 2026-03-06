namespace Menager.ResponseDto
{
    public class GetStudentByAdvisorIdResponseDto
    {
        public Guid Id { get; set; }
        public Guid AdvisorId { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string Department { get; set; }
        public double StudentSchoolId { get; set; }
        public bool IsActive { get; set; }
        public List<GetInternshipResponseDto> InternshipList { get; set; } = new();
    }
}
