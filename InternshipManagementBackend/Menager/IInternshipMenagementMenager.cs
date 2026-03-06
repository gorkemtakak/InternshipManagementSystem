using Menager.RequestDto;
using Menager.ResponseDto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager
{
    public interface IInternshipMenagementMenager
    {
        public Task<(object, bool)> LoginForStudent(double studentIdstudentId, string password);
        public Task<(object, bool)> LoginForAdmin(string email, string password);
        public Task<(object, bool)> LoginForAdvisor(string email, string password);
        Task<(object, bool)> LoginForPersonel(string email, string password);
        Task<(object, bool)> LoginForInstutionAdvisor(string emaild, string password);
        public Task CreateInternship(CreateInternshipRequestDto requestDto);
        Task CreateInternshipDetail(CreateInternshipDetailRequestDto requestDto);
        Task UpdateInternship(UpdateInternshipRequestDto requestDto);
        Task UpdateInternshipDetail(UpdateInternshipDetailRequestDto requestDto);
        Task<GetFormDetailResponseDto> GetInternshipDetailById(Guid id);
        Task<GetFormResponseDto> GetInternshipById(Guid id);
        Task CreateAdvisor(CreateAdvisorRequestDto requestDto);
        Task UpdateAdvisor(UpdateAdvisorRequestDto requestDto);
        Task UpdateStudent(UpdateStudentRequestDto requestDto);
        Task CreateInstutitionAdvisor(CreateInstutitionAdvisorRequestDto requestDto);
        Task UpdateInstutitionAdvisor(UpdateInsutitionAdvisorRequestDto requestDto);
        Task CreateInternshipForm(CreateInternshipFormRequestDto requestDto);
        Task UpdateInternshipForm(UpdateInternshipFormRequestDto requestDto);
        Task UpdateInternshipFormToDetermineInstutition(UpdateInternshipFormToDetermineInstutitionRequestDto requestDto);
        Task UpdateInternshipFormStatus(UpdateInternshipFormStatusRequestDto requestDto);
        Task<GetAdvisorResponseDto> GetAdvisorById(Guid id);
        Task<GetStudentResponseDto> GetStudentById(Guid id);
        Task<GetInternshipFormResponseDto> GetInternshipFormById(Guid id);
        Task UpdatePersonel(UpdatePersonelRequestDto requestDto);
        Task UploadImageToForm(UploadImageToFormRequestDto requestDto);
        Task CreatePersonel(CreatePersonelRequestDto requestDto);
        Task<List<GetStudentByAdvisorIdResponseDto>> GetStudentListByAdvisorId(Guid id, int skip, int take);
        Task CreateAnnouncement(CreateAnnouncementRequestDto requestDto);
        Task<List<GetAnnouncementResponseDto>> GetAnnouncementForStudent(Guid studentId);
        Task<List<GetAnnouncementResponseDto>> GetAnnouncementForAdvisor(Guid advisorId);
        Task CreateForm1(CreateForm1RequestDto requestDto);
        Task<GetForm1ResponseDto> GetForm1ById(Guid id);
        Task CreateForm2(CreateForm2RequestDto requestDto);
        Task<GetForm2ResponseDto> GetForm2ById(Guid id);
        Task<GetForm2ResponseDto> GetForm2ByInternshipId(Guid id);
        Task CreateForm3(CreateForm3RequestDto requestDto);
        Task<GetForm3ResponseDto> GetForm3ById(Guid id);
        Task<GetForm3ResponseDto> GetForm3ByInternshipId(Guid id);
        Task CreateForm4(CreateForm4RequestDto requestDto);
        Task<GetForm4ResponseDto> GetForm4ById(Guid id);
        Task<GetForm4ResponseDto> GetForm4ByInternshipId(Guid id);
        Task CreateStudent(CreateStudentRequestDto requestDto);
        Task CreateAdmin(CreateAdminRequestDto requestDto);
        Task UpdateAdmin(UpdateAdminRequestDto requestDto);
        Task UpdateForm4(UpdateForm4RequestDto requestDto);
        Task<GetStudentAdvisorAndPersonelCountResponseDto> GetStudentAdvisorAndPersonelCount();
        Task<GetAdminResponseDto> GetAdminById(Guid id);
        Task<List<GetEveryoneForAdminResponseDto>> GetEveryoneForAdmin();
        Task<GetAdvisorResponseDto> GetAdvisorStudentById(Guid id);
        Task<GetInternshipFormResponseDto> GetInternshipFormForOverviewByStudentId(Guid id);
        Task<List<GetInternshipResponseDto>> GetInternshipsByStudentId(Guid studentId);
        Task<List<GetInternshipFormResponseDto>> GetInternhipFormsByAdvisorId(Guid id);
        Task<List<GetInternshipResponseDto>> GetInternshipListByAdvisorId(Guid id);
        Task UpdateInternshipDetailStatus(UpdateInternshipDetailStatusRequestDto requestDto);
        Task<GetInstutitionAdvisorByIdResponseDto> GetInstutitionAdvisorById(Guid id);
        Task UpdateInternshipStatus(UpdateInternshipStatusRequestDto requestDto);
        Task<GetStudentAdvisorWaitingFormCountResponseDto> GetStudentAdvisorAndWaitingFormCount();
        Task<GetPersonelByIdResponseDto> GetPersonelById(Guid id);
        Task<List<GetInternshipFormResponseDto>> GetInternshipForms();
        Task UpdateInternshipStatusByInstutition(UpdateInternshipStatusRequestDto requestDto);
        Task<GetInternshipResponseDto> GetInternshipByInstutionId(Guid instutionId);
        Task UpdateInternshipDetailStatusByPersonel(UpdateInternshipDetailStatusRequestDto requestDto);
    }
}
