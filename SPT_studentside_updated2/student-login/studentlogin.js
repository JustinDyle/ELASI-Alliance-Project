// Student Login Validation JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeLoginForm();
});

function initializeLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');
    const signinBtn = document.querySelector('.signin-btn');

    // Sample valid credentials (in a real app, this would be server-side validation)
    const validCredentials = [
        { email: 'john.doe@student.edu', password: 'password123' },
        { email: 'jane.smith@student.edu', password: 'student2024' },
        { email: 'mike.wilson@student.edu', password: 'welcome123' },
        { email: 'sarah.jones@student.edu', password: 'mypassword' },
        { email: 'admin@student.edu', password: 'admin123' }
    ];

    // Form submission handler
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // Clear previous error states
        clearErrorStates();
        hideErrorMessage();

        // Basic validation
        if (!email || !password) {
            showError('Please fill in all fields');
            return;
        }

        // Email format validation
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address');
            emailInput.classList.add('error');
            return;
        }

        // Show loading state
        setLoadingState(true);

        // Simulate API call delay
        setTimeout(() => {
            // Check credentials
            const isValid = validateCredentials(email, password, validCredentials);
            
            if (isValid) {
                // Success - redirect to dashboard
                showSuccess('Login successful! Redirecting...');
                setTimeout(() => {
                    window.location.href = '../student-dashboard/studentdashboard.html';
                }, 1000);
            } else {
                // Invalid credentials
                showError('Invalid username or password');
                setLoadingState(false);
            }
        }, 1000);
    });

    // Real-time validation
    emailInput.addEventListener('blur', function() {
        const email = this.value.trim();
        if (email && !isValidEmail(email)) {
            this.classList.add('error');
            showError('Please enter a valid email address');
        } else if (email && isValidEmail(email)) {
            this.classList.remove('error');
            this.classList.add('success');
            hideErrorMessage();
        }
    });

    passwordInput.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            this.classList.remove('error');
            hideErrorMessage();
        }
    });

    // Clear error states when user starts typing
    [emailInput, passwordInput].forEach(input => {
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                this.classList.remove('error');
                hideErrorMessage();
            }
        });
    });

    function validateCredentials(email, password, credentials) {
        return credentials.some(cred => 
            cred.email.toLowerCase() === email.toLowerCase() && 
            cred.password === password
        );
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'flex';
        errorMessage.classList.remove('success');
        errorMessage.style.animation = 'shake 0.5s ease-in-out';
    }

    function hideErrorMessage() {
        errorMessage.style.display = 'none';
        errorMessage.style.animation = '';
    }

    function showSuccess(message) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'flex';
        errorMessage.classList.add('success');
        errorMessage.style.animation = 'slideDown 0.3s ease-out';
    }

    function clearErrorStates() {
        [emailInput, passwordInput].forEach(input => {
            input.classList.remove('error', 'success');
        });
    }

    function setLoadingState(isLoading) {
        if (isLoading) {
            signinBtn.disabled = true;
            signinBtn.classList.add('loading');
            signinBtn.style.cursor = 'not-allowed';
        } else {
            signinBtn.disabled = false;
            signinBtn.classList.remove('loading');
            signinBtn.style.cursor = 'pointer';
        }
    }
}

// CSS animations are now in the external CSS file
