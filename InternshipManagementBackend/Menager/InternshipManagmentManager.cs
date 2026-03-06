using AutoMapper;
using Common;
using Data;
using Domain;
using Menager.RequestDto;
using Menager.ResponseDto;
using System.Net;
using System.Net.Http.Headers;
using System.Net.Mail;
using System.Text;

namespace Menager
{
    public class InternshipManagmentManager : IInternshipMenagementMenager
    {
        private readonly IInternshipMenagementData _data;
        private readonly IMapper _mapper;
        public InternshipManagmentManager(IInternshipMenagementData data, IMapper mapper)
        {
            _data = data;
            _mapper = mapper;
        }

        public async Task<(object, bool)> LoginForAdmin(string email, string password)
        {
            var adminId = await _data.CheckEmailAndPasswordForAdmin(email, password);

            if (adminId is null)
            {
                return ("Invalid email or password. Try again", false);

            }

            else return (adminId, true);

        }

        public async Task<(object, bool)> LoginForAdvisor(string email, string password)
        {
            var advisorId = await _data.CheckEmailAndPasswordForAdvisor(email, password);

            if (advisorId is null)
            {
                return ("Invalid email or password. Try again", false);
            }

            else return (advisorId, true);
        }

        public async Task<(object, bool)> LoginForStudent(double schoolId, string password)
        {
            var studentId = await _data.CheckSchoolIdAndPasswordForStudent(schoolId, password);

            if (studentId is null)
            {
                return ("Invalid email or password. Try again", false);
            }

            else return (studentId, true);

        }
        public async Task<(object, bool)> LoginForPersonel(string email, string password)
        {
            var personelId = await _data.CheckSchoolIdAndPasswordForPersonel(email, password);

            if (personelId is null)
            {
                return ("Invalid email or password. Try again", false);
            }

            else return (personelId, true);

        }
        public async Task<(object, bool)> LoginForInstutionAdvisor(string emaild, string password)
        {
            var instutitionAdvisorId = await _data.CheckSchoolIdAndPasswordForInstutitionAdvisor(emaild, password);

            if (instutitionAdvisorId is null)
            {
                return ("Invalid email or password. Try again", false);
            }

            else return (instutitionAdvisorId, true);

        }

        public async Task<GetInstutitionAdvisorByIdResponseDto> GetInstutitionAdvisorById(Guid id)
        {
            InstutitionAdvisor instutitionAdvisor = await _data.GetInstutitionAdvisorById(id);
            var retval = _mapper.Map<GetInstutitionAdvisorByIdResponseDto>(instutitionAdvisor);
            return retval;

        }
        public async Task CreateInternship(CreateInternshipRequestDto requestDto)
        {
            var student = await _data.getStudentById(requestDto.Id);

            if (student is null)
            {
                throw new Exception("You are not allowed to create form.");
            }

            var internship = new Internship(student.Id, requestDto.InstutionId, requestDto.InternshipFormId, student.Name, student.Surname, requestDto.ServiceArea, requestDto.TotalNumberOfEmployee, requestDto.CourseId, requestDto.StartDate, requestDto.EndDate, requestDto.CompanyName, 0);

            await _data.CreateInternship(internship);

            await _data.PersistAsync();

        }
        public async Task CreateInternshipDetail(CreateInternshipDetailRequestDto requestDto)
        {
            var student = await _data.getStudentById(requestDto.Id);

            if (student is null)
            {
                throw new Exception("You are not allowed to create form.");
            }
            Internship internship = await _data.getInternshipById(requestDto.InternshipId);

            if (internship is null)
            {
                throw new Exception("Related internship could not be found");
            }

            var internshipDetail = new InternshipDetail(internship.Id, requestDto.Department, requestDto.DailySubject, requestDto.PageNumber, requestDto.Explanation);
            await _data.CreateInternshipDetail(internshipDetail);
            internship.AddInternshipDetail(internshipDetail);


            await _data.PersistAsync();
        }
        public async Task UpdateInternship(UpdateInternshipRequestDto requestDto)
        {
            var internship = await _data.getInternshipById(requestDto.Id);

            if (internship is null)
            {
                throw new Exception("Related internship could not be found");
            }

            internship.UpdateInternship(requestDto.StudentName, requestDto.StudentSurname, requestDto.Department, requestDto.CompanyName, requestDto.CourseId, requestDto.StartDate, requestDto.EndDate);

            await _data.PersistAsync();

        }

