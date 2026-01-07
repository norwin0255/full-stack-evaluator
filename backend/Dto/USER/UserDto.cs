
namespace TaskManager.API
{
    public class UserDto
    {
        public int Id { get; set; }
        public string Email { get; set; } = string.Empty;
        public ICollection<TaskDto> Tasks { get; set; } = new List<TaskDto>();
    }
}