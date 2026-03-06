namespace Menager.ResponseDto
{
    public class GetEveryoneForAdminResponseDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Department { get; set; }
        public double SchoolId { get; set; }
        public double AdvisorId { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string UserType { get; set; }
        public string Title { get; set; }
    }
}
