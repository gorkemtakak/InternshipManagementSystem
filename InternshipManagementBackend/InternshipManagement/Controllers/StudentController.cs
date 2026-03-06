using Menager;
using Menager.RequestDto;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InternshipManagement.Controllers
{
    [Route("api/students")]
    [ApiController]
    public class StudentController : ControllerBase
    {
        private readonly IInternshipMenagementMenager _manager;
        public StudentController(IInternshipMenagementMenager manager)
        {
            _manager = manager;
        }
        [HttpGet("login")]
        public async Task<IActionResult> LoginForStudent(double studentId, string password)
        {
            var retval = await _manager.LoginForStudent(studentId, password);
            if (retval.Item2) return Ok(retval.Item1);
            else return UnprocessableEntity(retval.Item1);
        }
        [HttpPost]
        public async Task<IActionResult> CreateStudent(CreateStudentRequestDto requestDto)
        {
            await _manager.CreateStudent(requestDto);
            return Ok();
        }
        [HttpPut]
        public async Task<IActionResult> UpdateStudent(UpdateStudentRequestDto requestDto)
        {
            await _manager.UpdateStudent(requestDto);
            return Ok();
        }

        [HttpGet("studentId")]
        public async Task<IActionResult> GetStudentById(Guid studentId)
        {
            return Ok(await _manager.GetStudentById(studentId));
        }

        [HttpGet("advisor")]
        public async Task<IActionResult> GetAdvisorStudentById(Guid studentId)
        {
            return Ok(await _manager.GetAdvisorStudentById(studentId));

        }

    }
}
