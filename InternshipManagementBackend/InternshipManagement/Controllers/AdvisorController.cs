using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/advisors")]
    [ApiController]
    public class AdvisorController : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public AdvisorController(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpGet("login")]
        public async Task<IActionResult> LoginForAdvisor(string email, string password)
        {
            var retval = await _manager.LoginForAdvisor(email, password);
            if (retval.Item2) return Ok(retval.Item1);
            else return UnprocessableEntity(retval.Item1);
        }
        [HttpPost]
        public async Task<IActionResult> CreateAdvisor(CreateAdvisorRequestDto requestDto)
        {
            await _manager.CreateAdvisor(requestDto);
            return Ok();
        }
        [HttpPut]
        public async Task<IActionResult> UpdateAdvisor(UpdateAdvisorRequestDto requestDto)
        {
            await _manager.UpdateAdvisor(requestDto);
            return Ok();
        }

        [HttpGet]
        public async Task<IActionResult> GetStudentListByAdvisorId(Guid advisorId, int skip, int take)
        {
            return Ok(await _manager.GetStudentListByAdvisorId(advisorId, skip, take));
        }
        [HttpGet("advisorId")]
        public async Task<IActionResult> GetAdvisorById(Guid advisorId)
        {
            return Ok(await _manager.GetAdvisorById(advisorId));
        }

    }
}
