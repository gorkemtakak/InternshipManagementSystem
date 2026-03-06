using Common;

namespace Domain
{
    public class Internship
    {
        private Internship()
        {

        }
        public Guid Id { get; private set; }
        public Guid StudentId { get; private set; }
        public Guid InstutitionAdvisorId { get; private set; }
        public string StudentName { get; private set; }
        public string StudentSurname { get; private set; }
        public string ServiceArea { get; private set; }
        public int TotalNumberOfEmployee { get; private set; }
        public string CompanyName { get; private set; }
        public string CourseId { get; private set; }
        public DateTime StartDate { get; private set; }
        public DateTime? EndDate { get; private set; }

        public List<InternshipDetail> InternshipDetailList = new();
        public InstutitionAdvisor InstutitionAdvisor { get; set; }
        public InternshipForm InternshipForm { get; set; }
        public Guid InternshipFormId { get; set; }
        public int InternshipStatusIdBySchool { get; private set; }
        public ApprovalStatus InternshipStatusBySchool { get; private set; }
        public int InternshipStatusIdByPeronel { get; private set; }
        public ApprovalStatus InternshipStatusByPersonel { get; private set; }
        public Internship(Guid studentId, Guid instutionId, Guid internshipFormId, string studentName, string studentSurname, string serviceArea, int totalNumberOfEmployee, string courseId, DateTime startDate, DateTime endDate, string companyName,int statusId)
        {
            Id = Guid.NewGuid();
            StudentId = studentId;
            InstutitionAdvisorId = instutionId;
            InternshipFormId = internshipFormId;
            StudentName = studentName;
            StudentSurname = studentSurname;
            ServiceArea = serviceArea;
            TotalNumberOfEmployee = totalNumberOfEmployee;
            CourseId = courseId;
            StartDate = startDate;
            EndDate = endDate;
            InternshipStatusIdBySchool = statusId;
            InternshipStatusIdByPeronel = 0;
            CompanyName = companyName;
        }
        public void AddInternshipDetail(InternshipDetail internshipDetail)
        {
            InternshipDetailList.Add(internshipDetail);
        }
        public void setEndDate()
        {
            EndDate = DateTime.Now;
        }
        public void setStartDate()
        {
            StartDate = DateTime.Now;
        }
        public void UpdateStatus(int statusId)
        {
            InternshipStatusIdBySchool = statusId;
        }

        public void UpdateStatusByInstutition(int statusId)
        {
            InternshipStatusIdByPeronel = statusId;
        }
        public void UpdateInternship(string studentName, string studentSurname, string department, string companyName, string courseId, DateTime startDate, DateTime endDate)
        {
            StudentName = studentName;
            StudentSurname = studentSurname;
            ServiceArea = department;
            CompanyName = companyName;
            CourseId = courseId;
            StartDate = startDate;
            EndDate = endDate;
        }

    }
}
