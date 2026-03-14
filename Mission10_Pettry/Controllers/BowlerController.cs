using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mission10_Pettry.Data;

namespace Mission10_Pettry.Controllers;

// API controller that serves bowler data to the React frontend
[Route("api/[controller]")]
[ApiController]
public class BowlerController : ControllerBase
{
    private readonly BowlingLeagueContext _context;

    public BowlerController(BowlingLeagueContext context)
    {
        _context = context;
    }

    // Returns bowlers who are on the Marlins or Sharks teams
    [HttpGet]
    public async Task<IActionResult> GetBowlers()
    {
        var bowlers = await _context.Bowlers
            .Include(b => b.Team)
            .Where(b => b.Team != null &&
                        (b.Team.TeamName == "Marlins" || b.Team.TeamName == "Sharks"))
            .Select(b => new
            {
                b.BowlerID,
                b.BowlerFirstName,
                b.BowlerMiddleInit,
                b.BowlerLastName,
                TeamName = b.Team!.TeamName,
                b.BowlerAddress,
                b.BowlerCity,
                b.BowlerState,
                b.BowlerZip,
                b.BowlerPhoneNumber
            })
            .ToListAsync();

        return Ok(bowlers);
    }
}
