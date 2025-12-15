using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/hello")]
public class HelloController : ControllerBase 
{
    [HttpGet]
    public string Get() 
    {
        return "Hello World from ASP.NET Core!";
    }
} 