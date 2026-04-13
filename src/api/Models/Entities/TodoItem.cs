namespace api.Models.Entities;

public abstract record TodoItem(Guid Id, string Name, string Description, DateTimeOffset CreatedAt, DateTimeOffset? CompletedAt = null);

public record PendingTodo(Guid Id, string Name, string Description, DateTimeOffset CreatedAt): TodoItem(Id,Name, Description, CreatedAt)
{
    public CompletedTodo Complete => new(Id, Name, Description, CreatedAt, DateTimeOffset.UtcNow);
};

public record CompletedTodo(Guid Id, string Name, string Description, DateTimeOffset CreatedAt, DateTimeOffset? CompletedAt) : TodoItem(Id, Name, Description, CreatedAt, CompletedAt);



