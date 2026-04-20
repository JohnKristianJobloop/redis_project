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
        public async Task<IActionResult> Get() => Ok(await repository.GetAsync());

        [HttpGet("complete")]
        public async Task<IActionResult> GetComplete() => Ok(await repository.GetCompleteAsync());

        [HttpGet("pending")]
        public async Task<IActionResult> GetPending()=> Ok(await repository.GetPendingAsync());

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetItem(Guid id) => await repository.GetByIdAsync(id) is TodoItem item ? Ok(item) : NotFound();
        
        [HttpPost]
        public async Task<IActionResult> Post([FromQuery] TodoItemParameters parameters) => Ok(await repository.AddAsync(parameters.Name, parameters.Description));
        [HttpPost("{id:guid}/complete")]
        public async Task<IActionResult> Complete(Guid id)
        {
            try
            {
                return Ok(await repository.CompleteAsync(id));
            } 
            catch (NullReferenceException ex)
            {
                return NotFound(ex);
            }
        }
    }
}
