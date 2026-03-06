using Domain;
using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/announcements")]
    [ApiController]
    public class AnnouncementController : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public AnnouncementController(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpPost]
        public async Task<IActionResult> CreateAnnouncement(CreateAnnouncementRequestDto requestDto)
        {
            await _manager.CreateAnnouncement(requestDto);
            return Ok();
        }
        [HttpGet("advisorId")]
        public async Task<IActionResult> GetAnnouncementForAdvisor(Guid advisorId)
        {
            return Ok(await _manager.GetAnnouncementForAdvisor(advisorId));

        }
        [HttpGet("student")]
        public async Task<IActionResult> GetAnnouncementForStudent(Guid studentId)
        {
            return Ok(await _manager.GetAnnouncementForStudent(studentId));

        }


    }
}
