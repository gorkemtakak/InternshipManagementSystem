using Domain;

namespace Menager.ResponseDto
{
    public class GetAnnouncementResponseDto
    {
        public Guid Id { get;  set; }
        public string Title { get;  set; }
        public bool Status { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string Description { get; set; }
        public byte[]? Data { get; set; }
        public Guid AdvisorId { get; set; }
        public List<GetStudentResponseDto> StudentList { get; set; } = new();
    }
}
