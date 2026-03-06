using Microsoft.Identity.Client;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.ResponseDto
{
    public class GetAdvisorResponseDto
    {
        public Guid Id { get; set; }
        public double AdvisorSchoolId { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Department { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public bool IsActive { get; set; }
        public int TotalInternships {  get; set; }
        public int TotalInternshipForms {  get; set; }
    }
}
