using AutoMapper;
using Institute.API.DTOs;
using Institute.API.Helpers;
using Institute.Application.Configurations;
using Institute.Application.Interfaces;
using Institute.Application.Interfaces.IService;
using Institute.Application.Security;
using Institute.Application.Services;
using Institute.Domain.Entities;
using Institute.Infrastructure;
using Institute.Infrastructure.Repositories;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Linq;
using System.Security.Claims;
using System.Threading.RateLimiting;
using System.Text;
using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);
builder.Configuration.AddEnvironmentVariables();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddControllers(options =>
{
    options.Conventions.Add(new RequireAuthForAdminControllersConvention());
    options.Filters.Add<AdminActivityFilter>();
})
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
    });
builder.Services.AddRateLimiter(options =>
{
    // Per user (not one shared window for the whole site)
    options.AddPolicy("CheckoutLimit", ctx => RateLimitPartition.GetFixedWindowLimiter(
        ctx.User.FindFirst(ClaimTypes.NameIdentifier)?.Value
            ?? ctx.User.FindFirst("sub")?.Value
            ?? ctx.Connection.RemoteIpAddress?.ToString() ?? "anon",
        _ => new FixedWindowRateLimiterOptions { PermitLimit = 3, Window = TimeSpan.FromMinutes(1) }));
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.AddSecurityDefinition("Bearer", new Microsoft.OpenApi.Models.OpenApiSecurityScheme
    {
        Name = "Authorization",
        Type = Microsoft.OpenApi.Models.SecuritySchemeType.Http,
        Scheme = "Bearer",
        BearerFormat = "JWT",
        In = Microsoft.OpenApi.Models.ParameterLocation.Header,
        Description = "أدخل الـ JWT token هنا"
    });

    c.AddSecurityRequirement(new Microsoft.OpenApi.Models.OpenApiSecurityRequirement
    {
        {
            new Microsoft.OpenApi.Models.OpenApiSecurityScheme
            {
                Reference = new Microsoft.OpenApi.Models.OpenApiReference
                {
                    Type = Microsoft.OpenApi.Models.ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });
});

#region (CORS)
var allowedOrigins = new List<string>
{
    "https://acwebsite-icmet-test.azurewebsites.net",
    "https://icmet-a3bvdmgua9akf7c5.westeurope-01.azurewebsites.net",
    "https://icemt.arabcont.com"
};

// Local frontend is only allowed when running in Development
if (builder.Environment.IsDevelopment())
{
    allowedOrigins.Add("http://localhost:5173");
    allowedOrigins.Add("https://localhost:5173");
}

builder.Services.AddCors(options =>
{
    options.AddPolicy("AppCors", policy => policy
        .WithOrigins(allowedOrigins.ToArray())
        .AllowAnyHeader()
        .AllowAnyMethod());
});
#endregion

#region (Dependency Injection)
builder.Services.Configure<AzureStorageSettings>(
    builder.Configuration.GetSection("AzureStorage"));
builder.Services.AddScoped(typeof(IRepository<>), typeof(BaseRepository<>));
builder.Services.AddScoped(typeof(IReadOnlyService<>), typeof(ReadOnlyService<>));
builder.Services.AddScoped<ICategoryService, CategoryService>();
builder.Services.AddScoped<NewsPictureUrlResolver<NewsListDto>>();
builder.Services.AddScoped<NewsPictureUrlResolver<NewsDetailsDto>>();
builder.Services.AddScoped<INewsService, NewsService>();

builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ICurrentUserService, CurrentUserService>();
builder.Services.AddScoped<ILecturerService, LecturerService>();
builder.Services.AddScoped<ITeamService, TeamService>();
builder.Services.AddScoped<IAdminActivityService, AdminActivityService>();
builder.Services.AddScoped<ICertificationService, CertificationService>();
builder.Services.AddHttpClient<ClerkService>();
builder.Services.AddScoped(typeof(IClerkService), typeof(ClerkService));
builder.Services.AddScoped<ICheckoutService, CheckoutService>();
builder.Services.AddScoped<ICartService, CartService>();
builder.Services.AddScoped<IBookService, BookService>();
builder.Services.AddScoped<IBooksTypeService, BooksTypeService>();
builder.Services.AddScoped<IAdminService, AdminService>();
builder.Services.AddScoped<IPlanworkService, PlanworkService>();
builder.Services.AddScoped<IPlanFileService, PlanFileService>();
builder.Services.AddScoped<IPlanAccessService, PlanAccessService>();
builder.Services.AddSingleton<IBlobStorage, BlobStorage>();
builder.Services.AddScoped<IRefundNotificationService, RefundNotificationService>();
builder.Services.AddScoped<IAuthorizationHandler, PermissionHandler>();
builder.Services.AddScoped<IPermissionService, PermissionService>();
builder.Services.AddScoped<IUserPermissionService, UserPermissionService>();
builder.Services.AddScoped<BankPaymentService>();

// Fawry
builder.Services.Configure<FawrySettings>(builder.Configuration.GetSection("Fawry"));
builder.Services.AddHttpClient(FawryPaymentService.HttpClientName, client =>
{
    client.Timeout = TimeSpan.FromSeconds(30);
    client.DefaultRequestHeaders.UserAgent.ParseAdd("ICEMT-Website/1.0");
    client.DefaultRequestHeaders.Accept.ParseAdd("application/json");
});
builder.Services.AddScoped<FawryPaymentService>();
builder.Services.AddScoped<FawryPaymentProcessor>();
builder.Services.AddHostedService<FawryReconciliationService>();

builder.Services.AddScoped<IRefundService, RefundService>();
builder.Services.AddScoped<IProtocolService, ProtocolService>();
builder.Services.AddScoped<IFinancialReportService, FinancialReportService>();
builder.Services.AddScoped<IAuthorizationHandler, ManagerAuthorizationHandler>();
builder.Services.AddScoped<IAuthorizationHandler, AnyPermissionHandler>();
builder.Services.AddScoped<ICustomerService, CustomerService>();
builder.Services.Configure<PaymentSettings>(builder.Configuration.GetSection("PaymentSettings"));
builder.Services.AddScoped<IGalleryService, GalleryService>();
//Document Service 
builder.Services.AddScoped<ISiteDocumentService, SiteDocumentService>();

// Rounds
builder.Services.Configure<RoundsOptions>(builder.Configuration.GetSection("Rounds"));
builder.Services.AddScoped<IRoundSelectionService, RoundSelectionService>();
builder.Services.AddScoped<IPlanworkRoundService, PlanworkRoundService>();

// Email notifications
builder.Services.Configure<EmailSettings>(builder.Configuration.GetSection("Email"));
builder.Services.AddScoped<IEmailService, SmtpEmailService>();
builder.Services.AddScoped<IOrderNotificationService, OrderNotificationService>();

builder.Services.AddHttpClient("BankClient", client =>
{
    var paymentSettings = builder.Configuration
        .GetSection("PaymentSettings")
        .Get<PaymentSettings>()
        ?? throw new InvalidOperationException("PaymentSettings section not found.");

    client.BaseAddress = new Uri(paymentSettings.BaseUrl);
    client.Timeout = TimeSpan.FromSeconds(30);
    client.DefaultRequestHeaders.Add("Accept", "application/json");

    var authValue = Convert.ToBase64String(
        Encoding.ASCII.GetBytes(
            $"merchant.{paymentSettings.MerchantId}:{paymentSettings.ApiPassword}"));

    client.DefaultRequestHeaders.Authorization =
        new System.Net.Http.Headers.AuthenticationHeaderValue("Basic", authValue);
});
#endregion

#region (Authentication And Authorization)
var clerkAuthority = builder.Configuration["Clerk:Authority"]?.TrimEnd('/');
if (string.IsNullOrWhiteSpace(clerkAuthority))
{
    // Without the authority no token can be validated, so fail fast with a clear message
    throw new InvalidOperationException(
        "Clerk:Authority is not configured. Set it in App Settings as 'Clerk__Authority'.");
}
var jwksUrl = $"{clerkAuthority}/.well-known/jwks.json";

List<SecurityKey> clerkSigningKeys = new();
using (var startupHttpClient = new HttpClient { Timeout = TimeSpan.FromSeconds(30) })
{
    for (int attempt = 1; attempt <= 3; attempt++)
    {
        try
        {
            var json = await startupHttpClient.GetStringAsync(jwksUrl);
            var jwks = new Microsoft.IdentityModel.Tokens.JsonWebKeySet(json);
            clerkSigningKeys = jwks.GetSigningKeys().ToList();
            Console.WriteLine($"✅ Clerk JWKS fetched manually, {clerkSigningKeys.Count} key(s) loaded (attempt {attempt})");
            break;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"❌ Attempt {attempt} to fetch Clerk JWKS failed: {ex}");
            if (attempt < 3) await Task.Delay(1000 * attempt);
        }
    }
}

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.RequireHttpsMetadata = true;
        options.MapInboundClaims = false;

        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = false,
            ValidateAudience = false,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            NameClaimType = "sub",
            IssuerSigningKeys = clerkSigningKeys,
            IssuerSigningKeyResolver = (token, securityToken, kid, validationParameters) =>
            {
                if (clerkSigningKeys.Any(k => k.KeyId == kid))
                    return clerkSigningKeys.Where(k => k.KeyId == kid);

                try
                {
                    using var client = new HttpClient { Timeout = TimeSpan.FromSeconds(10) };
                    var json = client.GetStringAsync(jwksUrl).GetAwaiter().GetResult();
                    var jwks = new Microsoft.IdentityModel.Tokens.JsonWebKeySet(json);
                    clerkSigningKeys = jwks.GetSigningKeys().ToList();
                    return clerkSigningKeys.Where(k => k.KeyId == kid);
                }
                catch
                {
                    return clerkSigningKeys;
                }
            }
        };

        options.Events = new JwtBearerEvents
        {
            OnAuthenticationFailed = context =>
            {
                Console.WriteLine("❌ AUTH FAILED: " + context.Exception);
                return Task.CompletedTask;
            },
            OnChallenge = context =>
            {
                context.HandleResponse();
                context.Response.StatusCode = 401;
                context.Response.ContentType = "application/json";
                return context.Response.WriteAsJsonAsync(new
                {
                    error = context.Error,
                    errorDescription = context.ErrorDescription
                });
            }
        };
    });


