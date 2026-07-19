using Microsoft.AspNetCore.Mvc;
using Nexacy.API.Data;
using Nexacy.API.Models;

namespace Nexacy.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private readonly AppDbContext _context;

    public ContactController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> Submit(ContactRequest request)
    {
        request.CreatedAt = DateTime.UtcNow;

        _context.ContactRequests.Add(request);

        await _context.SaveChangesAsync();

        return Ok(new
        {
            success = true,
            message = "Project request submitted successfully."
        });
    }
}