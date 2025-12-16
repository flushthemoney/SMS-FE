using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StudentManagementAPI.Data;
using StudentManagementAPI.DTOs;
using StudentManagementAPI.Models;

namespace StudentManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class StudentsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public StudentsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public ActionResult<IEnumerable<StudentDto>> GetAllStudents()
        {
            var students = _context.Students
                .Select(s => new StudentDto
                {
                    Id = s.Id,
                    Name = s.Name,
                    Class = s.Class,
                    Section = s.Section
                })
                .ToList();

            return Ok(students);
        }

        [HttpGet("{id}")]
        public ActionResult<StudentDto> GetStudentById(int id)
        {
            var student = _context.Students.FirstOrDefault(s => s.Id == id);

            if (student == null)
            {
                return NotFound(new { message = "Student not found" });
            }

            var studentDto = new StudentDto
            {
                Id = student.Id,
                Name = student.Name,
                Class = student.Class,
                Section = student.Section
            };

            return Ok(studentDto);
        }

        [HttpPost]
        public ActionResult<StudentDto> CreateStudent([FromBody] StudentDto studentDto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var student = new Student
            {
                Name = studentDto.Name,
                Class = studentDto.Class,
                Section = studentDto.Section
            };

            _context.Students.Add(student);
            _context.SaveChanges();

            studentDto.Id = student.Id;

            return CreatedAtAction(nameof(GetStudentById), new { id = student.Id }, studentDto);
        }

        [HttpPut("{id}")]
        public ActionResult<StudentDto> UpdateStudent(int id, [FromBody] StudentDto studentDto)
        {
            var student = _context.Students.FirstOrDefault(s => s.Id == id);

            if (student == null)
            {
                return NotFound(new { message = "Student not found" });
            }

            student.Name = studentDto.Name;
            student.Class = studentDto.Class;
            student.Section = studentDto.Section;

            _context.Students.Update(student);
            _context.SaveChanges();

            return Ok(new StudentDto
            {
                Id = student.Id,
                Name = student.Name,
                Class = student.Class,
                Section = student.Section
            });
        }

        [HttpDelete("{id}")]
        public ActionResult DeleteStudent(int id)
        {
            var student = _context.Students.FirstOrDefault(s => s.Id == id);

            if (student == null)
            {
                return NotFound(new { message = "Student not found" });
            }

            _context.Students.Remove(student);
            _context.SaveChanges();

            return Ok(new { message = "Student deleted successfully" });
        }
    }
}
