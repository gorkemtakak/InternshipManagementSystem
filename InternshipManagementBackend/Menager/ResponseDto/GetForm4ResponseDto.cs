namespace Menager.ResponseDto
{
    public class GetForm4ResponseDto
    {
        public Guid Id { get; set; }
        public Guid StudentId { get; set; }
        public Guid InternshipId { get; set; }
        public string StudentName { get; set; }
        public string StudentSurname { get; set; }
        public string CourseCode { get; set; }
        public double SchoolId { get; set; }
        public string StudentDepartment { get; set; }
        public int StudentGrade { get; set; }
        public string StudentEmail { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Q1 { get; set; }
        public string Q2
        {
            get; set;
        }
        public string Q3
        {
            get; set;
        }
        public string Q4
        {
            get; set;
        }
        public string Q5
        {
            get; set;
        }
        public string Q6
        {
            get; set;
        }
        public string Q7 { get; set; }
        public string Q8 { get; set; }
        public string Q9 { get; set; }
        public string Q10 { get; set; }
        public string GeneralAssesment { get; set; }
        public string InstutitionPersonName { get; set; }
        public string InstutitionPersonSurname { get; set; }
        public string InstutitionPersonEmail { get; set; }
        public string InstutitionPersonPosition { get; set; }
        public string InstutitionPersonNumber { get; set; }
        public string? RejectReason { get; set; }
        public int ApprovalStatusId { get; set; }

    }
}
