using Common;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain
{
    public class InternshipForm
    {
        private InternshipForm()
        {

        }
        public Guid Id { get; private set; }
        public Guid StudentId { get; private set; }
        public double StudentIdentityNumber { get; private set; }
        public string StudentName { get; private set; }
        public string StudentSurname { get; private set; }
        public string StudentPhoneNumber { get; private set; }
        public string Faculty { get; private set; }
        public string Department { get; private set; }
        public string ClassYear { get; private set; }
        public string CourseCode { get; private set; }
        public int InternshipTypeId
        {
            get { return (int)this.InternshipType; }
            set { InternshipType = (InternshipType)value; }
        }
        public InternshipType InternshipType { get; private set; }
        public int InternshipFormStatusId
        {
            get { return (int)this.InternshipStatusType; }
            set { InternshipStatusType = (ApprovalStatus)value; }
        }
        public ApprovalStatus InternshipStatusType { get; private set; }
        public string? RejectionReason { get; private set; }
        public DateTime StartDate { get; private set; }
        public DateTime? EndDate { get; private set; }
        public int DateCount { get; private set; }
        public bool IsDependentToParent { get; private set; }
        public string? InstitutionName { get; private set; }
        public string? Adress { get; private set; }
        public string? PhoneNumber { get; private set; }
        public string? AuthorizedPersonTitle { get; private set; }
        public string? AuthorizedPersonEmail { get; private set; }
        public byte[]? FormImage { get; private set; }
        public InternshipForm(Guid studentId, double studentIdentityNumber, string studentName, string studentSurname, string studentPhoneNumber, string faculty, string department, string classYear, string studyType, int internshipTypeId, int internshipFormStatusId, DateTime startDate, DateTime endDate, int dateCount, bool isDependentToParent, string address, string instutitionName, string phoneNumber, string? authorizedPersonTitle, string authorizedPersonEmail,string rejectReason)
        {
            Id = Guid.NewGuid();
            StudentId = studentId;
            StudentIdentityNumber = studentIdentityNumber;
            StudentName = studentName;
            StudentSurname = studentSurname;
            StudentPhoneNumber = studentPhoneNumber;
            InstitutionName = instutitionName;
            Faculty = faculty;
            Department = department;
            ClassYear = classYear;
            CourseCode = studyType;
            InternshipTypeId = internshipTypeId;
            InternshipFormStatusId = internshipFormStatusId;
            StartDate = startDate;
            EndDate = endDate;
            DateCount = dateCount;
            PhoneNumber = phoneNumber;
            Adress = address;
            IsDependentToParent = isDependentToParent;
            AuthorizedPersonTitle = authorizedPersonTitle;
            AuthorizedPersonEmail = authorizedPersonEmail;
            RejectionReason = rejectReason;
        }
        public void UpdateForCompany(string institutionName, string address, string phoneNumber, string authorizedPersonTitle)
        {
            InstitutionName = institutionName;
            Adress = address;
            PhoneNumber = phoneNumber;
            AuthorizedPersonTitle = authorizedPersonTitle;
        }
        public void UpdateForm(Guid studentId, double studentIdentityNumber, string studentName, string studentSurname, string studentPhoneNumber, string faculty, string department, string classYear, string courseCode, int internshipTypeId, int internshipFormStatusId, DateTime startDate, DateTime endDate, int dateCount, bool isDependentToParent)
        {
            StudentId = studentId;
            StudentIdentityNumber = studentIdentityNumber;
            StudentName = studentName;
            StudentSurname = studentSurname;
            StudentPhoneNumber = studentPhoneNumber;
            Faculty = faculty;
            Department = department;
            ClassYear = classYear;
            CourseCode = courseCode;
            InternshipTypeId = internshipTypeId;
            InternshipFormStatusId = internshipFormStatusId;
            StartDate = startDate;
            EndDate = endDate;
            DateCount = dateCount;
            IsDependentToParent = isDependentToParent;

        }
        public void ChangeStatus(int status)
        {
            InternshipFormStatusId = status;
        }
        public void RejectWithReason(int status, string rejectReason)
        {
            InternshipFormStatusId = status;
            RejectionReason = rejectReason;
        }
        public void UploadImage(byte[] formImage)
        {
            FormImage = formImage;
        }
    }
}
