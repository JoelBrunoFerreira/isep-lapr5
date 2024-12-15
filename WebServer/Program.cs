using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using WebServer.Domain.Patients;
using WebServer.Domain.Example;
using WebServer.Domain.SurgeryRoom;
using WebServer.Infrastructure;
using WebServer.Infrastructure.Example;
using WebServer.Infrastructure.Patients;
using WebServer.Infrastructure.SurgeryRoom;
using WebServer.Domain.AvailabilitySlot;
using WebServer.Domain.OperationRequests;
using WebServer.Domain.Users;
using WebServer.Infrastructure.AvailabilitySlot;
using WebServer.Infrastructure.OperationRequests;
using WebServer.Domain.OperationTypes;
using WebServer.Domain.Specialization;
using WebServer.Domain.Staff;
using WebServer.Infrastructure.Specialization;
using WebServer.Infrastructure.Staffs;
using WebServer.Domain.PatientsLog;
using WebServer.Infrastructure.OperationTypes;
using WebServer.Infrastructure.PatientsLog;
using WebServer.Domain.GDPR;
using WebServer.Infrastructure.Repositories;
using WebServer.Domain.ThreeDModule;
using WebServer.Domain.SurgeryTypes;
using WebServer.Infrastructure.SurgeryTypes;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Newtonsoft Json
builder.Services.AddControllers().AddNewtonsoftJson(options =>
{
    options.SerializerSettings.ReferenceLoopHandling = Newtonsoft.Json.ReferenceLoopHandling.Ignore;
});

// Built in JWT in Swagger GUI
builder.Services.AddSwaggerGen(option =>
{
    option.SwaggerDoc("v1", new OpenApiInfo { Title = "Demo API", Version = "v1" });
    option.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme
    {
        In = ParameterLocation.Header,
        Description = "Please enter a valid token",
        Name = "Authorization",
        Type = SecuritySchemeType.Http,
        BearerFormat = "JWT",
        Scheme = "Bearer"
    });
    option.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type=ReferenceType.SecurityScheme,
                    Id="Bearer"
                }
            },
            new string[]{}
        }
    });
});

// Connection to Database, SQL|MariaDB -> swap on appsettings.json!
builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    var useSqlServer = builder.Configuration.GetValue<bool>("UseSqlServer");

    if (useSqlServer)
    {
        options.UseSqlServer(builder.Configuration.GetConnectionString("SqlServerConnection"));
    }
    else
    {
        options.UseMySql(
            builder.Configuration.GetConnectionString("MariaDbConnection"),
                new MySqlServerVersion(new Version(10, 7, 3)),
                mySqlOptions =>
                {
                    mySqlOptions.EnableRetryOnFailure(
                        maxRetryCount: 5,
                        maxRetryDelay: TimeSpan.FromSeconds(5),
                        errorNumbersToAdd: null
                    );
                }
            );
    }
});

// Identity Framework
builder.Services.AddIdentity<User, IdentityRole>(options =>
{
    // Password Policy
    options.Password.RequireDigit = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireUppercase = true;
    options.Password.RequireNonAlphanumeric = true;
    options.Password.RequiredLength = 12;
    // Unique Email
    options.User.RequireUniqueEmail = true;
    // Allow Full names
    options.User.AllowedUserNameCharacters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._@+/ ";

}).AddEntityFrameworkStores<ApplicationDbContext>();

// Authentication + JWT
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme =
    options.DefaultChallengeScheme =
    options.DefaultForbidScheme =
    options.DefaultScheme =
    options.DefaultSignInScheme =
    options.DefaultSignOutScheme = JwtBearerDefaults.AuthenticationScheme;

}).AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidateAudience = true,
        ValidAudience = builder.Configuration["Jwt:Audience"],
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(
            System.Text.Encoding.UTF8.GetBytes(builder.Configuration["JWT:SigninKey"] ??
                                               throw new InvalidOperationException("JWT:SigninKey is empty."))),
    };
});

// Cross-Origin Resource Sharing - CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowSpecificOrigins",
        policy => policy
            .WithOrigins("http://localhost:5173", "http://localhost:4173", "http://EC2-public-IP")
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials());
});

// Dependency Injection
builder.Services.AddScoped<IExampleRepository, ExampleRepository>();
builder.Services.AddScoped<IExampleService, ExampleService>();
// Patient
builder.Services.AddScoped<PatientFactory>();
builder.Services.AddScoped<IPatientService, PatientService>();
builder.Services.AddScoped<IPatientRepository, PatientRepository>();
// Patient Log
builder.Services.AddScoped<IPatientLogService, PatientLogService>();
builder.Services.AddScoped<IPatientLogRepository, PatientLogRepository>();
// Surgery Room
builder.Services.AddScoped<ISurgeryRoomService, SurgeryRoomService>();
builder.Services.AddScoped<ISurgeryRoomRepository, SurgeryRoomRepository>();
// Availability Slot
builder.Services.AddScoped<IAvailabilitySlotService, AvailabilitySlotService>();
builder.Services.AddScoped<IAvailabilitySlotRepository, AvailabilitySlotRepository>();
// Operation Request
builder.Services.AddScoped<IOperationRequestService, OperationRequestService>();
builder.Services.AddScoped<IOperationRequestRepository, OperationRequestRepository>();
// Users
builder.Services.AddScoped<IUsersService, UsersService>();
// Operation Type
builder.Services.AddScoped<IOperationTypeService, OperationTypeService>();
builder.Services.AddScoped<IOperationTypeRepository, OperationTypeRepository>();
// Staff 
builder.Services.AddScoped<IStaffService, StaffService>();
builder.Services.AddScoped<IStaffRepository, StaffRepository>();
// Specialization
builder.Services.AddScoped<ISpecializationService, SpecializationService>();
builder.Services.AddScoped<ISpecializationRepository, SpecializationRepository>();
// SurgeryTypes
builder.Services.AddScoped<ISurgeryTypeService, SurgeryTypeService>();
builder.Services.AddScoped<ISurgeryTypeRepository, SurgeryTypeRepository>();

builder.Services.AddHttpClient("GDPRModule", client =>
{
    client.BaseAddress = new Uri("http://localhost:5293/");
});
builder.Services.AddScoped<IGdprService, GdprService>();

builder.Services.AddScoped<ILoginAttemptRepository, LoginAttemptRepository>();
//3D
builder.Services.AddScoped<IThreeDService, ThreeDService>();
builder.Services.AddHttpClient<IThreeDService, ThreeDService>();

var app = builder.Build();

// Configure the HTTP request pipeline, aka Middleware
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowSpecificOrigins");
app.UseHttpsRedirection();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
