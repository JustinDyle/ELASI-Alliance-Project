// Student Login Validation JavaScript - Updated for ASP.NET Core

document.addEventListener('DOMContentLoaded', function() {
    initializeLoginForm();
});

function initializeLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');
    const signinBtn = document.querySelector('.signin-btn');

    if (!loginForm) return;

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

        // Submit form to backend
        const formData = new FormData(loginForm);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });

        // Get anti-forgery token
        const token = document.querySelector('input[name="__RequestVerificationToken"]')?.value;
        
        fetch(loginForm.action, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'RequestVerificationToken': token || ''
            },
            body: new URLSearchParams(formObject).toString()
        })
        .then(response => {
            if (response.redirected) {
                // Success - redirect
                showSuccess('Login successful! Redirecting...');
                setTimeout(() => {
                    window.location.href = response.url;
                }, 1000);
            } else {
                return response.text();
            }
        })
        .then(html => {
            if (html) {
                // Parse error from response
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');
                const errorText = doc.querySelector('.field-validation-error')?.textContent || 
                                 doc.querySelector('.error-message')?.textContent ||
                                 'Invalid email or password';
                showError(errorText);
                setLoadingState(false);
            }
        })
        .catch(error => {
            console.error('Login error:', error);
            showError('An error occurred. Please try again.');
            setLoadingState(false);
        });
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

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showError(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'flex';
            errorMessage.classList.remove('success');
            errorMessage.style.animation = 'shake 0.5s ease-in-out';
        }
    }

    function hideErrorMessage() {
        if (errorMessage) {
            errorMessage.style.display = 'none';
            errorMessage.style.animation = '';
        }
    }

    function showSuccess(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'flex';
            errorMessage.classList.add('success');
            errorMessage.style.animation = 'slideDown 0.3s ease-out';
        }
    }

    function clearErrorStates() {
        [emailInput, passwordInput].forEach(input => {
            input.classList.remove('error', 'success');
        });
    }

    function setLoadingState(isLoading) {
        if (signinBtn) {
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
}

