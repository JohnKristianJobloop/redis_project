using System;
using api.Models.Entities;
using api.Services;
using StackExchange.Redis;

namespace api.Models.Repository;

public class TodoItemRepository(IConnectionMultiplexer redis, TodoRedisMapper mapper)
{
    private IDatabase _items = redis.GetDatabase();

    public async Task<List<TodoItem>> GetAsync()
    {
        var keys = await _items.SetMembersAsync("todos:all");
        var hashedTodos = await Task.WhenAll(keys.Select(async id => await _items.HashGetAllAsync(mapper.GetRedisKey(Guid.Parse(id.ToString())))));
        return [.. hashedTodos.Select(mapper.FromHashentries)];
    }
    public async Task<List<CompletedTodo>> GetCompleteAsync()
    {
        var items = await GetAsync();
        return [.. items.OfType<CompletedTodo>()];
    }
    public async Task<List<PendingTodo>> GetPendingAsync()
    {
        var items = await GetAsync();
        return [.. items.OfType<PendingTodo>()];
    }

    public async Task<TodoItem?> GetByIdAsync(Guid id) => mapper.FromHashentries(await _items.HashGetAllAsync(mapper.GetRedisKey(id)));
    public async Task<TodoItem> AddAsync(string description, string name)
    {
        var item = new PendingTodo(Guid.NewGuid(), name, description, DateTimeOffset.UtcNow);
        var key = mapper.GetRedisKey(item.Id);
        await _items.HashSetAsync(key, mapper.ToHashEntry(item));
        await _items.SetAddAsync("todos:all", item.Id.ToString());
        return item;
    }
    public async Task<CompletedTodo> CompleteAsync(Guid id)
    {
        var existing = await GetByIdAsync(id);
        if (existing is null || existing is not PendingTodo todo) throw new NullReferenceException($"No item with Id {id}");
        var complete = todo.Complete;
        await _items.HashSetAsync(mapper.GetRedisKey(complete.Id), mapper.ToHashEntry(complete));
        return complete;
    }
}

