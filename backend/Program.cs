using AsseigmentApi.src.Assignment.Application.Interfaces;
using AsseigmentApi.src.Assignment.Application.Services;
using AsseigmentApi.src.Assignment.Infrastructure.Repositories.AssignmentsService.Infrastructure.Repositories;
using AssignmentsService.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using System;
// si tu as déjà un repository / use cases, ajoute par ex. :
// using AssignmentsService.Application.Interfaces;
// using AssignmentsService.Infrastructure.Repositories;
// using AssignmentsService.Application.UseCases;

var builder = WebApplication.CreateBuilder(args);

// 1) Controllers
builder.Services.AddControllers();

// 2) Swagger (Swashbuckle)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// 3) Connexion MySQL via AppDbContext
var cs = builder.Configuration.GetConnectionString("DefaultConnection");

builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseMySql(cs, ServerVersion.AutoDetect(cs));
});

// 4) (Optionnel) CORS pour le front React
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials()
            .WithOrigins("http://localhost:5173", "http://localhost:3000");
    });
});

// 5) (Optionnel) DI pour repository / services
builder.Services.AddScoped<IAssignmentRepository, AssignmentRepositoryEf>();// builder.Services.AddScoped<CreateAssignment>();
builder.Services.AddScoped<IAssignmentService, AssignmentService>();

var app = builder.Build();

// Pipeline HTTP
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowFrontend");

app.UseAuthorization();

app.MapControllers();

app.Run();

