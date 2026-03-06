using Domain;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.RequestDto
{
    public class CreateAnnouncementRequestDto
    {
        public string Title { get;  set; }
        public bool Status { get;  set; }
        public DateTime StartDate { get;  set; }
        public DateTime EndDate { get;  set; }
        public string Description { get;  set; }
        public Guid AdvisorId { get;  set; }
        public byte[]? Data { get; set; }
    }
}
