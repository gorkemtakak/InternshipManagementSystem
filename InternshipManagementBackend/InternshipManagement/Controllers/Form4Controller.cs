using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/form4s")]
    [ApiController]
    public class Form4Controller : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public Form4Controller(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpPost]
        public async Task<IActionResult> CreateForm4(CreateForm4RequestDto requestDto)
        {
            await _manager.CreateForm4(requestDto);
            return Ok();
        }

        [HttpGet("id")]
        public async Task<IActionResult> GetForm4ById(Guid id)
        {
            return Ok(await _manager.GetForm4ById(id));
        }
        [HttpGet("internshipId")]
        public async Task<IActionResult> GetForm4ByInternshipId(Guid internshipId)
        {
            return Ok(await _manager.GetForm4ByInternshipId(internshipId));
        }
        [HttpPut]
        public async Task<IActionResult> UpdateForm4(UpdateForm4RequestDto requestDto)
        {
            await _manager.UpdateForm4(requestDto);
            return Ok();
        }
    }
}