builder.Services.AddAuthorization(options =>
{
    // Permissions matching SettingsTab.jsx
    // (PlanFiles and PlanEmails are defined separately below, so they also accept the full Workplan permission)
    var permissionNames = new[]
    {
        "Users",
        "ActivityLog",
        "Courses",
        "Attendance",
        "Certificates",
        "Refunds",
        "Finance",
        "Lecturers",
        "News",
        "Books",
        "Workplan",
        "Settings",
        "Protocols",
        "Team",                                      // ← new
        "Certificates and Letters of Appreciation",  // ← new
        "Customers"  ,                                // ← new
        "Gallery"
    };

    foreach (var permissionName in permissionNames)
    {
        options.AddPolicy(permissionName, policy =>
        {
            policy.RequireAuthenticatedUser();
            policy.AddRequirements(
                new PermissionRequirement(permissionName));
        });
    }

    // Plan files / emails: the specific permission OR the full Workplan permission
    options.AddPolicy("PlanFiles", p =>
    {
        p.RequireAuthenticatedUser();
        p.AddRequirements(new AnyPermissionRequirement("PlanFiles", "Workplan"));
    });
    options.AddPolicy("PlanEmails", p =>
    {
        p.RequireAuthenticatedUser();
        p.AddRequirements(new AnyPermissionRequirement("PlanEmails", "Workplan"));
    });

    // Manager-only operations
    options.AddPolicy("ManagerOnly", policy =>
    {
        policy.RequireAuthenticatedUser();
        policy.AddRequirements(new ManagerRequirement());
    });
    // Allow users with any Planwork-related permission to load the course tree/details
    options.AddPolicy("PlanworkAny", policy =>
    {
        policy.RequireAuthenticatedUser();
        policy.AddRequirements(
            new AnyPermissionRequirement(
                "Workplan",
                "PlanFiles",
                "PlanEmails"
            ));
    });
});

