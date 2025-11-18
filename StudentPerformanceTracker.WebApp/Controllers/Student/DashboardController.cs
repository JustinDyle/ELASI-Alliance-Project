using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StudentPerformanceTracker.Services.Students;
using StudentPerformanceTracker.Services.Curriculum;

namespace StudentPerformanceTracker.WebApp.Controllers.Student
{
    /// <summary>
    /// Student dashboard controller
    /// Route: /Student/Dashboard/...
    /// </summary>
    [Authorize(AuthenticationSchemes = "StudentCookie", Roles = "Student")]
    [Route("Student/Dashboard")]
    public class DashboardController : Controller
    {
        private readonly IStudentService _studentService;
        private readonly ICurriculumService _curriculumService;

        public DashboardController(IStudentService studentService, ICurriculumService curriculumService)
        {
            _studentService = studentService;
            _curriculumService = curriculumService;
        }

        /// <summary>
        /// GET: /Student/Dashboard or /Student/Dashboard/Index
        /// Shows the student dashboard
        /// </summary>
        [HttpGet("")]
        [HttpGet("Index")]
        public async Task<IActionResult> Index()
        {
            // Get the student ID from claims
            var studentIdClaim = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(studentIdClaim) || !int.TryParse(studentIdClaim, out int studentId))
            {
                return RedirectToAction("Login", "Account");
            }

            // Get student information
            var student = await _studentService.GetStudentByIdAsync(studentId);
            if (student == null)
            {
                return RedirectToAction("Login", "Account");
            }

            // Get student's curriculums (enrolled programs)
            var curriculums = await _curriculumService.GetCurriculumsByStudentIdAsync(studentId);

            ViewData["Student"] = student;
            ViewData["Curriculums"] = curriculums;
            ViewData["FullName"] = student.FullName;
            ViewData["Email"] = student.Email;

            // Show the dashboard view from Views/Student/Dashboard/Index.cshtml
            return View("~/Views/Student/Dashboard/Index.cshtml");
        }
    }
}

