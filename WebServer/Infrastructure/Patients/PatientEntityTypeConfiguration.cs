using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using WebServer.Domain.Patients;

namespace WebServer.Infrastructure.Patients;

internal class PatientEntityTypeConfiguration : IEntityTypeConfiguration<Patient>{
    public void Configure(EntityTypeBuilder<Patient> builder)
    {
        builder.ToTable("Patients");
        builder.HasKey(x => x.Id);
    }
}