// Student Profile Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the profile page
    initializeProfilePage();
});

function initializeProfilePage() {
    // Set up password change form
    setupPasswordChangeForm();
    
    // Set up profile editing
    setupProfileEditing();
    
    // Set up toggle switches
    setupToggleSwitches();
}

function setupPasswordChangeForm() {
    const form = document.getElementById('passwordChangeForm');
    const currentPassword = document.getElementById('currentPassword');
    const newPassword = document.getElementById('newPassword');
    const confirmPassword = document.getElementById('confirmPassword');
    const saveBtn = document.getElementById('savePasswordBtn');
    const cancelBtn = document.getElementById('cancelBtn');

    // Password visibility toggles
    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const input = document.getElementById(targetId);
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            // Icon visibility is handled by CSS, no need to change text content
        });
    });

    // Real-time password validation
    newPassword.addEventListener('input', validateNewPassword);
    confirmPassword.addEventListener('input', validatePasswordMatch);
    
    // Form submission
    form.addEventListener('submit', handlePasswordChange);
    
    // Cancel button
    cancelBtn.addEventListener('click', resetPasswordForm);

    function validateNewPassword() {
        const password = newPassword.value;
        const requirements = {
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /\d/.test(password)
        };

        // Update requirement indicators
        Object.keys(requirements).forEach(req => {
            const element = document.getElementById(`${req}-req`);
            const check = element.querySelector('.check-icon');
            if (requirements[req]) {
                element.classList.add('valid');
                check.textContent = '✔';
            } else {
                element.classList.remove('valid');
                check.textContent = '✖';
            }
        });

        // Check if all requirements are met
        const allValid = Object.values(requirements).every(valid => valid);
        validatePasswordMatch();
        updateSaveButton();
    }

    function validatePasswordMatch() {
        const match = newPassword.value === confirmPassword.value && newPassword.value.length > 0;
        const matchElement = document.getElementById('passwordMatch');
        const check = matchElement.querySelector('.check-icon');
        
        if (match) {
            matchElement.classList.add('valid');
            check.textContent = '✔';
        } else {
            matchElement.classList.remove('valid');
            check.textContent = '✖';
        }
        
        updateSaveButton();
    }

    function updateSaveButton() {
        const passwordValid = newPassword.value.length >= 8 && 
                             /[A-Z]/.test(newPassword.value) && 
                             /[a-z]/.test(newPassword.value) && 
                             /\d/.test(newPassword.value);
        const passwordsMatch = newPassword.value === confirmPassword.value && newPassword.value.length > 0;
        const hasCurrentPassword = currentPassword.value.length > 0;
        
        saveBtn.disabled = !(passwordValid && passwordsMatch && hasCurrentPassword);
    }

    function handlePasswordChange(e) {
        e.preventDefault();
        
        // Simulate password change process
        const currentPwd = currentPassword.value;
        const newPwd = newPassword.value;
        const confirmPwd = confirmPassword.value;

        // Basic validation
        if (currentPwd.length === 0) {
            showMessage('Please enter your current password', 'error');
            return;
        }

        if (newPwd !== confirmPwd) {
            showMessage('New passwords do not match', 'error');
            return;
        }

        if (newPwd === currentPwd) {
            showMessage('New password must be different from current password', 'error');
            return;
        }

        // Simulate API call
        showMessage('Changing password...', 'info');
        
        setTimeout(() => {
            // Simulate success
            showMessage('Password changed successfully!', 'success');
            resetPasswordForm();
        }, 1500);
    }

    function resetPasswordForm() {
        form.reset();
        document.querySelectorAll('.requirement').forEach(req => {
            req.classList.remove('valid');
            req.querySelector('.check-icon').textContent = '✖';
        });
        document.getElementById('passwordMatch').classList.remove('valid');
        document.getElementById('passwordMatch').querySelector('.check-icon').textContent = '✖';
        saveBtn.disabled = true;
    }
}

function setupProfileEditing() {
    const editBtn = document.getElementById('editProfileBtn');
    const profileInputs = document.querySelectorAll('.profile-info input');
    let isEditing = false;

    editBtn.addEventListener('click', function() {
        isEditing = !isEditing;
        
        if (isEditing) {
            // Enable editing
            profileInputs.forEach(input => {
                input.removeAttribute('readonly');
                input.style.background = 'white';
                input.style.color = 'var(--text-primary)';
            });
            editBtn.textContent = 'Save';
            editBtn.style.background = 'var(--success-color)';
            editBtn.style.color = 'white';
        } else {
            // Save changes
            saveProfileChanges();
        }
    });

    function saveProfileChanges() {
        // Simulate saving profile changes
        showMessage('Profile updated successfully!', 'success');
        
        // Disable editing
        profileInputs.forEach(input => {
            input.setAttribute('readonly', true);
            input.style.background = '#f9fafb';
            input.style.color = 'var(--text-secondary)';
        });
        editBtn.textContent = 'Edit';
        editBtn.style.background = 'var(--primary-color)';
        editBtn.style.color = 'white';
    }
}

function setupToggleSwitches() {
    // Add event listeners to toggle switches
    document.querySelectorAll('.toggle-switch input').forEach(toggle => {
        toggle.addEventListener('change', function() {
            const settingName = this.closest('.setting-item').querySelector('h3').textContent;
            const isEnabled = this.checked;
            
            showMessage(`${settingName} ${isEnabled ? 'enabled' : 'disabled'}`, 'info');
        });
    });
}

function showMessage(message, type = 'info') {
    // Remove existing message
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    
    // Style the message
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;

    // Set background color based on type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    messageDiv.style.backgroundColor = colors[type] || colors.info;

    // Add to page
    document.body.appendChild(messageDiv);

    // Auto remove after 3 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 300);
        }
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
