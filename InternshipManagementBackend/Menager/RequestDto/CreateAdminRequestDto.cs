namespace Menager.RequestDto
{
    public class CreateAdminRequestDto
    {
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public double AdminId { get; set; }
    }
}
