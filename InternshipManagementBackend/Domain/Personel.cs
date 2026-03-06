namespace Domain
{
    public class Personel
    {
        private Personel()
        {

        }
        public Guid Id { get; private set; }
        public string Name { get; private set; }
        public string Surname { get; private set; }
        public string Email { get; private set; }
        public string Password { get; private set; }
        public string Title { get; private set; }
        public string Department { get; private set; }
        public double PersonelSchoolId { get; private set; }

        public Personel(string name, string surname, string email, string title, string department, string password, double personelId)
        {
            Id = Guid.NewGuid();
            Name = name;
            Surname = surname;
            Email = email;
            Title = title;
            Department = department;
            Password = password;
            PersonelSchoolId = personelId;
        }
        public void UpdatePersonel(string name, string surname, string email, string title, string department,string password)
        {
            Name = name;
            Surname = surname;
            Email = email;
            Title = title;
            Department = department;
            Password = password;
        }

    }
}
