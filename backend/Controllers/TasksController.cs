using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Threading.Tasks;

using TaskManager.Models;
using TaskManager.Data;
namespace TaskManager.API
{
    [Route("tasks")]
    [ApiController]
    public class TasksController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TasksController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var tasks = await _context.Tasks
            .Include(t => t.User)
            .Select(t => new TaskDto
            {
                Id = t.Id,
                Title = t.Title,
                IsDone = t.IsDone,
                UserId = t.UserId,
                UserEmail = t.User != null ? t.User.Email : string.Empty
            })
            .ToListAsync();
            return Ok(tasks);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateTaskDto taskdto)
        {
            var task = new TaskItem
            {
                Title = taskdto.Title,
                IsDone = taskdto.IsDone,
                UserId = taskdto.UserId
            };

            _context.Tasks.Add(task);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(Get), new { id = task.Id }, task);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateTaskDto updatedtaskdto)
        {
            // if (id != updatedtaskdto.Id)
            //     return BadRequest("Route id and DTO id do not match.");

            var task = await _context.Tasks.FindAsync(id);
            if (task == null) return NotFound();

            task.Title = updatedtaskdto.Title;
            task.IsDone = updatedtaskdto.IsDone;
            task.UserId = updatedtaskdto.UserId;
            await _context.SaveChangesAsync();

            return Ok(task);
        }


        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var task = await _context.Tasks.FindAsync(id);
            if (task == null) return NotFound();

            _context.Tasks.Remove(task);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
