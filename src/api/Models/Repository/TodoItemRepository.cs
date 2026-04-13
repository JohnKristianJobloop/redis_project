using System;
using api.Models.Entities;

namespace api.Models.Repository;

public class TodoItemRepository
{
    private List<TodoItem> _items = [];

    public IEnumerable<TodoItem> Get => _items;
    public IEnumerable<CompletedTodo> GetComplete => _items.OfType<CompletedTodo>().Where(item => item.CompletedAt > DateTimeOffset.UtcNow.AddDays(-7));
    public IEnumerable<PendingTodo> GetPending => _items.OfType<PendingTodo>();

    public TodoItem? GetById(Guid id) => _items.FirstOrDefault(item => item.Id == id);
    public TodoItem Add(string description, string name)
    {
        var item = new PendingTodo(Guid.NewGuid(), name, description, DateTimeOffset.UtcNow);
        _items.Add(item);
        return item;
    }
    public CompletedTodo Complete(Guid id)
    {
        var existing = GetById(id);
        if (existing is null || existing is not PendingTodo todo) throw new NullReferenceException($"No item with Id {id}");
        _items.Remove(existing);
        var complete = todo.Complete;
        _items.Add(complete);
        return complete;
    }
}

