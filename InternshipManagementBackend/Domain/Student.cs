namespace Domain
{
    public class Student
    {
        private Student()
        {

        }
        public Student(Guid advisorId, string name, string surname, string email, string password, double studentSchoolId, string department)
        {
            Id = Guid.NewGuid();
            AdvisorId = advisorId;
            Name = name;
            Surname = surname;
            Email = email;
            Password = password;
            StudentSchoolId = studentSchoolId;
            IsActive = true;
            Department = department;
        }
        public Guid Id { get; private set; }
        public Guid AdvisorId { get; private set; }
        public string Name { get; private set; }
        public string Surname { get; private set; }
        public string Email { get; private set; }
        public string Password { get; private set; }
        public string Department { get; private set; }
        public double StudentSchoolId { get; private set; }
        public bool IsActive { get; private set; }
        public Advisor Advisor { get; private set; }
        public List<Internship> Internships = new();
        public List<Announcement> AnnouncementList = new();
        public void UpdateStudent(Guid advisorId, string name, string surname, string email, string password, bool isActive, string department)
        {
            AdvisorId = advisorId;
            Name = name;
            Surname = surname;
            Email = email;
            Password = password;
            IsActive = isActive;
            Department = department;
        }
        public void UpdateState(bool isActive)
        {
            IsActive = isActive;
        }
    }
}
