using api.Models.Entities;
using api.Models.Repository;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TodoItemsController(TodoItemRepository repository) : ControllerBase
    {
        [HttpGet]
        public IEnumerable<TodoItem> Get() => repository.Get;

        [HttpGet("complete")]
        public IEnumerable<CompletedTodo> GetComplete() => repository.GetComplete;

        [HttpGet("pending")]
        public IEnumerable<PendingTodo> GetPending()=>repository.GetPending;

        [HttpGet("{id:guid}")]
        public IActionResult GetItem(Guid id) => repository.GetById(id) is TodoItem item ? Ok(item) : NotFound();
        
        [HttpPost]
        public IActionResult Post([FromQuery] TodoItemParameters parameters) => Ok(repository.Add(parameters.Name, parameters.Description));
        [HttpPost("{id:guid}/complete")]
        public IActionResult Complete(Guid id)
        {
            try
            {
                return Ok(repository.Complete(id));
            } 
            catch (NullReferenceException ex)
            {
                return NotFound(ex);
            }
        }
    }
}
