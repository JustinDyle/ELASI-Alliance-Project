using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using System.Security.Claims;
using StudentPerformanceTracker.WebApp.Models.Admin;
using StudentPerformanceTracker.Services.Authentication;

namespace StudentPerformanceTracker.WebApp.Controllers.Student
{
    /// <summary>
    /// Handles student login and logout functionality
    /// Route: /Student/Account/...
    /// </summary>
    [Route("Student/Account")]
    public class AccountController : Controller
    {
        private readonly IStudentAuthenticationService _authService;

        public AccountController(IStudentAuthenticationService authService)
        {
            _authService = authService;
        }

        /// <summary>
        /// GET: /Student/Account/Login
        /// Shows the student login page
        /// </summary>
        [HttpGet("Login")]
        public IActionResult Login()
        {
            // If user is already logged in, redirect to dashboard
            if (User.Identity?.IsAuthenticated == true && User.IsInRole("Student"))
            {
                return RedirectToAction("Index", "Dashboard");
            }

            // Show the login page from Views/Student/Login.cshtml
            return View("~/Views/Student/Login.cshtml");
        }

        /// <summary>
        /// POST: /Student/Account/Login
        /// Processes the student login form
        /// </summary>
        [HttpPost("Login")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Login(LoginViewModel model)
        {
            if (!ModelState.IsValid)
            {
                return View("~/Views/Student/Login.cshtml", model);
            }

            // Authenticate student using email and password
            var student = await _authService.AuthenticateStudentAsync(model.Username, model.Password);

            if (student == null)
            {
                ModelState.AddModelError(string.Empty, "Invalid email or password.");
                return View("~/Views/Student/Login.cshtml", model);
            }

            // Update last login timestamp
            await _authService.UpdateLastLoginAsync(student.StudentId);

            // Create claims for authentication
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, student.StudentId.ToString()),
                new Claim(ClaimTypes.Name, student.FullName),
                new Claim(ClaimTypes.Email, student.Email ?? string.Empty),
                new Claim("FullName", student.FullName),
                new Claim(ClaimTypes.Role, "Student")
            };

            var claimsIdentity = new ClaimsIdentity(claims, "StudentCookie");
            var claimsPrincipal = new ClaimsPrincipal(claimsIdentity);

            // Configure authentication properties
            var authProperties = new AuthenticationProperties
            {
                IsPersistent = model.RememberMe,
                ExpiresUtc = model.RememberMe
                    ? DateTimeOffset.UtcNow.AddDays(30)
                    : DateTimeOffset.UtcNow.AddHours(2)
            };

            // Sign in the student using StudentCookie scheme
            await HttpContext.SignInAsync(
                "StudentCookie",
                claimsPrincipal,
                authProperties);

            // Redirect to student dashboard
            return RedirectToAction("Index", "Dashboard");
        }

        /// <summary>
        /// POST: /Student/Account/Logout
        /// Logs out the student
        /// </summary>
        [HttpPost("Logout")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync("StudentCookie");
            return RedirectToAction("Login");
        }
    }
}

