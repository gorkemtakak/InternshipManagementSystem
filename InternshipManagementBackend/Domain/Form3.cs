using Common;

namespace Domain
{
    public class Form3
    {
        private Form3()
        {
            
        }
        public Guid Id { get; private set; }
        public Guid StudentId { get; private set; }
        public Student Student { get; private set; }
        public Internship Internship { get; private set; }
        public Guid InternshipId { get; private set; }
        public double SchoolId { get; private set; }
        public int Grade { get; private set; }
        public DateTime StartDate { get; private set; }
        public DateTime EndDate { get; private set; }
        public Assesment Q1 { get; private set; }
        public int Q1Id
        { get; private set; }
        public Assesment Q2 { get; private set; }
        public int Q2Id
        { get; private set; }
        public Assesment Q3 { get; private set; }
        public int Q3Id
        { get; private set; }
        public string FirmName { get; private set; }
        public string FirmType { get; private set; }
        public string Country { get; private set; }
        public string DepartmentName { get; private set; }
        public string FirmAddress { get; private set; }
        public string Number { get; private set; }
        public int TotalNumberOfEmployee { get; private set; }
        public string Email { get; private set; }
        public string Name { get; private set; }
        public string Surname { get; private set; }
        public string Phone { get; private set; }
        public string Position { get; private set; }
        public Form3(Guid studentId, Guid internshipId, int q1, int q2, int q3, string firmName, string firmType, string firmAddress, string country, string departmentName, string number, int totalNumberOfEmployee, string email, string name, string surname, string phone, string position,double schoolId, int grade, DateTime startDate, DateTime endDate)
        {
            Id = Guid.NewGuid();
            StudentId = studentId;
            InternshipId = internshipId;
            Q1Id = q1;
            Q2Id = q2;
            Q3Id = q3;
            FirmName = firmName;
            FirmType = firmType;
            FirmAddress = firmAddress;
            Country = country;
            DepartmentName = departmentName;
            Number = number;
            TotalNumberOfEmployee = totalNumberOfEmployee;
            Email = email;
            Name = name;
            Surname = surname;
            Phone = phone;
            Position = position;
            SchoolId = schoolId;
            Grade = grade;
            StartDate = startDate;
            EndDate = endDate;
        }
    }
}
