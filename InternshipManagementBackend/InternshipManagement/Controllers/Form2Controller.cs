using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/form2s")]
    [ApiController]
    public class Form2Controller : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public Form2Controller(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpPost]
        public async Task<IActionResult> CreateForm2(CreateForm2RequestDto requestDto)
        {
            await _manager.CreateForm2(requestDto);
            return Ok();
        }

        [HttpGet("id")]
        public async Task<IActionResult> GetForm2ById(Guid id)
        {
            return Ok(await _manager.GetForm2ById(id));
        }
        [HttpGet("internshipId")]
        public async Task<IActionResult> GetForm2ByInternshipId(Guid internshipId)
        {
            return Ok(await _manager.GetForm2ByInternshipId(internshipId));
        }
    }
}
