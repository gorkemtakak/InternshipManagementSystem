using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.RequestDto
{
    public class UpdateInternshipDetailRequestDto
    {
        public Guid Id { get; set; }
        public string department { get; set; } = string.Empty;
        public string dailySubject { get; set; } = string.Empty;
        public int pageNumber { get; set; }
        public string explanation { get; set; } = string.Empty;
    }
}
