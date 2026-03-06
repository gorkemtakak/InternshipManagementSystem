using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.RequestDto
{
    public class UpdateAdvisorRequestDto
    {
        public Guid Id { get; set; }
        public Guid AdvisorSystemId { get; set; }
        public double AdvisorId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Surname { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
    }
}
