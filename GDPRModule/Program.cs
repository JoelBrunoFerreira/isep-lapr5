using Microsoft.OpenApi.Models;
using GDPRModule.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen(option =>
{
    option.SwaggerDoc("v1", new OpenApiInfo { Title = "GDPRModule", Version = "v1" });
});

builder.Services.AddHttpClient("WebServer", client =>
{
    client.BaseAddress = new Uri("http://localhost:5212/");
});

builder.Services.AddScoped<ILoginAuditService, LoginAuditService>();
builder.Services.AddScoped<ILoginMonitoringService, LoginMonitoringService>();
builder.Services.AddSingleton<INotificationService, EmailNotificationService>();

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