        public async Task<List<GetInternshipResponseDto>> GetInternshipsByStudentId(Guid studentId)
        {
            var response = new List<GetInternshipResponseDto>();
            List<Internship> internships = await _data.getInternshipByStudentId(studentId);
            foreach (var internship in internships)
            {
                var internshipDetails = await _data.getInternhipDetailByInternshipId(internship.Id);
                var retval = _mapper.Map<GetInternshipResponseDto>(internship);
                retval.InternsipDetailList = _mapper.Map<List<GetFormDetailResponseDto>>(internshipDetails);
                retval.InternshipDetailLength = internshipDetails.Count;
                response.Add(retval);
            }
            return response;
        }

        public async Task<GetInternshipResponseDto> GetInternshipByInstutionId(Guid instutionId)
        {
            var internship = await _data.getInternshipByInstutitionId(instutionId);
            var student = await _data.getStudentById(internship.StudentId);
            var internshipDetails = await _data.getInternhipDetailByInternshipId(internship.Id);
            var retval = _mapper.Map<GetInternshipResponseDto>(internship);
            retval.StudentEmail = student.Email;
            retval.Department = student.Department;
            retval.InternsipDetailList = _mapper.Map<List<GetFormDetailResponseDto>>(internshipDetails);
            return retval;
        }


        public async Task UpdateInternshipDetail(UpdateInternshipDetailRequestDto requestDto)
        {
            var internshipDetail = await _data.getInternshipDetailById(requestDto.Id);

            if (internshipDetail is null)
            {
                throw new Exception("Related internship detail could not be found");
            }

            internshipDetail.UpdateFormDetail(requestDto.department, requestDto.dailySubject, requestDto.pageNumber, requestDto.explanation);

            await _data.PersistAsync();

        }

        public async Task UpdateInternshipDetailStatus(UpdateInternshipDetailStatusRequestDto requestDto)
        {
            var internshipDetail = await _data.getInternshipDetailById(requestDto.Id);

            if (internshipDetail is null)
            {
                throw new Exception("Related internship detail could not be found");
            }

            internshipDetail.UpdateStatusBySchool(requestDto.StatusId);

            await _data.PersistAsync();

        }

        public async Task UpdateInternshipDetailStatusByPersonel(UpdateInternshipDetailStatusRequestDto requestDto)
        {
            var internshipDetail = await _data.getInternshipDetailById(requestDto.Id);

            if (internshipDetail is null)
            {
                throw new Exception("Related internship detail could not be found");
            }

            internshipDetail.UpdateStatusByPersonel(requestDto.StatusId);

            await _data.PersistAsync();

        }

        public async Task<GetFormResponseDto> GetInternshipById(Guid id)
        {
            var internship = await _data.getInternshipById(id);
            var internshipDetails = await _data.GetInternshipDetailByInternshipId(id);
            var internshipResponse = _mapper.Map<GetFormResponseDto>(internship);
            var detailResponse = _mapper.Map<List<GetFormDetailResponseDto>>(internshipDetails);
            internshipResponse.DetailList = detailResponse;
            return internshipResponse;
        }
        public async Task<GetFormDetailResponseDto> GetInternshipDetailById(Guid id)
        {
            var internshipDetail = await _data.getInternshipDetailById(id);
            return _mapper.Map<GetFormDetailResponseDto>(internshipDetail);
        }

        public async Task CreateAdvisor(CreateAdvisorRequestDto requestDto)
        {
            var admin = await _data.getAdminById(requestDto.Id);

            if (admin is null)
            {
                throw new Exception("You are not allowed to create form.");

            }

            var advisor = new Advisor(requestDto.Name, requestDto.Surname, requestDto.Email, requestDto.Password, requestDto.Department, requestDto.AdvisorSchoolId);

            await _data.CreateAdvisor(advisor);
            await _data.PersistAsync();

        }

