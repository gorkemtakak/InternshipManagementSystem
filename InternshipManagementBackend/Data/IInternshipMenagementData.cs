using Domain;

namespace Data
{
    public interface IInternshipMenagementData
    {
        public Task<Student> getStudentById(Guid id);
        public Task<Advisor> getAdvisorById(Guid id);
        public Task<Personel> getPersonelById(Guid id);
        public Task<Admin> getAdminById(Guid id);
        public Task<Internship> getInternshipById(Guid id);
        public Task<InternshipDetail> getInternshipDetailById(Guid id);
        public Task<List<Student>> getStudents();
        public Task<List<Advisor>> getAdvisors();
        public Task<List<Personel>> getPersonels();
        public Task<List<Admin>> getAdmins();
        public Task<List<Internship>> getInternships();
        public Task<List<InternshipDetail>> getInternshipDetails();
        Task<Guid?> CheckSchoolIdAndPasswordForStudent(double studentId, string password);
        Task<Guid?> CheckEmailAndPasswordForAdvisor(string email, string password);
        Task CreateInternship(Internship internship);
        Task CreateInternshipDetail(InternshipDetail internshipDetail);
        Task PersistAsync();
        void UpdateInternship(Internship internship);
        void UpdateInternshipDetail(InternshipDetail internshipDetail);
        Task<Internship> getInternshipByIdAsNoTracking(Guid id);
        Task CreateAdvisor(Advisor advisor);
        Task CreateStudent(Student student);
        Task<InstutitionAdvisor> GetInstutitionAdvisorById(Guid id);
        Task<List<InstutitionAdvisor>> GetInstutitionAdvisors();
        Task CreateInstutitionAdvisor(InstutitionAdvisor instutitionAdvisor);
        Task<InternshipForm> GetInternshipFormById(Guid id);
        Task<List<InternshipForm>> GetInternshipForms();
        Task CreateInternshipForm(InternshipForm internshipForm);
        Task<List<Student>> GetStudentListByAdvisorId(Guid id, int skip, int take);
        Task<List<Student>> GetStudentListByAdvisorId(Guid id);
        Task<InternshipForm> GetInternshipFormByStudentId(Guid studentId);
        Task CreatePersonel(Personel personel);
        Task CreateAnnouncement(Announcement announcement);
        Task<List<Announcement>> GetAnnouncementListByStudentId(Guid id);
        Task CreateForm4(Form4 form4);
        Task<Form4> GetForm4ById(Guid id);
        Task<Form4> GetForm4ByInternshipId(Guid id);
        Task CreateForm1(Form1 form1);
        Task<Form1> GetForm1ById(Guid id);
        Task CreateForm2(Form2 form2);
        Task<Form2> GetForm2ById(Guid id);
        Task<Form2> GetForm2ByInternshipId(Guid id);
        Task CreateForm3(Form3 form3);
        Task<Form3> GetForm3ById(Guid id);
        Task<Form3> GetForm3ByInternshipId(Guid id);
        Task<Guid?> CheckEmailAndPasswordForAdmin(string email, string password);
        Task<Guid?> CheckSchoolIdAndPasswordForPersonel(string email, string password);
        Task<Guid?> CheckSchoolIdAndPasswordForInstutitionAdvisor(string email, string password);
        Task CreateAdmin(Admin admin);
        Task<List<InternshipDetail>> GetInternshipDetailByInternshipId(Guid id);
        Task<List<Internship>> GetInternshipByStudentId(Guid studentId);
        Task<List<Announcement>> getAnnouncementByAdvisorId(Guid id);
        Task<Advisor> getAdvisorBySchoolId(double id);
        Task<List<Internship>> getInternshipByStudentId(Guid studentId);
        Task<List<Internship>> getInternshipsByStudentId(Guid id);
        Task<List<InternshipDetail>> getInternhipDetailByInternshipId(Guid internshipId);
        Task<InternshipForm> GetInternshipFormByCourseCode(Guid id,string courseCode);
        Task<List<Internship>> GetInternshipsByStudentIdList(List<Guid> studentIdList);
        Task<List<InternshipForm>> GetInternshipFormsByStudentIdList(List<Guid> studentIdList);
        Task<List<InternshipForm>> GetInternhipFormsByStudentIdList(List<Guid> idList);
        int getStudentForCount();
        Task<Internship> getInternshipByInstutitionId(Guid instutitionId);
        Task<Internship> getInternshipByInternshipFormId(Guid id);
    }
}
