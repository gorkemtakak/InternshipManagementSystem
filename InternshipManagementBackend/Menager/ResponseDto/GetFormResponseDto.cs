using Domain;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.ResponseDto
{
    public class GetFormResponseDto
    {
        public Guid Id { get; set; }
        public Guid StudentId { get; set; }
        public string StudentName { get; set; }
        public string StudentSurname { get; set; }
        public string Department { get; set; }
        public string CompanyName { get; set; }
        public string CourseId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int InternshipStatusIdBySchool { get; set; }
        public int InternshipStatusIdByPeronel { get; set; }
        public List<GetFormDetailResponseDto> DetailList { get; set; } = new();

    }
}
