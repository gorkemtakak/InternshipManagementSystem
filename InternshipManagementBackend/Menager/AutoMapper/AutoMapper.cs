using AutoMapper;
using Domain;
using Menager.ResponseDto;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Menager.AutoMapper
{
    public class AutoMapper : Profile
    {
        public AutoMapper()
        {
            CreateMap<Admin, UserResponseDto>();
            CreateMap<Student, UserResponseDto>();
            CreateMap<Advisor, UserResponseDto>();
            CreateMap<Internship, GetFormResponseDto>()
            ;
            CreateMap<InternshipDetail, GetFormDetailResponseDto>();
            CreateMap<Advisor, GetAdvisorResponseDto>();
            CreateMap<Personel, GetPersonelByIdResponseDto>();
            CreateMap<Admin, GetAdminResponseDto>();
            CreateMap<InstutitionAdvisor, GetInstutitionAdvisorByIdResponseDto>();
            CreateMap<Student, GetStudentResponseDto>();
            CreateMap<Student, GetStudentByAdvisorIdResponseDto>()
                .ForMember(destination => destination.InternshipList, operation => operation.MapFrom(sourceMember => sourceMember.Internships))
            ;
            CreateMap<Internship, GetInternshipResponseDto>();
            CreateMap<Student, GetStudentByIdResponseDto>()
                .ForMember(destination => destination.InternshipList, operation => operation.MapFrom(sourceMember => sourceMember.Internships))
            ;
            CreateMap<InternshipForm, GetInternshipFormResponseDto>();
            CreateMap<Announcement, GetAnnouncementResponseDto>()
                 .ForMember(destination => destination.StudentList, operation => operation.MapFrom(sourceMember => sourceMember.StudentList))
                ;


            CreateMap<Advisor, GetEveryoneForAdminResponseDto>()
               .ForMember(destination => destination.SchoolId, operation => operation.MapFrom(sourceMember => sourceMember.AdvisorSchoolId))
               .ForMember(destination => destination.UserType, operation => operation.MapFrom(sourceMember => "Teacher"))
               ;

            CreateMap<Personel, GetEveryoneForAdminResponseDto>()
               .ForMember(destination => destination.SchoolId, operation => operation.MapFrom(sourceMember => sourceMember.PersonelSchoolId))
               .ForMember(destination => destination.UserType, operation => operation.MapFrom(sourceMember => "Sks Personel"))
               ;

            CreateMap<Domain.Student, GetEveryoneForAdminResponseDto>()
            .ForMember(destination => destination.SchoolId, operation => operation.MapFrom(sourceMember => sourceMember.StudentSchoolId))
            .ForMember(destination => destination.UserType, operation => operation.MapFrom(sourceMember => "Student"))
    ;


            CreateMap<Student, GetEveryoneForAdminResponseDto>();
            CreateMap<Form1, GetForm1ResponseDto>();
            CreateMap<Form2, GetForm2ResponseDto>();
            CreateMap<Form3, GetForm3ResponseDto>();
            CreateMap<Form4, GetForm4ResponseDto>();
        }
    }
}
