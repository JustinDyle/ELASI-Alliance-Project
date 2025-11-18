🗄️ StudentPerformanceTracker.Data - Database Layer
What it does: Manages all database-related code - entities (tables), relationships, and database connection.
Key Components:
1. Entities/ - Database Tables (Models)

Admin.cs - Administrator accounts table
AdminManagement/ folder:

TeacherManagement.cs - Teachers in the system
StudentManagement.cs - Students in the system
SubjectManagement.cs - Courses/subjects
CurriculumManagement.cs - Programs that combine subjects, teachers, and students
TeacherSubject.cs - Links teachers to subjects (many-to-many)
CurriculumSubject.cs - Links subjects to curriculums with assigned teachers
CurriculumStudent.cs - Enrolls students in curriculums



2. Auditing/

AuditLog.cs - Tracks who did what and when (Create, Update, Delete actions)

3. Context/

ApplicationDbContext.cs - The bridge to your database

Defines all tables (DbSet)
Configures relationships (OnModelCreating)
Sets up indexes for performance
Seeds default admin account



How it works:
Entity Classes → DbContext → SQLite Database
(C# Objects)     (Translator)   (Actual Data Storage)

🔧 StudentPerformanceTracker.Services - Business Logic Layer
What it does: Contains all the business logic and operations. Controllers call these services instead of directly accessing the database.
Key Services:
1. Authentication/

PasswordService.cs - Hashes and verifies passwords using BCrypt
AuthenticationService.cs - Validates admin login credentials

2. Teachers/TeacherService.cs

Create, Read, Update, Delete teachers
Assign subjects to teachers
Check username uniqueness

3. Subject/SubjectService.cs

Manage subjects/courses
Validate subject codes

4. Students/StudentService.cs

CRUD operations for students

5. Curriculum/CurriculumService.cs

Create programs with subjects, teachers, and students
Manage curriculum assignments

6. Auditing/AuditService.cs

Logs all important actions for accountability

How it works:
Controller → Service → DbContext → Database
(User Request) (Business Logic) (Data Access) (Storage)

🌐 StudentPerformanceTracker.WebApp - Presentation Layer
What it does: The user-facing application (website) that admins interact with.
1. Controllers/ - Handle HTTP Requests
Admin Controllers:

AccountController.cs - Login/Logout
DashboardController.cs - Admin home page
TeacherController.cs - Manage teachers
SubjectController.cs - Manage subjects
StudentController.cs - Manage students
CurriculumController.cs - Manage programs
SetupController.cs - Initial admin setup

How Controllers Work:
User clicks button → Route → Controller Action → Service → Database
                                    ↓
                            View (HTML Page) ← ViewModel
2. Models/ - View Models
Transfer data between Controllers and Views:

LoginViewModel.cs - Login form data
TeacherViewModel.cs - Teacher form data
StudentViewModel.cs - Student form data
SubjectViewModel.cs - Subject form data
CurriculumViewModel.cs - Curriculum form data

3. Validation/ - Custom Validation Rules

FutureDateAttribute.cs - Ensures dates aren't in the future
MinimumAgeAttribute.cs - Validates minimum age (e.g., 18+ for teachers)
AcademicYearFormatAttribute.cs - Validates year format (2024-2025)

4. Middleware/ - Request Pipeline

SecurityHeadersMiddleware.cs - Adds security headers to prevent attacks
ExceptionHandlingMiddleware.cs - Catches and logs all errors globally

5. Helpers/

InputSanitizer.cs - Prevents XSS attacks by cleaning user input

6. Exceptions/

CustomExceptions.cs - Defines custom error types (NotFoundException, etc.)

7. Program.cs - Application Entry Point
Configures everything:

Database connection
Authentication (cookies)
Services registration (Dependency Injection)
Logging (Serilog)
Middleware pipeline
Route configuration


🧪 StudentPerformanceTracker.Tests - Testing Layer
What it does: Automated tests to ensure code works correctly.
Test Files:

PasswordServiceTests.cs - Tests password hashing/verification
TeacherServiceTests.cs - Tests teacher CRUD operations
TestBase.cs - Provides in-memory database for testing

How Testing Works:
1. Create in-memory database
2. Run service method
3. Assert expected result
4. Clean up

🔄 Complete Process Flow
Example: Admin Creates a Teacher
1. USER ACTION
   └─> Admin fills out teacher form and clicks "Create"

2. HTTP REQUEST
   └─> POST /Admin/Teachers/Create

3. CONTROLLER (TeachersController.cs)
   └─> Validates form data (ModelState)
   └─> Checks username uniqueness
   └─> Validates profile picture
   └─> If valid, calls TeacherService

4. SERVICE LAYER (TeacherService.cs)
   └─> Hashes password (PasswordService)
   └─> Calculates age
   └─> Creates TeacherManagement entity
   └─> Saves to database via DbContext
   └─> Assigns subjects (TeacherSubject records)

5. AUDIT LOGGING (AuditService.cs)
   └─> Records "Create Teacher" action with details

6. DATABASE (ApplicationDbContext)
   └─> Saves data to SQLite database
   └─> Returns saved entity with generated ID

7. RESPONSE
   └─> Controller sets success message
   └─> Redirects to teacher list page

8. VIEW
   └─> Displays updated teacher list with new teacher

🏗️ Architecture Pattern: Clean Architecture
Your project follows a layered architecture:
┌─────────────────────────────────────┐
│   Presentation Layer (WebApp)       │ ← User Interface
│   Controllers, Views, ViewModels    │
├─────────────────────────────────────┤
│   Business Logic Layer (Services)   │ ← Business Rules
│   Authentication, CRUD Operations   │
├─────────────────────────────────────┤
│   Data Access Layer (Data)          │ ← Database
│   Entities, DbContext               │
└─────────────────────────────────────┘
Benefits:

✅ Separation of Concerns - Each layer has one job
✅ Testability - Can test business logic without UI
✅ Maintainability - Easy to find and fix bugs
✅ Scalability - Easy to add new features


🔐 Security Features

Password Security - BCrypt hashing (never stores plain text)
Authentication - Cookie-based login with sliding expiration
Authorization - Role-based access control ([Authorize(Roles = "Admin")])
Input Validation - Server-side validation + custom attributes
XSS Prevention - InputSanitizer cleans user input
Security Headers - Prevents clickjacking, XSS attacks
Audit Logging - Tracks all admin actions
Rate Limiting - Prevents brute force attacks
HTTPS Enforcement - Secure connections only


📊 Database Relationships
Admin (standalone)

Teacher ←→ TeacherSubject ←→ Subject
   ↓
CurriculumSubject → Curriculum ← CurriculumStudent
   ↓                                    ↓
Subject                              Student

AuditLog (tracks changes to all entities)
Key Relationships:

Teachers can teach multiple subjects (many-to-many)
Curriculums contain subjects with assigned teachers
Students enroll in curriculums
Everything is audited

"# ELASI-Alliance-Project" 
