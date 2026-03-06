using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.RequestDto
{
    public class CreateInternshipRequestDto
    {
        public Guid Id { get; set; }
        public Guid InstutionId { get; set; }
        public Guid InternshipFormId { get; set; }
        public string CourseId { get; set; } = string.Empty;
        public string ServiceArea { get; set; } = string.Empty;
        public int TotalNumberOfEmployee { get; set; }
        public string CompanyName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }

    }
}
