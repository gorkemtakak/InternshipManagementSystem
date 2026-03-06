using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.ResponseDto
{
    public class GetForm3ResponseDto
    {
        public Guid Id { get; set; }
        public Guid StudentId { get; set; }
        public Guid InternshipId { get; set; }
        public double SchoolId { get; set; }
        public int Grade { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public int Q1Id { get; set; }
        public int Q2Id { get; set; }
        public int Q3Id { get; set; }
        public string FirmName { get; set; }
        public string FirmType { get; set; }
        public string Country { get; set; }
        public string DepartmentName { get; set; }
        public string FirmAddress { get; set; }
        public string Number { get; set; }
        public int TotalNumberOfEmployee { get; set; }
        public string Email { get; set; }
        public string Name { get; set; }
        public string Surname { get; set; }
        public string Phone { get; set; }
        public string Position { get; set; }
    }
}
