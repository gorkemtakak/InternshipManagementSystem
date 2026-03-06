using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/form1s")]
    [ApiController]
    public class Form1Controller : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public Form1Controller(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpPost]
        public async Task<IActionResult> CreateForm1(CreateForm1RequestDto requestDto)
        {
            await _manager.CreateForm1(requestDto);
            return Ok();
        }

        [HttpGet("id")]
        public async Task<IActionResult> GetForm1ById(Guid id)
        {
            return Ok(await _manager.GetForm1ById(id));
        }

    }
}
