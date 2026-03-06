using Common;

namespace Domain
{
    public class Form4
    {
        private Form4()
        {

        }
        public Guid Id { get; private set; }
        public Guid StudentId { get; private set; }
        public Student Student { get; private set; }
        public Internship Internship { get; private set; }
        public Guid InternshipId { get; private set; }
        public string StudentName { get; private set; }
        public string StudentSurname { get; private set; }
        public string CourseCode { get; private set; }
        public double SchoolId { get; private set; }
        public string StudentDepartment { get; private set; }
        public int StudentGrade { get; private set; }
        public string StudentEmail { get; private set; }
        public DateTime StartDate { get; private set; }
        public DateTime EndDate { get; private set; }
        public string Q1 { get; private set; }
        public string Q2
        {
            get; private set;
        }
        public string Q3
        {
            get; private set;
        }
        public string Q4
        {
            get; private set;
        }
        public string Q5
        {
            get; private set;
        }
        public string Q6
        {
            get; private set;
        }
        public string Q7 { get; private set; }
        public string Q8 { get; private set; }
        public string Q9 { get; private set; }
        public string Q10 { get; private set; }
        public string GeneralAssesment { get; private set; }
        public string InstutitionPersonName { get; private set; }
        public string InstutitionPersonSurname { get; private set; }
        public string InstutitionPersonEmail { get; private set; }
        public string InstutitionPersonPosition { get; private set; }
        public string InstutitionPersonNumber { get; private set; }
        public string? RejectReason { get; private set; }
        public ApprovalStatus ApprovalStatus { get; private set; }
        public int ApprovalStatusId
        { get; private set; }
        public Form4(Guid studentId, Guid internshipId, string studentName, string studentSurname, string courseCode, double schoolId, string studentDpartment, int grade, string studentMail, DateTime startDate, DateTime endDate, string q1, string q2, string q3, string q4, string q5, string q6, string q7, string q8, string q9, string q10, string generalAssement, string instutitionPersonName, string instutitionPersonSurname, string instutitionPersonEmail, string instutitionPersonPosition, string instutitionPersonNumber, int approvalStatusId, string rejectReason)
        {
            Id = Guid.NewGuid();
            InternshipId = internshipId;
            StudentId = studentId;
            StudentName = studentName;
            StudentSurname = studentSurname;
            CourseCode = courseCode;
            SchoolId = schoolId;
            StudentDepartment = studentDpartment;
            StudentGrade = grade;
            StudentEmail = studentMail;
            StartDate = startDate;
            EndDate = endDate;
            InstutitionPersonName = instutitionPersonName;
            InstutitionPersonSurname = instutitionPersonSurname;
            InstutitionPersonEmail = instutitionPersonEmail;
            InstutitionPersonPosition = instutitionPersonPosition;
            InstutitionPersonNumber = instutitionPersonNumber;
            ApprovalStatusId = (int)ApprovalStatus.Pending;
            Q1 = q1;
            Q2 = q2;
            Q3 = q3;
            Q4 = q4;
            Q5 = q5;
            Q6 = q6;
            Q7 = q7;
            Q8 = q8;
            Q9 = q9;
            Q10 = q10;
            GeneralAssesment = generalAssement;
            ApprovalStatusId = approvalStatusId;
            RejectReason = rejectReason;
        }
        public void UpdateStatus(int status, string? rejectReason)
        {
            if (status == (int)ApprovalStatus.Rejected)
            {
                RejectReason = rejectReason;
                ApprovalStatusId = status;
            }
            else
            {
                ApprovalStatusId = status;
            }
        }
    }
}
