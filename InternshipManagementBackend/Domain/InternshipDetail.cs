using Common;
using System.Reflection.Metadata.Ecma335;

namespace Domain
{
    public class InternshipDetail
    {
        private InternshipDetail()
        {

        }
        public InternshipDetail(Guid internshipId, string department, string dailySubject, int pageNumber, string explanation)
        {
            Id = new Guid();
            InternshipId = internshipId;
            Department = department;
            DailySubject = dailySubject;
            PageNumber = pageNumber;
            Explanation = explanation;
            Date = DateTime.Now;
            InternshipStatusIdByPersonel = 0;
            InternshipDetailStatusIdBySchool = 0;
        }
        public Guid Id { get; private set; }
        public Guid InternshipId { get; private set; }
        public Internship Internship { get; private set; }
        public string Department { get; private set; }
        public string DailySubject { get; private set; }
        public int PageNumber { get; private set; }
        public string Explanation { get; private set; }
        public DateTime Date { get; private set; }
        public int InternshipDetailStatusIdBySchool { get; private set; }

        public InternshipDetailStatusBySchool InternshipDetailStatusBySchool { get; private set; }
        public int InternshipStatusIdByPersonel { get; private set; }
        public InternshipStatusByPersonel InternshipDetailStatusByPersonel { get; private set; }

        public void UpdateStatusBySchool(int status)
        {
            InternshipDetailStatusIdBySchool = status;
        }
        public void UpdateStatusByPersonel(int status)
        {
            InternshipStatusIdByPersonel = status;
        }
        public void UpdateFormDetail(string department, string dailySubject, int pageNumber, string explanation)
        {
            Department = department;
            DailySubject = dailySubject;
            DailySubject = dailySubject;
            Explanation = explanation;
        }
    }

}
