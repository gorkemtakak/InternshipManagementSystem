using Domain;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.ResponseDto
{
    public class GetFormDetailResponseDto
    {
        public Guid Id { get; private set; }
        public Guid InternshipId { get; private set; }
        public string Department { get; private set; }
        public string DailySubject { get; private set; }
        public int PageNumber { get; private set; }
        public string Explanation { get; private set; }
        public DateTime Date { get; private set; }
        public int InternshipDetailStatusIdBySchool { get; set; }
        public int InternshipStatusIdByPersonel { get; set; }
    }
}
