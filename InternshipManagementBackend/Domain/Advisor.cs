namespace Domain
{
    public class Advisor
    {
        private Advisor()
        {

        }
        public Guid Id { get; private set; }
        public string Name { get; private set; }
        public string Surname { get; private set; }
        public string Email { get; private set; }
        public string Password { get; private set; }
        public string Department { get; private set; }
        public bool IsActive { get; private set; }
        public double AdvisorSchoolId { get; private set; }

        public List<Student> StudentList = new();
        public List<Announcement> AnnouncementList = new();

        public Advisor(string name, string surname, string email, string password, string department, double avisorSchoolId)
        {
            Id = Guid.NewGuid();
            Name = name;
            Surname = surname;
            Email = email;
            Password = password;
            IsActive = true;
            Department = department;
            AdvisorSchoolId = avisorSchoolId;
        }
        public void UpdateAdvisor(string name, string surname, string email, string password, string department)
        {
            Name = name;
            Surname = surname;
            Email = email;
            Password = password;
            Department = department;
        }
        public void SetState(bool isActive)
        {
            IsActive = isActive;
        }
        public void AddStudent(Student student)
        {
            StudentList.Add(student);
        }
        public void AddAnnouncement(Announcement announcement)
        {
            AnnouncementList.Add(announcement);
        }
    }
}
