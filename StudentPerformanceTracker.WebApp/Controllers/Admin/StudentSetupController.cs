using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentPerformanceTracker.Data.Context;
using StudentPerformanceTracker.Services.Authentication;

namespace StudentPerformanceTracker.WebApp.Controllers.Admin
{
    /// <summary>
    /// Helper controller to set up student email and password
    /// This is a temporary utility - remove or secure this in production
    /// </summary>
    [Authorize(Roles = "Admin")]
    [Route("Admin/StudentSetup")]
    public class StudentSetupController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly IPasswordService _passwordService;

        public StudentSetupController(ApplicationDbContext context, IPasswordService passwordService)
        {
            _context = context;
            _passwordService = passwordService;
        }

        /// <summary>
        /// GET: /Admin/StudentSetup
        /// Shows a simple form to set student email and password
        /// </summary>
        [HttpGet("")]
        public async Task<IActionResult> Index()
        {
            var students = await _context.Students
                .OrderBy(s => s.LastName)
                .ThenBy(s => s.FirstName)
                .Select(s => new
                {
                    s.StudentId,
                    s.FullName,
                    s.Email,
                    HasPassword = !string.IsNullOrEmpty(s.PasswordHash)
                })
                .ToListAsync();

            return View("~/Views/Admin/StudentSetup/Index.cshtml", students);
        }

        /// <summary>
        /// POST: /Admin/StudentSetup/SetPassword
        /// Sets email and password for a student
        /// </summary>
        [HttpPost("SetPassword")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> SetPassword(int studentId, string email, string password)
        {
            if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password))
            {
                TempData["Error"] = "Email and password are required.";
                return RedirectToAction("Index");
            }

            var student = await _context.Students.FindAsync(studentId);
            if (student == null)
            {
                TempData["Error"] = "Student not found.";
                return RedirectToAction("Index");
            }

            // Check if email is already taken by another student
            var emailExists = await _context.Students
                .AnyAsync(s => s.Email == email && s.StudentId != studentId);

            if (emailExists)
            {
                TempData["Error"] = "Email is already taken by another student.";
                return RedirectToAction("Index");
            }

            // Set email and hash password
            student.Email = email;
            student.PasswordHash = _passwordService.HashPassword(password);
            student.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();

            TempData["Success"] = $"Password set successfully for {student.FullName}.";
            return RedirectToAction("Index");
        }
    }
}

