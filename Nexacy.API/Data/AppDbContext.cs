using Microsoft.EntityFrameworkCore;
using Nexacy.API.Models;

namespace Nexacy.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<ContactRequest> ContactRequests { get; set; }
    }
}