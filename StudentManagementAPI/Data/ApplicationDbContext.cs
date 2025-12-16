using Microsoft.EntityFrameworkCore;
using StudentManagementAPI.Models;

namespace StudentManagementAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Student> Students { get; set; }
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed student data
            modelBuilder.Entity<Student>().HasData(
                new Student { Id = 1, Name = "John Doe", Class = "10", Section = "A" },
                new Student { Id = 2, Name = "Jane Smith", Class = "10", Section = "B" },
                new Student { Id = 3, Name = "Michael Johnson", Class = "11", Section = "A" },
                new Student { Id = 4, Name = "Emily Brown", Class = "11", Section = "B" },
                new Student { Id = 5, Name = "David Wilson", Class = "12", Section = "A" },
                new Student { Id = 6, Name = "Sarah Davis", Class = "12", Section = "B" },
                new Student { Id = 7, Name = "Robert Miller", Class = "10", Section = "C" },
                new Student { Id = 8, Name = "Lisa Anderson", Class = "11", Section = "C" }
            );

            // Seed user data (password: admin123)
            modelBuilder.Entity<User>().HasData(
                new User { Id = 1, Username = "admin", Email = "admin@example.com", Password = "admin123" },
                new User { Id = 2, Username = "user1", Email = "user1@example.com", Password = "password123" }
            );
        }
    }
}
