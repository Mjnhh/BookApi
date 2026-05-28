using BookApi.Models;
using Microsoft.EntityFrameworkCore;

namespace BookApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Book> Books => Set<Book>();

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);
            builder.Entity<Book>().HasData(
                new Book { Id = 1, Title = "Lập trình C# cơ bản", Author = "Phạm Hồng Phước", Price = 150000 },
                new Book { Id = 2, Title = "ASP.NET Core Web API", Author = "Nguyễn Hoàng Anh", Price = 200000 },
                new Book { Id = 3, Title = "Entity Framework Core", Author = "Trần Minh Đức", Price = 180000 },
                new Book { Id = 4, Title = "SQL Server từ A đến Z", Author = "Đỗ Văn Hiếu", Price = 220000 },
                new Book { Id = 5, Title = "HTML, CSS, JavaScript", Author = "Võ Minh Tuấn", Price = 120000 }
            );
        }
    }
}
