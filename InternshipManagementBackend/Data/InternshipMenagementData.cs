using Data.DbContextLib;
using Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.SqlServer.Server;
using System.Runtime.InteropServices;

namespace Data
{
    public class InternshipMenagementData : IInternshipMenagementData
    {
        private SqlDbContext _dbContext;
        public InternshipMenagementData(SqlDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task CreateForm4(Form4 form4)
        {
            await _dbContext.Form4s.AddAsync(form4);
        }
        public async Task<Form4> GetForm4ById(Guid id)
        {
            return await _dbContext.Form4s.FirstOrDefaultAsync(x => x.Id == id);
        }
        public async Task<Form4> GetForm4ByInternshipId(Guid id)
        {
            return await _dbContext.Form4s.FirstOrDefaultAsync(x => x.InternshipId == id);
        }
        public async Task CreateForm1(Form1 form1)
        {
            await _dbContext.Form1s.AddAsync(form1);
        }
        public async Task<Form1> GetForm1ById(Guid id)
        {
            return await _dbContext.Form1s.FirstOrDefaultAsync(x => x.Id == id);
        }
        public async Task<Internship> GetInternshipByInstutitionIdId(Guid id)
        {
            return await _dbContext.Internships.FirstOrDefaultAsync(x => x.InstutitionAdvisorId == id);
        }
        public async Task<Form1> GetForm1ByInstutitionId(Guid id)
        {
            return await _dbContext.Form1s.FirstOrDefaultAsync(x => x.InternshipId == id);
        }
        public async Task CreateForm2(Form2 form2)
        {
            await _dbContext.Form2s.AddAsync(form2);
        }
        public async Task<Form2> GetForm2ById(Guid id)
        {
            return await _dbContext.Form2s.FirstOrDefaultAsync(x => x.Id == id);
        }
        public async Task<Form2> GetForm2ByInternshipId(Guid id)
        {
            return await _dbContext.Form2s.FirstOrDefaultAsync(x => x.InternshipId == id);
        }
        public async Task CreateForm3(Form3 form3)
        {
            await _dbContext.Form3s.AddAsync(form3);
        }
        public async Task<Form3> GetForm3ById(Guid id)
        {
            return await _dbContext.Form3s.FirstOrDefaultAsync(x => x.Id == id);
        }
        public async Task<Form3> GetForm3ByInternshipId(Guid id)
        {
            return await _dbContext.Form3s.FirstOrDefaultAsync(x => x.InternshipId == id);
        }
        public async Task<Admin> getAdminById(Guid id)
        {
            return await _dbContext.Admins.FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<List<Admin>> getAdmins()
        {
            return await _dbContext.Admins.ToListAsync();
        }

        public async Task<Advisor> getAdvisorById(Guid id)
        {
            return await _dbContext.Advisors.FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<Advisor> getAdvisorBySchoolId(double id)
        {
            return await _dbContext.Advisors.FirstOrDefaultAsync(x => x.AdvisorSchoolId == id);
        }
        public async Task<List<Announcement>> getAnnouncementByAdvisorId(Guid id)
        {
            return await _dbContext.Announcements.Where(x => x.AdvisorId == id).ToListAsync();
        }
        public async Task<List<Advisor>> getAdvisors()
        {
            return await _dbContext.Advisors.ToListAsync();
        }

        public async Task<Internship> getInternshipById(Guid id)
        {
            return await _dbContext.Internships.FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<Internship> getInternshipByInternshipFormId(Guid id)
        {
            return await _dbContext.Internships.FirstOrDefaultAsync(x => x.InternshipFormId == id);
        }
        public async Task<List<Internship>> getInternshipByStudentId(Guid studentId)
        {
            return await _dbContext.Internships.Where(x => x.StudentId == studentId).ToListAsync();
        }

        public async Task<Internship> getInternshipByInstutitionId(Guid instutitionId)
        {
            return await _dbContext.Internships.FirstOrDefaultAsync(x => x.InstutitionAdvisorId == instutitionId);
        }

        public async Task<List<InternshipDetail>> getInternhipDetailByInternshipId(Guid internshipId)
        {
            return await _dbContext.InternshipDetails.Where(x => x.InternshipId == internshipId).ToListAsync();
        }


        public async Task<Internship> getInternshipByIdAsNoTracking(Guid id)
        {
            return await _dbContext.Internships.AsNoTracking().FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<InternshipDetail> getInternshipDetailById(Guid id)
        {
            return await _dbContext.InternshipDetails.FirstOrDefaultAsync(x => x.Id == id);
        }
        public async Task<List<InternshipDetail>> GetInternshipDetailByInternshipId(Guid id)
        {
            return await _dbContext.InternshipDetails.Where(x => x.InternshipId == id).ToListAsync();
        }

        public async Task<List<InternshipDetail>> getInternshipDetails()
        {
            return await _dbContext.InternshipDetails.ToListAsync();
        }

        public async Task<List<Internship>> getInternships()
        {
            return await _dbContext.Internships.ToListAsync();
        }

        public async Task<List<Internship>> getInternshipsByStudentId(Guid id)
        {
            return await _dbContext.Internships.Where(x => x.StudentId == id).ToListAsync();
        }

        public async Task<Personel> getPersonelById(Guid id)
        {
            return await _dbContext.Personels.FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<List<Personel>> getPersonels()
        {
            return await _dbContext.Personels.ToListAsync();
        }

        public async Task<Student> getStudentById(Guid id)
        {
            return await _dbContext.Students.Include(x => x.Advisor).FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<List<Student>> getStudents()
        {
            return await _dbContext.Students.Include(x => x.Advisor).ToListAsync();
        }

        public int getStudentForCount()
        {
            return _dbContext.Students.Count();
        }
        public async Task<Guid?> CheckSchoolIdAndPasswordForStudent(double studentId, string password)
        {
            var retval = await _dbContext.Students.FirstOrDefaultAsync(x => x.StudentSchoolId == studentId && x.Password == password);
            return retval != null ? retval.Id : null;
        }

        public async Task<Guid?> CheckEmailAndPasswordForAdmin(string email, string password)
        {
            var retval = await _dbContext.Admins.FirstOrDefaultAsync(x => x.Email == email && x.Password == password);
            return retval != null ? retval.Id : null;
        }

        public async Task<Guid?> CheckEmailAndPasswordForAdvisor(string email, string password)
        {
            Advisor? retval = await _dbContext.Advisors.FirstOrDefaultAsync(x => x.Email == email && x.Password == password);
            return retval != null ? retval.Id : null;
        }
        public async Task<Guid?> CheckSchoolIdAndPasswordForPersonel(string email, string password)
        {
            var retval = await _dbContext.Personels.FirstOrDefaultAsync(x => x.Email == email && x.Password == password);
            return retval != null ? retval.Id : null;
        }
        public async Task<Guid?> CheckSchoolIdAndPasswordForInstutitionAdvisor(string email, string password)
        {
            var retval = await _dbContext.InstutitionAdvisors.FirstOrDefaultAsync(x => x.Email == email && x.Password == password);
            return retval != null ? retval.Id : null;
        }
        public async Task PersistAsync()
        {
            await _dbContext.SaveChangesAsync();
        }

        public async Task CreateInternship(Internship internship)
        {
            await _dbContext.Internships.AddAsync(internship);
        }

        public async Task CreateInternshipDetail(InternshipDetail internshipDetail)
        {
            await _dbContext.InternshipDetails.AddAsync(internshipDetail);
        }
        public async Task CreateAdmin(Admin admin)
        {
            await _dbContext.Admins.AddAsync(admin);
        }
        public void UpdateInternship(Internship internship)
        {
            _dbContext.Internships.Update(internship);
        }
        public void UpdateInternshipDetail(InternshipDetail internshipDetail)
        {
            _dbContext.InternshipDetails.Update(internshipDetail);
        }

        public async Task CreateAdvisor(Advisor advisor)
        {
            await _dbContext.Advisors.AddAsync(advisor);
        }

        public async Task CreateStudent(Student student)
        {
            await _dbContext.Students.AddAsync(student);
        }
        public async Task CreatePersonel(Personel personel)
        {
            await _dbContext.Personels.AddAsync(personel);
        }

        public async Task<InstutitionAdvisor> GetInstutitionAdvisorById(Guid id)
        {
            return await _dbContext.InstutitionAdvisors.FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<List<InstutitionAdvisor>> GetInstutitionAdvisors()
        {
            return await _dbContext.InstutitionAdvisors.ToListAsync();
        }

        public async Task CreateInstutitionAdvisor(InstutitionAdvisor instutitionAdvisor)
        {
            await _dbContext.AddAsync(instutitionAdvisor);
        }

        public async Task<InternshipForm> GetInternshipFormById(Guid id)
        {
            return await _dbContext.InternshipForms.FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<List<InternshipForm>> GetInternhipFormsByStudentIdList(List<Guid> idList)
        {
            return await _dbContext.InternshipForms.Where(x => idList.Contains(x.StudentId)).ToListAsync();
        }

        public async Task<InternshipForm> GetInternshipFormByCourseCode(Guid id, string courseCode)
        {
            return await _dbContext.InternshipForms.FirstOrDefaultAsync(x => x.CourseCode == courseCode && x.StudentId == id);
        }
        public async Task<InternshipForm> GetInternshipFormByStudentId(Guid studentId)
        {
            return await _dbContext.InternshipForms.FirstOrDefaultAsync(x => x.StudentId == studentId);
        }
        public async Task<List<Internship>> GetInternshipByStudentId(Guid studentId)
        {
            return await _dbContext.Internships.Where(x => x.StudentId == studentId).ToListAsync();
        }

        public async Task<List<InternshipForm>> GetInternshipForms()
        {
            return await _dbContext.InternshipForms.ToListAsync();
        }

        public async Task CreateInternshipForm(InternshipForm internshipForm)
        {
            await _dbContext.AddAsync(internshipForm);
        }
        public async Task<List<Student>> GetStudentListByAdvisorId(Guid id,
            int skip, int take)
        {
            return await _dbContext.Students.Where(x => x.AdvisorId == id).OrderByDescending(x => x.StudentSchoolId).ToListAsync();
        }
        public async Task<List<Student>> GetStudentListByAdvisorId(Guid id)
        {
            return await _dbContext.Students.Where(x => x.AdvisorId == id).ToListAsync();
        }

        public async Task<List<Internship>> GetInternshipsByStudentIdList(List<Guid> studentIdList)
        {
            return await _dbContext.Internships.Where(x => studentIdList.Contains(x.StudentId)).ToListAsync();
        }

        public async Task<List<InternshipForm>> GetInternshipFormsByStudentIdList(List<Guid> studentIdList)
        {
            return await _dbContext.InternshipForms.Where(x => studentIdList.Contains(x.StudentId)).ToListAsync();
        }
        public async Task CreateAnnouncement(Announcement announcement)
        {
            await _dbContext.Announcements.AddAsync(announcement);
        }
        public async Task<List<Announcement>> GetAnnouncementListByStudentId(Guid id)
        {
            return await _dbContext.Announcements.Include(x => x.Advisor).ThenInclude(x => x.StudentList.Where(x => x.Id == id)).ToListAsync();
        }

    }
}