        public async Task CreateStudent(CreateStudentRequestDto requestDto)
        {
            var admin = await _data.getAdminById(requestDto.Id);

            if (admin is null)
            {
                throw new Exception("You are not allowed to create form.");

            }
            var advisor = await _data.getAdvisorBySchoolId(requestDto.AdvisorId);

            if (advisor is null)
            {
                throw new Exception("Related advisor could not be found.");

            }

            var student = new Student(advisor.Id, requestDto.Name, requestDto.Surname, requestDto.Email, requestDto.Password, requestDto.StudentSchoolId, requestDto.Department);
            advisor.AddStudent(student);
            await _data.CreateStudent(student);
            await _data.PersistAsync();
        }

        public async Task UpdateAdvisor(UpdateAdvisorRequestDto requestDto)
        {
            var admin = await _data.getAdminById(requestDto.Id);
            var advisor = await _data.getAdvisorById(requestDto.AdvisorSystemId);

            if (admin is null || advisor is null)
            {
                throw new Exception("Related advisor could not be found");

            }

            advisor.UpdateAdvisor(requestDto.Name, requestDto.Surname, requestDto.Email, requestDto.Password, requestDto.Department);

            await _data.PersistAsync();
        }

        public async Task UpdateStudent(UpdateStudentRequestDto requestDto)
        {
            var admin = await _data.getAdminById(requestDto.Id);
            if (admin is null)
            {
                throw new Exception("You are not allowed to create form.");

            }
            var advisor = await _data.getStudentById(requestDto.StudentId);

            if (advisor is null)
            {
                throw new Exception("Related advisor could not be found");
            }

            advisor.UpdateStudent(advisor.AdvisorId, requestDto.Name, requestDto.Surname, requestDto.Email, requestDto.Password, requestDto.IsActive, requestDto.Department);

            await _data.PersistAsync();
        }
        public async Task UpdatePersonel(UpdatePersonelRequestDto requestDto)
        {
            var personel = await _data.getPersonelById(requestDto.Id);
            if (personel is null)
            {
                throw new Exception("Related user could not be found");
            }
            personel.UpdatePersonel(requestDto.Name, requestDto.Surname, requestDto.Email, requestDto.Title, requestDto.Department, requestDto.Password);
            await _data.PersistAsync();
        }
        public async Task CreatePersonel(CreatePersonelRequestDto requestDto)
        {
            Personel personel = new Personel(requestDto.Name, requestDto.Surname, requestDto.Email, requestDto.Title, requestDto.Department, requestDto.Password, requestDto.PersonelSchoolId);
            await _data.CreatePersonel(personel);
            await _data.PersistAsync();

        }

        public async Task<GetPersonelByIdResponseDto> GetPersonelById(Guid id)
        {
            var personel = await _data.getPersonelById(id);
            return _mapper.Map<GetPersonelByIdResponseDto>(personel);
        }

        public async Task CreateInstutitionAdvisor(CreateInstutitionAdvisorRequestDto requestDto)
        {
            var instutitionAdvisor = new InstutitionAdvisor(requestDto.InstutitionName, requestDto.Email, requestDto.Password);
            await _data.CreateInstutitionAdvisor(instutitionAdvisor);
            //mail sender ile adama haber verme maili gönder
            string fromMail = "sendermailsender56@gmail.com";
            string password = "atlg irgi efqa ekgd";
            MailMessage message = new MailMessage();
            message.From = new MailAddress(fromMail);
            message.Subject = "Login informations for login to internship system";
            message.To.Add(new MailAddress(requestDto.Email));
            message.Body = "You can login with email:" + requestDto.Email + " and password:" + requestDto.Password;
            var smtpClient = new SmtpClient("smtp.gmail.com")
            {
                Port = 587,
                Credentials = new NetworkCredential(fromMail, password),
                EnableSsl = true
            };
            smtpClient.Send(message);

            await _data.PersistAsync();
        }

