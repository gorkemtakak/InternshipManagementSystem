using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/instutitionAdivors")]
    [ApiController]
    public class InstutitionAdvisorController : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public InstutitionAdvisorController(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpPost]
        public async Task<IActionResult> CreateInstutitionAdvisor(CreateInstutitionAdvisorRequestDto requestDto)
        {
            await _manager.CreateInstutitionAdvisor(requestDto);
            return Ok();
        }
        [HttpPut]
        public async Task<IActionResult> UpdateInstutitionAdvisor(UpdateInsutitionAdvisorRequestDto requestDto)
        {
            await _manager.UpdateInstutitionAdvisor(requestDto);
            return Ok();
        }
        [HttpGet]
        public async Task<IActionResult> LoginForInstutionAdvisor(string email, string password)
        {
            var retval = await _manager.LoginForInstutionAdvisor(email, password);
            if (retval.Item2) return Ok(retval.Item1);
            else return UnprocessableEntity(retval.Item1);
        }

        [HttpGet("instutitionAdvisor")]
        public async Task<IActionResult> GetInstutitionAdvisorById(Guid id)
        {
            var retval = await _manager.GetInstutitionAdvisorById(id);
            return Ok(retval);
        }
    }
}
