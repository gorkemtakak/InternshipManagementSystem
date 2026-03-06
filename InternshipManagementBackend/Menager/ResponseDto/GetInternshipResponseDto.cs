namespace Menager.ResponseDto
{
    public class GetInternshipResponseDto
    {
        public Guid Id { get; set; }
        public Guid StudentId { get; set; }
        public double StudentSchoolId { get; set; }
        public Guid PersonelId { get; set; }
        public string StudentName { get; set; }
        public string StudentSurname { get; set; }
        public string StudentEmail { get; set; }
        public string Department { get; set; }
        public string CompanyName { get; set; }
        public string CourseId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int InternshipStatusIdByPeronel { get; set; }
        public int InternshipStatusIdBySchool { get; set; }
        public int InternshipDetailLength { get; set; }
        public List<GetFormDetailResponseDto> InternsipDetailList { get; set; }
    }
}
