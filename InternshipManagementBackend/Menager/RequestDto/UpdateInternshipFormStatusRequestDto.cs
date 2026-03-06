using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.RequestDto
{
    public class UpdateInternshipFormStatusRequestDto
    {
        public Guid Id { get; set; }
        public int StatusId { get; set; }
        public string? RejectReason { get; set; }
    }
}
