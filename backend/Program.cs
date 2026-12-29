using System.Threading.RateLimiting;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Portfolio.Api.Contact;
using Portfolio.Api.Data;

var builder = WebApplication.CreateBuilder(args);
var config = builder.Configuration;

builder.WebHost.ConfigureKestrel(o => o.Limits.MaxRequestBodySize = 64 * 1024);

// Resolve the database path against the app folder: under IIS the working directory can differ.
var sqlite = new SqliteConnectionStringBuilder(config.GetConnectionString("Portfolio"));
sqlite.DataSource = Path.GetFullPath(sqlite.DataSource, builder.Environment.ContentRootPath);
Directory.CreateDirectory(Path.GetDirectoryName(sqlite.DataSource)!);

builder.Services.AddDbContext<PortfolioDb>(o => o.UseSqlite(sqlite.ConnectionString));
builder.Services.Configure<SmtpOptions>(config.GetSection("Smtp"));
builder.Services.AddScoped<EmailNotifier>();
builder.Services.AddValidation();
builder.Services.AddProblemDetails();

builder.Services.AddCors(o => o.AddDefaultPolicy(p => p
    .WithOrigins(config.GetSection("AllowedOrigins").Get<string[]>() ?? [])
    .WithMethods("POST")
    .WithHeaders("Content-Type")));

builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    o.AddPolicy(ContactEndpoints.RateLimitPolicy, context => RateLimitPartition.GetFixedWindowLimiter(
        context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = config.GetValue("ContactRateLimit:Permits", 5),
            Window = TimeSpan.FromMinutes(config.GetValue("ContactRateLimit:WindowMinutes", 10))
        }));
});

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    scope.ServiceProvider.GetRequiredService<PortfolioDb>().Database.EnsureCreated();
}

app.UseExceptionHandler();
app.UseCors();
app.UseRateLimiter();

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));
app.MapContact();

app.Run();