        public async Task UpdateInstutitionAdvisor(UpdateInsutitionAdvisorRequestDto requestDto)
        {
            var instutitonAdvisor = await _data.GetInstutitionAdvisorById(requestDto.Id);
            instutitonAdvisor.UpdateInstutitionAdvisor(requestDto.InstutitionName, requestDto.Email, requestDto.Password);
            //mail sender ile adama haber verme maili gönder
            string fromMail = "sendermailsender56@gmail.com";
            string password = "pftg kuyr egkb qzbu";
            MailMessage message = new MailMessage();
            message.From = new MailAddress(fromMail);
            message.Subject = "Login informations for login to internship system";
            message.To.Add(new MailAddress(requestDto.Email));
            message.Body = "You can login with email:" + requestDto.Email + "and password:" + requestDto.Password;
            var smtpClient = new SmtpClient("smtp.gmail.com")
            {
                Port = 587,
                Credentials = new NetworkCredential(fromMail, password),
                EnableSsl = true
            };
            smtpClient.Send(message);

            await _data.PersistAsync();

        }

        public async Task CreateInternshipForm(CreateInternshipFormRequestDto requestDto)
        {
            if (requestDto.StatusId == 0)
            {
                var student = await _data.getStudentById(requestDto.StudentId);
                if (student == null)
                {
                    throw new Exception("Related student could not be found.");
                }

                var internshipForm = new InternshipForm(requestDto.StudentId, requestDto.StudentIdentityNumber, requestDto.StudentName, requestDto.StudentSurname, requestDto.StudentPhoneNumber, requestDto.Faculty, requestDto.Department, requestDto.ClassYear, requestDto.CourseCode, requestDto.InternshipTypeId, requestDto.StatusId, requestDto.StartDate, requestDto.EndDate, requestDto.DateCount, requestDto.IsDependentToParent, requestDto.Address, requestDto.InstutitionName, requestDto.PhoneNumber, requestDto.AuthorizedPersonTitle, requestDto.AuthorizedPersonEmail, requestDto.RejectReason);

                await _data.CreateInternshipForm(internshipForm);
            }

            if (requestDto.StatusId == 2)
            {
                var instutitionAdvisor = new InstutitionAdvisor(requestDto.Name + ' ' + requestDto.Surname, requestDto.Email, requestDto.Password);

                await _data.CreateInstutitionAdvisor(instutitionAdvisor);
                //mail sender ile adama haber verme maili gönder
                string fromMail = "sendermailsender56@gmail.com";
                string password = "atlg irgi efqa ekgd";
                MailMessage message = new MailMessage();
                message.From = new MailAddress(fromMail);
                message.Subject = "Login informations for login to internship system";
                message.To.Add(new MailAddress(requestDto.Email));
                message.Body = "You can login with email:" + requestDto.Email + " and password:" + requestDto.Password;
                var smtpClient = new SmtpClient("smtp.gmail.com")
                {
                    Port = 587,
                    Credentials = new NetworkCredential(fromMail, password),
                    EnableSsl = true
                };
                smtpClient.Send(message);

                if (requestDto.Id is not null)
                {
                    var internship = await _data.getInternshipByInternshipFormId(requestDto.Id ?? Guid.NewGuid());

                    internship.UpdateStatus(requestDto.StatusId);
                }

            }
            else if(requestDto.StatusId==3)
            {
                if (requestDto.Id is not null)
                {
                    Internship internship = await _data.getInternshipByInternshipFormId(requestDto.Id ?? Guid.NewGuid());

                    internship.UpdateStatus(requestDto.StatusId);
                }

            }

            await _data.PersistAsync();

        }

