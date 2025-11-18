using StudentPerformanceTracker.Data.Context;
using StudentPerformanceTracker.Data.Entities.AdminManagement;
using Microsoft.EntityFrameworkCore;

namespace StudentPerformanceTracker.Services.Authentication
{
    /// <summary>
    /// Interface for student authentication operations
    /// </summary>
    public interface IStudentAuthenticationService
    {
        /// <summary>
        /// Authenticates a student with email and password
        /// </summary>
        /// <param name="email">Email address to authenticate</param>
        /// <param name="password">Plain text password</param>
        /// <returns>Student object if authentication succeeds, null if it fails</returns>
        Task<StudentManagement?> AuthenticateStudentAsync(string email, string password);

        /// <summary>
        /// Updates the last login timestamp for a student
        /// </summary>
        /// <param name="studentId">ID of the student who just logged in</param>
        Task UpdateLastLoginAsync(int studentId);
    }

    /// <summary>
    /// Service that handles student authentication logic
    /// </summary>
    public class StudentAuthenticationService : IStudentAuthenticationService
    {
        private readonly ApplicationDbContext _context;
        private readonly IPasswordService _passwordService;

        public StudentAuthenticationService(
            ApplicationDbContext context,
            IPasswordService passwordService)
        {
            _context = context;
            _passwordService = passwordService;
        }

        /// <summary>
        /// Authenticates a student by checking email and password
        /// </summary>
        public async Task<StudentManagement?> AuthenticateStudentAsync(string email, string password)
        {
            // Find student by email and check if active
            var student = await _context.Students
                .FirstOrDefaultAsync(s => s.Email == email && s.IsActive);

            // If student not found, return null
            if (student == null)
            {
                return null;
            }

            // If student has no password hash, they haven't set up their account yet
            if (string.IsNullOrEmpty(student.PasswordHash))
            {
                return null;
            }

            // Verify the password against the stored hash
            bool isPasswordValid = _passwordService.VerifyPassword(password, student.PasswordHash);

            // If password doesn't match, return null
            if (!isPasswordValid)
            {
                return null;
            }

            // Authentication succeeded! Return the student object
            return student;
        }

        /// <summary>
        /// Updates the LastLoginAt timestamp when student successfully logs in
        /// </summary>
        public async Task UpdateLastLoginAsync(int studentId)
        {
            var student = await _context.Students.FindAsync(studentId);

            if (student != null)
            {
                student.LastLoginAt = DateTime.UtcNow;
                await _context.SaveChangesAsync();
            }
        }
    }
}

