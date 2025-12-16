using Microsoft.AspNetCore.Mvc;
using StudentManagementAPI.Data;
using StudentManagementAPI.DTOs;
using StudentManagementAPI.Models;
using StudentManagementAPI.Services;

namespace StudentManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IJwtService _jwtService;

        public AuthController(ApplicationDbContext context, IJwtService jwtService)
        {
            _context = context;
            _jwtService = jwtService;
        }

        [HttpPost("register")]
        public ActionResult<RegisterResponse> Register([FromBody] RegisterRequest request)
        {
            if (string.IsNullOrEmpty(request.Username) || string.IsNullOrEmpty(request.Password) || string.IsNullOrEmpty(request.Email))
            {
                return BadRequest(new RegisterResponse
                {
                    Success = false,
                    Message = "Username, password, and email are required"
                });
            }

            var existingUser = _context.Users.FirstOrDefault(u => u.Username == request.Username);
            if (existingUser != null)
            {
                return BadRequest(new RegisterResponse
                {
                    Success = false,
                    Message = "Username already exists"
                });
            }

            var existingEmail = _context.Users.FirstOrDefault(u => u.Email == request.Email);
            if (existingEmail != null)
            {
                return BadRequest(new RegisterResponse
                {
                    Success = false,
                    Message = "Email already registered"
                });
            }

            var newUser = new User
            {
                Username = request.Username,
                Password = request.Password,
                Email = request.Email
            };

            _context.Users.Add(newUser);
            _context.SaveChanges();

            return Ok(new RegisterResponse
            {
                Success = true,
                Message = "User registered successfully",
                UserId = newUser.Id
            });
        }

        [HttpPost("login")]
        public ActionResult<LoginResponse> Login([FromBody] LoginRequest request)
        {
            if (string.IsNullOrEmpty(request.Username) || string.IsNullOrEmpty(request.Password))
            {
                return BadRequest(new LoginResponse
                {
                    Success = false,
                    Message = "Username and password are required"
                });
            }

            var user = _context.Users.FirstOrDefault(u => u.Username == request.Username);

            if (user == null || user.Password != request.Password)
            {
                return Unauthorized(new LoginResponse
                {
                    Success = false,
                    Message = "Invalid username or password"
                });
            }

            var token = _jwtService.GenerateToken(user);

            return Ok(new LoginResponse
            {
                Success = true,
                Message = "Login successful",
                Token = token
            });
        }
    }
}