        public async Task UpdateInternshipForm(UpdateInternshipFormRequestDto requestDto)
        {
            var internshipForm = await _data.GetInternshipFormById(requestDto.Id);
            internshipForm.UpdateForm(requestDto.StudentId, requestDto.StudentIdentityNumber, requestDto.StudentName, requestDto.StudentSurname, requestDto.StudentPhoneNumber, requestDto.Faculty, requestDto.Department, requestDto.ClassYear, requestDto.CourseCode, requestDto.InternshipTypeId, requestDto.InternshipStatusId, requestDto.StartDate, requestDto.EndDate, requestDto.DateCount, requestDto.IsDependentToParent);
            await _data.PersistAsync();

        }
        public async Task UploadImageToForm(UploadImageToFormRequestDto requestDto)
        {
            var form = await _data.GetInternshipFormByCourseCode(requestDto.Id, requestDto.CourseCode);
            if (form == null)
            {
                throw new ArgumentNullException("Form could not be found");
            }
            form.UploadImage(requestDto.Image);
            await _data.PersistAsync();
        }

        public async Task UpdateInternshipFormStatus(UpdateInternshipFormStatusRequestDto requestDto)
        {
            var internshipForm = await _data.GetInternshipFormById(requestDto.Id);
            if (internshipForm is null)
            {
                throw new Exception("Related internship form could not be found.");

            }
            if (requestDto.StatusId != (int)InternshipStatusBySchool.Rejected)
                internshipForm.ChangeStatus(requestDto.StatusId);
            else
            {
                internshipForm.RejectWithReason((int)InternshipStatusBySchool.Rejected, requestDto.RejectReason);
            }
            await _data.PersistAsync();
        }

        public async Task UpdateInternshipFormToDetermineInstutition(UpdateInternshipFormToDetermineInstutitionRequestDto requestDto)
        {
            var internshipForm = await _data.GetInternshipFormById(requestDto.Id);
            if (internshipForm == null)
            {
                throw new Exception("Related form could not be found");
            }

            internshipForm.UpdateForCompany(requestDto.InstitutionName, requestDto.Address, requestDto.PhoneNumber, requestDto.AuthorizedPersonTitle);
            await _data.PersistAsync();
        }

        public async Task<GetAdvisorResponseDto> GetAdvisorById(Guid id)
        {
            Advisor advisor = await _data.getAdvisorById(id);
            List<Student> studentList = await _data.GetStudentListByAdvisorId(advisor.Id);
            var internships = await _data.GetInternshipsByStudentIdList(studentList.Select(x => x.Id).ToList());
            var internshipForms = await _data.GetInternshipFormsByStudentIdList(studentList.Select(x => x.Id).ToList());
            var retval = _mapper.Map<GetAdvisorResponseDto>(advisor);
            retval.TotalInternships = internships.Count;
            retval.TotalInternshipForms = internshipForms.Where(x => x.InternshipFormStatusId == 0).Count();
            return retval;

        }

        public async Task<List<GetInternshipResponseDto>> GetInternshipListByAdvisorId(Guid id)
        {
            Advisor advisor = await _data.getAdvisorById(id);
            List<Student> studentList = await _data.GetStudentListByAdvisorId(advisor.Id);
            var internships = await _data.GetInternshipsByStudentIdList(studentList.Select(x => x.Id).ToList());

            var retval = _mapper.Map<List<GetInternshipResponseDto>>(internships);
            foreach (GetInternshipResponseDto internship in retval)
            {
                var relatedStudent = studentList.FirstOrDefault(x => x.Id == internship.StudentId);
                internship.StudentSchoolId = relatedStudent.StudentSchoolId;
                List<InternshipDetail> internshipDetails = await _data.getInternhipDetailByInternshipId(internship.Id);
                internship.PersonelId = internships.FirstOrDefault(x => x.Id == internship.Id).InstutitionAdvisorId;
                internship.InternsipDetailList = _mapper.Map<List<GetFormDetailResponseDto>>(internshipDetails);
            }
            return retval;
        }

        public async Task UpdateInternshipStatus(UpdateInternshipStatusRequestDto requestDto)
        {
            var internship = await _data.getInternshipById(requestDto.Id);
            internship.UpdateStatus(requestDto.StatusId);
            await _data.PersistAsync();
        }

