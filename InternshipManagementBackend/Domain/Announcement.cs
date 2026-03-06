using System.Security.Cryptography;

namespace Domain
{
    public class Announcement
    {
        public Guid Id { get; private set; }
        public string Title { get; private set; }
        public bool Status { get; private set; }
        public DateTime StartDate { get; private set; }
        public DateTime EndDate { get; private set; }
        public string Description { get; private set; }
        public byte[]? Data { get; private set; }
        public Advisor Advisor { get; private set; }
        public Guid AdvisorId { get; private set; }
        public List<Student> StudentList { get; private set; } = new();
        public Announcement(string title, bool isActive, DateTime startDate, DateTime endDate, string description, Guid advisorId, byte[]? data)
        {
            Id = Guid.NewGuid();
            Title = title;
            Status = isActive;
            StartDate = startDate;
            EndDate = endDate;
            Description = description;
            AdvisorId = advisorId;
            Data = data;

        }
        public void UploadFile(byte[] data)
        {
            Data = data;
        }
        public void UpdateAnnouncement(string title, bool isActive, DateTime startDate, DateTime endDate, string description, Guid advisorId)
        {
            Title = title;
            Status = isActive;
            StartDate = startDate;
            EndDate = endDate;
            Description = description;
            AdvisorId = advisorId;
        }
        public void AddResponsibleStudent(List<Student> students)
        {
            StudentList.AddRange(students);
        }
        private Announcement()
        {
            
        }
    }
}
