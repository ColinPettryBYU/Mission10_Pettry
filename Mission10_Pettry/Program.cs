using Microsoft.EntityFrameworkCore;
using Mission10_Pettry.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Connect to the Bowling League SQLite database
builder.Services.AddDbContext<BowlingLeagueContext>(options =>
    options.UseSqlite("Data Source=BowlingLeague.sqlite"));

// Allow the React frontend (port 3000) to call the API
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy.WithOrigins("http://localhost:3000")
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("AllowReact");
app.MapControllers();

app.Run();
