using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/personels")]
    [ApiController]
    public class PersonelController : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public PersonelController(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpGet]
        public async Task<IActionResult> LoginForPersonel(string email, string password)
        {
            var retval = await _manager.LoginForPersonel(email, password);
            if (retval.Item2) return Ok(retval.Item1);
            else return UnprocessableEntity(retval.Item1);
        }
        [HttpPost]
        public async Task<IActionResult> CreatePersonel(CreatePersonelRequestDto requestDto)
        {
            await _manager.CreatePersonel(requestDto);
            return Ok();
        }
        [HttpPut]
        public async Task<IActionResult> UpdatePersonel(UpdatePersonelRequestDto requestDto)
        {
            await _manager.UpdatePersonel(requestDto);
            return Ok();
        }

        [HttpGet("personelInfo")]
        public async Task<IActionResult> GetPersonelById(Guid id)
        {
            return Ok(await _manager.GetPersonelById(id));
        }

        [HttpGet("internshipForms")]
        public async Task<IActionResult> GetInternshipForms()
        {
            return Ok(await _manager.GetInternshipForms());
        }
    }
}
