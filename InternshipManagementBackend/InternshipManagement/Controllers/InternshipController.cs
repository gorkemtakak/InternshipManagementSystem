using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/internships")]
    [ApiController]
    public class InternshipController : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public InternshipController(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpPost]
        public async Task<IActionResult> CreateInternship(CreateInternshipRequestDto requestDto)
        {
            await _manager.CreateInternship(requestDto);
            return Ok();
        }
        [HttpGet]
        public async Task<IActionResult> GetInternshipById(Guid id)
        {
            var retval = await _manager.GetInternshipById(id);
            return Ok(retval);
        }
        [HttpPut]
        public async Task<IActionResult> UpdateInternship(UpdateInternshipRequestDto requestDto)
        {
            await _manager.UpdateInternship(requestDto);
            return Ok();
        }

        [HttpGet("studentId")]
        public async Task<IActionResult> GetInternshipsByStudentId(Guid id)
        {
            var retval = await _manager.GetInternshipsByStudentId(id);
            return Ok(retval);
        }

        [HttpGet("instutionId")]
        public async Task<IActionResult> GetInternshipsByInstutionId(Guid id)
        {
            var retval = await _manager.GetInternshipByInstutionId(id);
            return Ok(retval);
        }

        [HttpGet("internshipList")]

        public async Task<IActionResult> GetInternshipsByAdvisorId(Guid id)
        {
            var retval = await _manager.GetInternshipListByAdvisorId(id);
            return Ok(retval);
        }

        [HttpPut("updateInternshipStatus")]
        public async Task<IActionResult> UpdateInternshipStatus(UpdateInternshipStatusRequestDto requestDto)
        {
            await _manager.UpdateInternshipStatus(requestDto);
            return Ok();
        }

        [HttpPut("updateInternshipStatusByInstution")]
        public async Task<IActionResult> UpdateInternshipStatusByInstutition(UpdateInternshipStatusRequestDto requestDto)
        {
            await _manager.UpdateInternshipStatusByInstutition(requestDto);
            return Ok();
        }
    }
}
