using Microsoft.EntityFrameworkCore;
using Mission10_Pettry.Models;

namespace Mission10_Pettry.Data;

// EF Core database context for the Bowling League SQLite database
public class BowlingLeagueContext : DbContext
{
    public BowlingLeagueContext(DbContextOptions<BowlingLeagueContext> options)
        : base(options)
    {
    }

    public DbSet<Bowler> Bowlers { get; set; }
    public DbSet<Team> Teams { get; set; }
}
