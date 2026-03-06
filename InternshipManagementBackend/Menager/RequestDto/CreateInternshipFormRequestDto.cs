using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.RequestDto
{
    public class CreateInternshipFormRequestDto
    {
        public Guid? Id { get; set; }
        public Guid StudentId { get; set; }
        public int StatusId { get; set; }
        public string? RejectReason { get; set; }
        public double StudentIdentityNumber { get; set; }
        public string StudentName { get; set; }
        public string StudentSurname { get; set; }
        public string StudentPhoneNumber { get; set; }
        public string Faculty { get; set; }
        public string Department { get; set; }
        public string ClassYear { get; set; }
        public string InstutitionName { get; set; }
        public string Address { get; set; }
        public string PhoneNumber { get; set; }
        public string CourseCode { get; set; }
        public string? AuthorizedPersonTitle { get; set; }
        public string? AuthorizedPersonEmail { get; set; }
        public int InternshipTypeId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int DateCount { get; set; }
        public bool IsDependentToParent { get; set; }
        //Instutition Advisor Part
        public string Name { get; set; } = string.Empty;
        public string Surname { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;

        // Internship Part
        public int TotalNumberOfEmployee { get; set; }
        public string CompanyName { get; set; } = string.Empty;
    }
}