        public async Task UpdateInternshipStatusByInstutition(UpdateInternshipStatusRequestDto requestDto)
        {
            var internship = await _data.getInternshipById(requestDto.Id);
            internship.UpdateStatusByInstutition(requestDto.StatusId);
            await _data.PersistAsync();
        }

        public async Task<GetAdminResponseDto> GetAdminById(Guid id)
        {
            Admin admin = await _data.getAdminById(id);
            return _mapper.Map<GetAdminResponseDto>(admin);

        }

        public async Task<List<GetEveryoneForAdminResponseDto>> GetEveryoneForAdmin()
        {
            var response = new List<GetEveryoneForAdminResponseDto>();

            List<Student> students = await _data.getStudents();

            foreach (var student in students)
            {
                var studentResponse = new GetEveryoneForAdminResponseDto();
                studentResponse.Id = student.Id;
                studentResponse.SchoolId = student.StudentSchoolId;
                studentResponse.UserType = "Student";
                studentResponse.Name = student.Name;
                studentResponse.Email = student.Email;
                studentResponse.Surname = student.Surname;
                studentResponse.Department = student.Department;
                studentResponse.AdvisorId = student.Advisor.AdvisorSchoolId;
                studentResponse.Password = student.Password;
                response.Add(studentResponse);
            }
            List<GetEveryoneForAdminResponseDto> advisorList = _mapper.Map<List<GetEveryoneForAdminResponseDto>>(await _data.getAdvisors());
            List<GetEveryoneForAdminResponseDto> personelList = _mapper.Map<List<GetEveryoneForAdminResponseDto>>(await _data.getPersonels());
            response.AddRange(advisorList);
            response.AddRange(personelList);
            return response.OrderBy(x => x.Name).ToList();

        }

        public async Task<GetStudentResponseDto> GetStudentById(Guid id)
        {
            Student student = await _data.getStudentById(id);
            var internships = await _data.getInternshipByStudentId(id);
            var retval = _mapper.Map<GetStudentResponseDto>(student);
            retval.InternshipDone = internships.Where(x => x.InternshipStatusIdBySchool == 2).Count();
            return retval;
        }

        public async Task<GetAdvisorResponseDto> GetAdvisorStudentById(Guid id)
        {
            Student student = await _data.getStudentById(id);
            return _mapper.Map<GetAdvisorResponseDto>(student.Advisor);
        }

        public async Task<GetInternshipFormResponseDto> GetInternshipFormById(Guid id)
        {
            InternshipForm internshipForm = await _data.GetInternshipFormById(id);
            return _mapper.Map<GetInternshipFormResponseDto>(internshipForm);
        }

        public async Task<GetInternshipFormResponseDto> GetInternshipFormForOverviewByStudentId(Guid id)
        {
            InternshipForm internshipForm = await _data.GetInternshipFormByStudentId(id);
            return _mapper.Map<GetInternshipFormResponseDto>(internshipForm);

        }

        public async Task<List<GetInternshipFormResponseDto>> GetInternhipFormsByAdvisorId(Guid id)
        {
            List<Student> studentList = await _data.GetStudentListByAdvisorId(id);
            List<InternshipForm> internshipFormList = await _data.GetInternhipFormsByStudentIdList(studentList.Select(x => x.Id).ToList());
            return _mapper.Map<List<GetInternshipFormResponseDto>>(internshipFormList);
        }

        public async Task<List<GetInternshipFormResponseDto>> GetInternshipForms()
        {
            List<InternshipForm> internshipFormList = await _data.GetInternshipForms();
            return _mapper.Map<List<GetInternshipFormResponseDto>>(internshipFormList);

        }

