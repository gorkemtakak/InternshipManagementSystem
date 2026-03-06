using Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using System.Diagnostics.Metrics;
using System.Reflection;
using System.Reflection.Emit;

namespace Data.DbContextLib
{
    public class SqlDbContext : DataDb
    {
        public SqlDbContext(IConfiguration configuration) : base(configuration)
        {
            ConnectionString = Database.GetDbConnection().ConnectionString;
        }
        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            if (!optionsBuilder.IsConfigured)
            {
                string connectionString = Configuration.GetConnectionString("DefaultConnection");
                optionsBuilder.UseSqlServer(connectionString);
            }
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfigurationsFromAssembly(Assembly.GetExecutingAssembly());
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Internship>().Ignore(c => c.InternshipStatusIdByPeronel);
            modelBuilder.Entity<Form1>().Ignore(c => c.Q1);
            modelBuilder.Entity<Form1>().Ignore(c => c.Q2);
            modelBuilder.Entity<Form1>().Ignore(c => c.Q3);
            modelBuilder.Entity<Form1>().Ignore(c => c.Q4);
            modelBuilder.Entity<Form1>().Ignore(c => c.Q5);
            modelBuilder.Entity<Form1>().Ignore(c => c.Q6);
            modelBuilder.Entity<Form1>().Ignore(c => c.Q7);
            modelBuilder.Entity<Form1>().Ignore(c => c.Q8);
            modelBuilder.Entity<Form3>().Ignore(c => c.Q1);
            modelBuilder.Entity<Form3>().Ignore(c => c.Q2);
            modelBuilder.Entity<Form3>().Ignore(c => c.Q3);
            modelBuilder.Entity<Form4>().Ignore(c => c.ApprovalStatus);
            modelBuilder.Entity<Internship>().Ignore(c => c.InternshipStatusBySchool);
            modelBuilder.Entity<Internship>().Ignore(c => c.InternshipStatusByPersonel);
            modelBuilder.Entity<InternshipDetail>().Ignore(c => c.InternshipDetailStatusBySchool);
            modelBuilder.Entity<InternshipDetail>().Ignore(c => c.InternshipDetailStatusByPersonel);
            modelBuilder.Entity<InternshipForm>().Ignore(c => c.InternshipStatusType);
            modelBuilder.Entity<InternshipForm>().Ignore(c => c.InternshipType);

        }
        public SqlDbContext()
        {

        }
    }
}
