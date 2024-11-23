using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using GDPRModule.Infrastructure;
using GDPRModule.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();

// Swagger Configuration
builder.Services.AddSwaggerGen(option =>
{
    option.SwaggerDoc("v1", new OpenApiInfo { Title = "GDPRModule", Version = "v1" });
});

// Database Connection
builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));
});

// Add after existing service registrations
builder.Services.AddHttpClient("WebServer", client =>
{
    client.BaseAddress = new Uri("http://localhost:5212/"); // WebServer URL
});

builder.Services.AddScoped<ILoginAuditService, LoginAuditService>();
builder.Services.AddScoped<ILoginMonitoringService, LoginMonitoringService>(); // Add t
builder.Services.AddScoped<ILoginAttemptRepository, LoginAttemptRepository>();

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
