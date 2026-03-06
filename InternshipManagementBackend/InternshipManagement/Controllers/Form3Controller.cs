using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/form3s")]
    [ApiController]
    public class Form3Controller : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public Form3Controller(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpPost]
        public async Task<IActionResult> CreateForm3(CreateForm3RequestDto requestDto)
        {
            await _manager.CreateForm3(requestDto);
            return Ok();
        }

        [HttpGet("id")]
        public async Task<IActionResult> GetForm3ById(Guid id)
        {
            return Ok(await _manager.GetForm3ById(id));
        }
        [HttpGet("internshipId")]
        public async Task<IActionResult> GetForm3ByInternshipId(Guid internshipId)
        {
            return Ok(await _manager.GetForm3ByInternshipId(internshipId));
        }
    }
}
