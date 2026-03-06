using Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.ResponseDto
{
    public class GetInternshipFormResponseDto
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
        public int InternshipTypeId
        { get; set; }
        public int InternshipFormStatusId
        { get; set; }
        public string? RejectionReason { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int DateCount { get; set; }
        public bool IsDependentToParent { get; set; }
        public string? InstitutionName { get; set; }
        public string? Adress { get; set; }
        public string? PhoneNumber { get; set; }
        public string? AuthorizedPersonTitle { get; set; }
        public string? AuthorizedPersonEmail { get; set; }
        public byte[]? FormImage { get; set; }

    }
}
