using System;
using api.Models.Entities;
using StackExchange.Redis;

namespace api.Services;

public class TodoRedisMapper
{
    public string GetRedisKey(Guid id) => $"todo:{id.ToString()}";

    public HashEntry[] ToHashEntry(TodoItem item) => [
        new HashEntry("id", item.Id.ToString()),
        new HashEntry("Name", item.Name),
        new HashEntry("Description", item.Description),
        new HashEntry("CreatedAt", item.CreatedAt.ToString()),
        new HashEntry("CompletedAt", item.CompletedAt.ToString())
    ];

    public TodoItem FromHashentries(HashEntry[] entries)
    {
        var dict = entries.ToDictionary(e => e.Name.ToString(), e => e.Value.ToString());
        var completed = dict.GetValueOrDefault("CompletedAt");
        if (!string.IsNullOrWhiteSpace(completed)) return new CompletedTodo(Guid.Parse(dict["id"]), dict["Name"], dict["Description"], DateTimeOffset.Parse(dict["CreatedAt"]), DateTimeOffset.Parse(dict["CompletedAt"]));
        return new PendingTodo(Guid.Parse(dict["id"]), dict["Name"], dict["Description"], DateTimeOffset.Parse(dict["CreatedAt"]));
    }
}
