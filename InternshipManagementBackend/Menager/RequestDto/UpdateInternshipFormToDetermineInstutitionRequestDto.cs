using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.RequestDto
{
    public class UpdateInternshipFormToDetermineInstutitionRequestDto
    {
        public Guid Id { get; set; }
        public string InstitutionName { get; set; }
        public string Address { get; set; }
        public string PhoneNumber { get; set; }
        public string AuthorizedPersonTitle { get; set; }
    }
}
