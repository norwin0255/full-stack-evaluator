

using Microsoft.EntityFrameworkCore;
using TaskManager.Data;

// Load environment variables from .env
DotNetEnv.Env.Load();

var builder = WebApplication.CreateBuilder(args);

// -------------------
// Configure CORS
// -------------------
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowViteDev", policy =>
    {
        policy.WithOrigins("http://localhost:5173") // Your front-end URL
              .AllowAnyHeader()                   // Allow any headers
              .AllowAnyMethod();                  // Allow GET, POST, PUT, DELETE, etc.
    });
});

// -------------------
// Add services
// -------------------
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure database
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

// -------------------
// Configure middleware
// -------------------
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Apply CORS policy BEFORE mapping controllers
app.UseCors("AllowViteDev");

app.UseHttpsRedirection();

app.MapControllers();

app.Run();


