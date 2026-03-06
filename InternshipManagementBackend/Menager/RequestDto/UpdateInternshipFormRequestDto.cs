using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.RequestDto
{
    public class UpdateInternshipFormRequestDto
    {
        public Guid Id { get; set; }
        public Guid StudentId { get; set; }
        public double StudentIdentityNumber { get; set; }
        public string StudentName { get; set; }
        public string StudentSurname { get; set; }
        public string StudentPhoneNumber { get; set; }
        public string Faculty { get; set; }
        public string Department { get; set; }
        public string ClassYear { get; set; }
        public string CourseCode { get; set; }
        public int InternshipTypeId { get; set; }
        public int InternshipStatusId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int DateCount { get; set; }
        public bool IsDependentToParent { get; set; }

    }
}
