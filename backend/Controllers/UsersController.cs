using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;

using TaskManager.Models;
using TaskManager.Data;
using Microsoft.AspNetCore.Identity;
namespace TaskManager.API
{
    [Route("users")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public UsersController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var users = await _context.Users
            .Include(t => t.Tasks)
            .Select(u => new UserDto
            {
                Id = u.Id,
                Email = u.Email,
                Tasks = u.Tasks.Select(t => new TaskDto
                {
                    Id = t.Id,
                    Title = t.Title,
                    IsDone = t.IsDone
                }).ToList()
            })
            .ToListAsync();
            return Ok(users);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] RegisterUserDto userdto)
        {
            var passwordHasher = new PasswordHasher<User>();

            var user = new User();
            user.Email = userdto.Email;
            user.PasswordHash = passwordHasher.HashPassword(user, userdto.PasswordHash);

            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(Get), new { id = user.Id }, user);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateUserDto updateduserdto)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            var passwordHasher = new PasswordHasher<User>();

            
            user.Email = updateduserdto.Email;
            user.PasswordHash = new PasswordHasher<User>().HashPassword(user, updateduserdto.Password);
            await _context.SaveChangesAsync();

            return Ok(user);
        }


        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
