using api.Models.Repository;
using api.Services;
using StackExchange.Redis;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
ConfigurationOptions ops = new ConfigurationOptions
{
    EndPoints = { builder.Configuration.GetConnectionString("Redis")! },
    Password = builder.Configuration["RedisPw"],
    User = "default"
};
builder.Services.AddOpenApi();
builder.Services.AddControllers();
builder.Services.AddSingleton<TodoItemRepository>();
builder.Services.AddSingleton<IConnectionMultiplexer>(_ => 
    ConnectionMultiplexer.Connect(ops));
builder.Services.AddSingleton<TodoRedisMapper>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}
app.UseStaticFiles();
app.MapFallbackToFile("index.html");
app.UseHttpsRedirection();
app.MapControllers();

app.Run();
