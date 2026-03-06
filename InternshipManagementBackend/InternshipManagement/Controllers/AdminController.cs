using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/admins")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public AdminController(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpGet("login")]
        public async Task<IActionResult> LoginForAdmin(string email, string password)
        {
            var retval = await _manager.LoginForAdmin(email, password);
            if (retval.Item2) return Ok(retval.Item1);
            else return UnprocessableEntity(retval.Item1);
        }
        [HttpPost]
        public async Task<IActionResult> CreateAdmin(CreateAdminRequestDto requestDto)
        {
            await _manager.CreateAdmin(requestDto);
            return Ok();
        }
        [HttpPut]
        public async Task<IActionResult> UpdateAdmin(UpdateAdminRequestDto requestDto)
        {
            await _manager.UpdateAdmin(requestDto);
            return Ok();
        }

        [HttpGet("counts")]
        public async Task<IActionResult> GetStudentAdvisorAndPersonelCount()
        {
            return Ok(await _manager.GetStudentAdvisorAndPersonelCount());
        }

        [HttpGet("countsForPersonel")]
        public async Task<IActionResult> GetStudentAdvisorAndWaitingFormCount()
        {
            return Ok(await _manager.GetStudentAdvisorAndWaitingFormCount());
        }

        [HttpGet("adminId")]
        public async Task<IActionResult> GetAdminById(Guid id)
        {
            return Ok(await _manager.GetAdminById(id));
        }

        [HttpGet("everyone")]
        public async Task<IActionResult> GetEveryoneForAdmin()
        {
            return Ok(await _manager.GetEveryoneForAdmin());
        }
    }
}