        public async Task<List<GetStudentByAdvisorIdResponseDto>> GetStudentListByAdvisorId(Guid id, int skip, int take)
        {
            List<Student> studentList = await _data.GetStudentListByAdvisorId(id, skip, take);

            var studentMappedList = _mapper.Map<List<GetStudentByAdvisorIdResponseDto>>(studentList);
            foreach (var student in studentMappedList)
            {
                student.InternshipList = _mapper.Map<List<GetInternshipResponseDto>>(await _data.GetInternshipByStudentId(student.Id));
            }
            return studentMappedList;
        }
        public async Task CreateAnnouncement(CreateAnnouncementRequestDto requestDto)
        {
            Announcement announcement = new Announcement(requestDto.Title, requestDto.Status, requestDto.StartDate, requestDto.EndDate, requestDto.Description, requestDto.AdvisorId, requestDto.Data);
            var advisor = await _data.getAdvisorById(requestDto.AdvisorId);
            advisor.AddAnnouncement(announcement);
            List<Student> studentList = await _data.GetStudentListByAdvisorId(requestDto.AdvisorId);
            await _data.CreateAnnouncement(announcement);
            announcement.AddResponsibleStudent(studentList);
            foreach (var student in studentList)
            {
                student.AnnouncementList.Add(announcement);
            }
            await _data.PersistAsync();
        }

