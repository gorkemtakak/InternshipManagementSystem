using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Text;
using System.Text.Unicode;

namespace InternshipManagement.Controllers
{
    [Route("api/internshipForms")]
    [ApiController]
    public class InternshipFormController : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public InternshipFormController(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpPost]
        public async Task<IActionResult> CreateInternshipForm(CreateInternshipFormRequestDto requestDto)
        {
            await _manager.CreateInternshipForm(requestDto);
            return Ok();
        }
        [HttpPut("instutition")]
        public async Task<IActionResult> UpdateInternshipFormToDetermineInstutition(UpdateInternshipFormToDetermineInstutitionRequestDto requestDto)
        {
            await _manager.UpdateInternshipFormToDetermineInstutition(requestDto);
            return Ok();
        }
        [HttpPut]
        public async Task<IActionResult> UpdateInternshipForm(UpdateInternshipFormRequestDto requestDto)
        {
            await _manager.UpdateInternshipForm(requestDto);
            return Ok();
        }
        [HttpPut("formStatus")]
        public async Task<IActionResult> UpdateInternshipFormStatus(UpdateInternshipFormStatusRequestDto requestDto)
        {
            await _manager.UpdateInternshipFormStatus(requestDto);
            return Ok();
        }
        [HttpPut("uploadImage")]
        public async Task<IActionResult> UploadImageToForm(UploadImageToFormRequestDto requestDto)
        {
            await _manager.UploadImageToForm(requestDto);
            return Ok();
        }
        [HttpGet]
        public async Task<IActionResult> GetInternshipFormById(Guid id)
        {
            return Ok(await _manager.GetInternshipFormById(id));
        }

        [HttpGet("studentId")]
        public async Task<IActionResult> GetInternshipFormForOverviewByStudentId(Guid id)
        {
            return Ok(await _manager.GetInternshipFormForOverviewByStudentId(id));
        }

        [HttpGet("internshipForms")]
        public async Task<IActionResult> GetInternhipFormsByAdvisorId(Guid id)
        {
            return Ok(await _manager.GetInternhipFormsByAdvisorId(id));
        }
        [HttpGet("acceptenceForm")]
        public async Task<IActionResult> GetInternshipAcceptenceForm()
        {
            string id = "8025E6B3-94EC-4137-9F7C-60F1A5808897";
            return Ok(await _manager.GetInternshipFormById(Guid.Parse(id)));
        }

    }
}