#endregion

builder.Services.AddAutoMapper(cfg =>
{
    cfg.AddProfile<MappingProfiles>();
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseStaticFiles();
app.UseHttpsRedirection();
app.UseRouting();
app.UseCors("AppCors");
app.UseAuthentication();
app.UseAuthorization();
app.UseRateLimiter();

app.MapControllers();

// Gives the frontend its Clerk publishable key at runtime (from App Settings),
// so the same build works on production (pk_live) and the test slot (pk_test).
app.MapGet("/api/config", (HttpContext context, IConfiguration config) =>
{
    var key = config["Clerk:PublishableKey"];
    if (string.IsNullOrWhiteSpace(key))
        return Results.Problem("Clerk:PublishableKey is not configured.");

    context.Response.Headers.CacheControl = "no-store";
    return Results.Ok(new { clerkPublishableKey = key });
}).AllowAnonymous();

// Serve the prerendered page for a route if it exists
// (/pmi -> wwwroot/pmi/index.html or wwwroot/pmi.html), otherwise the SPA shell.
app.MapFallback(async context =>
{
    var env = context.RequestServices.GetRequiredService<IWebHostEnvironment>();
    var route = (context.Request.Path.Value ?? "").Trim('/');

    // unknown API routes should be a real 404, not the HTML page
    if (route.StartsWith("api/", StringComparison.OrdinalIgnoreCase))
    {
        context.Response.StatusCode = StatusCodes.Status404NotFound;
        return;
    }

    var candidates = route.Length == 0
        ? new[] { "index.html" }
        : new[] { $"{route}/index.html", $"{route}.html", "index.html" };

    foreach (var candidate in candidates)
    {
        var file = env.WebRootFileProvider.GetFileInfo(candidate);
        if (file.Exists)
        {
            context.Response.ContentType = "text/html; charset=utf-8";
            context.Response.Headers.CacheControl = "no-cache";
            await context.Response.SendFileAsync(file);
            return;
        }
    }

    context.Response.StatusCode = StatusCodes.Status404NotFound;
});

app.Run();