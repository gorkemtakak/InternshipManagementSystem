using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/internshipDetails")]
    [ApiController]
    public class InternshipDetailController : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public InternshipDetailController(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }

        [HttpGet]
        public async Task<IActionResult> GetInternshipDetailById(Guid id)
        {
            return Ok(await _manager.GetInternshipDetailById(id));
        }
        [HttpPost]
        public async Task<IActionResult> CreateInternshipDetail(CreateInternshipDetailRequestDto requestDto)
        {
            await _manager.CreateInternshipDetail(requestDto);
            return Ok();
        }
        [HttpPut]
        public async Task<IActionResult> UpdateInternshipDetail(UpdateInternshipDetailRequestDto requestDto)
        {
            await _manager.UpdateInternshipDetail(requestDto);
            return Ok();

        }

        [HttpPut("updateStatus")]
        public async Task<IActionResult> UpdateInternshipDetailStatus(UpdateInternshipDetailStatusRequestDto requestDto)
        {
            await _manager.UpdateInternshipDetailStatus(requestDto);
            return Ok();
        }

        [HttpPut("updateStatusByPersonel")]
        public async Task<IActionResult> UpdateInternshipDetailStatusByPersonel(UpdateInternshipDetailStatusRequestDto requestDto)
        {
            await _manager.UpdateInternshipDetailStatusByPersonel(requestDto);
            return Ok();
        }
    }
}
