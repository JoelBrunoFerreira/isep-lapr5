using Microsoft.EntityFrameworkCore;

using WebServer.Domain.Patients;
using WebServer.Domain.Example;
using WebServer.Domain.SurgeryRoom;

using WebServer.Infrastructure;
using WebServer.Infrastructure.Example;
using WebServer.Infrastructure.Patients;
using WebServer.Infrastructure.SurgeryRoom;

using WebServer.Controllers;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.Google;
using WebServer.Domain.AvailabilitySlot;
using WebServer.Infrastructure.AvailabilitySlot;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Connection to Database
builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"));
});

// Dependency Injection
builder.Services.AddScoped<IExampleRepository, ExampleRepository>();
builder.Services.AddScoped<IExampleService, ExampleService>();

// Patient
builder.Services.AddScoped<PatientFactory>();
builder.Services.AddScoped<IPatientService, PatientService>();
builder.Services.AddScoped<IPatientRepository, PatientRepository>();
// Surgery Room
builder.Services.AddScoped<ISurgeryRoomService, SurgeryRoomService>();
builder.Services.AddScoped<ISurgeryRoomRepository, SurgeryRoomRepository>();
// Availability Slot
builder.Services.AddScoped<IAvailabilitySlotService, AvailabilitySlotService>();
builder.Services.AddScoped<IAvailabilitySlotRepository, AvailabilitySlotRepository>();
// Operation Request
builder.Services.AddScoped<IOperationRequestService, OperationRequestService>();
builder.Services.AddScoped<IOperationRequestRepository, OperationRequestRepository>();

var app = builder.Build();

// Configure the HTTP request pipeline, aka Middleware
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.MapControllers();

app.Run();
