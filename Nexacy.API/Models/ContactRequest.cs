namespace Nexacy.API.Models;

public class ContactRequest
{
    public int Id { get; set; }

    public string Name { get; set; } = "";

    public string Email { get; set; } = "";

    public string? Phone { get; set; }

    public string? Company { get; set; }

    public string? Service { get; set; }

    public string? Budget { get; set; }

    public string? ProjectDetails { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}