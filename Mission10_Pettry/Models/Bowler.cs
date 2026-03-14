using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Mission10_Pettry.Models;

// Model representing a bowler in the Bowling League database
[Table("Bowlers")]
public class Bowler
{
    [Key]
    public int BowlerID { get; set; }
    public string? BowlerLastName { get; set; }
    public string? BowlerFirstName { get; set; }
    public string? BowlerMiddleInit { get; set; }
    public string? BowlerAddress { get; set; }
    public string? BowlerCity { get; set; }
    public string? BowlerState { get; set; }
    public string? BowlerZip { get; set; }
    public string? BowlerPhoneNumber { get; set; }

    // Foreign key linking bowler to their team
    public int? TeamID { get; set; }

    [ForeignKey("TeamID")]
    public Team? Team { get; set; }
}
