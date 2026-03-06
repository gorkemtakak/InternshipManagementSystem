namespace Domain
{
    public class Admin
    {
        private Admin()
        {

        }
        public Guid Id { get; private set; }
        public string Name { get; private set; }
        public string Surname { get; private set; }
        public string Email { get; private set; }
        public string Password { get; private set; }
        public double AdminId { get; private set; }
        public Admin(string name, string surname, string email, double adminId, string password)
        {
            Id = Guid.NewGuid();
            Name = name;
            Surname = surname;
            Email = email;
            AdminId = adminId;
            Password = password;
        }
        public void UpdateAdmin(string name, string surname, string email, double adminId,string password)
        {
            Name = name;
            Surname = surname;
            Email = email;
            AdminId = adminId;
            Password = password;
        }
    }
}
