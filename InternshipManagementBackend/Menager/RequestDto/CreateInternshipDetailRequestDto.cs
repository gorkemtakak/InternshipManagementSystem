using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.RequestDto
{
    public class CreateInternshipDetailRequestDto
    {
        public Guid Id { get; set; }
        public Guid InternshipId { get; set; }
        public int PageNumber { get; set; }
        public string DailySubject { get; set; }
        public string Explanation { get; set; }
        public string Department { get; set; }
    }
}
