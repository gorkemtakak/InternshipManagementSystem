using Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
namespace Data.DbContextLib
{
    public class DataDb : DbContext
    {
        protected readonly IConfiguration Configuration;
        protected static string ConnectionString = string.Empty;
        public DataDb(IConfiguration configuration)
        {
            this.Configuration = configuration;
        }
        public DbSet<Advisor> Advisors { get; set; }
        public DbSet<Student> Students { get; set; }
        public DbSet<Internship> Internships { get; set; }
        public DbSet<InternshipDetail> InternshipDetails { get; set; }
        public DbSet<Admin> Admins { get; set; }
        public DbSet<Personel> Personels { get; set; }
        public DbSet<InstutitionAdvisor> InstutitionAdvisors { get; set; }
        public DbSet<InternshipForm> InternshipForms { get; set; }
        public DbSet<Form1> Form1s { get; set; }
        public DbSet<Form2> Form2s { get; set; }
        public DbSet<Form3> Form3s { get; set; }
        public DbSet<Form4> Form4s { get; set; }
        public DbSet<Announcement> Announcements { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {


        }

        public DataDb()
        {

        }

    }
}