        public async Task<List<GetAnnouncementResponseDto>> GetAnnouncementForStudent(Guid studentId)
        {
            var student = await _data.getStudentById(studentId);
            var announcemenentList = await _data.getAnnouncementByAdvisorId(student.AdvisorId);
            return _mapper.Map<List<GetAnnouncementResponseDto>>(announcemenentList);
        }
        public async Task<List<GetAnnouncementResponseDto>> GetAnnouncementForAdvisor(Guid advisorId)
        {
            var announcemenentList = await _data.getAnnouncementByAdvisorId(advisorId);
            return _mapper.Map<List<GetAnnouncementResponseDto>>(announcemenentList);
        }
        public async Task CreateForm1(CreateForm1RequestDto requestDto)
        {
            var form1 = new Form1(requestDto.StudentId, requestDto.InternshipId, requestDto.Q1Id, requestDto.Q2Id, requestDto.Q3Id, requestDto.Q4Id, requestDto.Q5Id, requestDto.Q6Id, requestDto.Q7Id, requestDto.Q8Id, requestDto.Q9, requestDto.Q10, requestDto.Q11, requestDto.Q12, requestDto.Q13, requestDto.Q14, requestDto.Q15);
            await _data.CreateForm1(form1);
            await _data.PersistAsync();
        }
        public async Task<GetForm1ResponseDto> GetForm1ById(Guid id)
        {
            var form1 = await _data.GetForm1ById(id);
            return _mapper.Map<GetForm1ResponseDto>(form1);
        }
        public async Task CreateForm2(CreateForm2RequestDto requestDto)
        {
            var form2 = new Form2(requestDto.StudentId, requestDto.InternshipId, requestDto.Description);
            await _data.CreateForm2(form2);
            await _data.PersistAsync();
        }
        public async Task<GetForm2ResponseDto> GetForm2ById(Guid id)
        {
            var form2 = await _data.GetForm2ById(id);
            return _mapper.Map<GetForm2ResponseDto>(form2);
        }
        public async Task<GetForm2ResponseDto> GetForm2ByInternshipId(Guid id)
        {
            var form2 = await _data.GetForm2ByInternshipId(id);
            return _mapper.Map<GetForm2ResponseDto>(form2);
        }
        public async Task CreateForm3(CreateForm3RequestDto requestDto)
        {
            var form3 = new Form3(requestDto.StudentId, requestDto.InternshipId, requestDto.Q1Id, requestDto.Q2Id, requestDto.Q3Id, requestDto.FirmName, requestDto.FirmType, requestDto.FirmAddress, requestDto.Country, requestDto.DepartmentName, requestDto.Number, requestDto.TotalNumberOfEmployee, requestDto.Email, requestDto.Name, requestDto.Surname, requestDto.Phone, requestDto.Position, requestDto.SchoolId, requestDto.Grade, requestDto.StartDate, requestDto.EndDate);
            await _data.CreateForm3(form3);

            await _data.PersistAsync();
        }
        public async Task<GetForm3ResponseDto> GetForm3ById(Guid id)
        {
            var form3 = await _data.GetForm3ById(id);
            return _mapper.Map<GetForm3ResponseDto>(form3);
        }
        public async Task<GetForm3ResponseDto> GetForm3ByInternshipId(Guid id)
        {
            var form3 = await _data.GetForm3ByInternshipId(id);
            return _mapper.Map<GetForm3ResponseDto>(form3);
        }
        public async Task CreateForm4(CreateForm4RequestDto requestDto)
        {
            var internship = await _data.getInternshipById(requestDto.InternshipId);
            var form4 = new Form4(requestDto.StudentId, internship.Id, requestDto.StudentName, requestDto.StudentSurname, requestDto.CourseCode, requestDto.SchoolId, requestDto.StudentDepartment, requestDto.StudentGrade, requestDto.StudentEmail, requestDto.StartDate, requestDto.EndDate, requestDto.Q1, requestDto.Q2, requestDto.Q3,
                requestDto.Q4, requestDto.Q5, requestDto.Q6, requestDto.Q7, requestDto.Q8, requestDto.Q9, requestDto.Q10, requestDto.GeneralAssesment, requestDto.InstutitionPersonName, requestDto.InstutitionPersonSurname, requestDto.InstutitionPersonEmail, requestDto.InstutitionPersonPosition, requestDto.InstutitionPersonNumber, requestDto.ApprovalStatusId, requestDto.RejectReason);
            await _data.CreateForm4(form4);
            await _data.PersistAsync();
        }
        public async Task<GetForm4ResponseDto> GetForm4ById(Guid id)
        {
            var form4 = await _data.GetForm4ById(id);
            return _mapper.Map<GetForm4ResponseDto>(form4);
        }
        public async Task<GetForm4ResponseDto> GetForm4ByInternshipId(Guid id)
        {
            var form4 = await _data.GetForm4ByInternshipId(id);
            var student = await _data.getStudentById(form4.StudentId);
            var retval = _mapper.Map<GetForm4ResponseDto>(form4);
            retval.SchoolId = student.StudentSchoolId;
            return retval;

        }
        public async Task UpdateForm4(UpdateForm4RequestDto requestDto)
        {
            var form4 = await _data.GetForm4ById(requestDto.Id);
            form4.UpdateStatus(requestDto.Status, requestDto.RejectReason);
            await _data.PersistAsync();
        }
        public async Task CreateAdmin(CreateAdminRequestDto requestDto)
        {
            var admin = new Admin(requestDto.Name, requestDto.Surname, requestDto.Email, requestDto.AdminId, requestDto.Password);
            await _data.CreateAdmin(admin);
            await _data.PersistAsync();
        }
        public async Task UpdateAdmin(UpdateAdminRequestDto requestDto)
        {
            var admin = await _data.getAdminById(requestDto.Id);
            if (admin == null)
            {
                throw new Exception("Related user could not be found");

            }
            admin.UpdateAdmin(requestDto.Name, requestDto.Surname, requestDto.Email, requestDto.AdminId, requestDto.Password);
            await _data.PersistAsync();

        }

        public async Task<GetStudentAdvisorAndPersonelCountResponseDto> GetStudentAdvisorAndPersonelCount()
        {
            var response = new GetStudentAdvisorAndPersonelCountResponseDto();
            response.AdvisorCount = (await _data.getAdvisors()).Count;
            response.StudentCount = _data.getStudentForCount();
            response.PersonelCount = (await _data.getPersonels()).Count;
            return response;
        }

        public async Task<GetStudentAdvisorWaitingFormCountResponseDto> GetStudentAdvisorAndWaitingFormCount()
        {
            var response = new GetStudentAdvisorWaitingFormCountResponseDto();
            response.AdvisorCount = (await _data.getAdvisors()).Count;
            response.StudentCount = _data.getStudentForCount();
            response.WaitingFormCount = (await _data.GetInternshipForms()).Where(x => x.InternshipFormStatusId == 0).Count();
            return response;
        }
    }
}
