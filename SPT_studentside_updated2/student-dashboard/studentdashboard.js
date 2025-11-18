// Student Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    setupProfileOverlay();
    setupActiveNavigation();
    setupFeedbackModal();
}

function setupProfileOverlay() {
    const profileToggle = document.getElementById('profileToggle');
    const profileOverlay = document.getElementById('profileOverlay');
    const overlayBackdrop = document.getElementById('overlayBackdrop');
    const closeOverlay = document.getElementById('closeOverlay');

    // Open overlay when profile icon is clicked
    profileToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        openOverlay();
    });

    // Close overlay when backdrop is clicked
    overlayBackdrop.addEventListener('click', function() {
        closeOverlayFunction();
    });

    // Close overlay when close button is clicked
    closeOverlay.addEventListener('click', function() {
        closeOverlayFunction();
    });

    // Close overlay when clicking outside the dropdown
    profileOverlay.addEventListener('click', function(e) {
        if (e.target === profileOverlay) {
            closeOverlayFunction();
        }
    });

    // Close overlay with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && profileOverlay.classList.contains('active')) {
            closeOverlayFunction();
        }
    });

    function openOverlay() {
        profileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Add animation delay for smooth transition
        setTimeout(() => {
            profileOverlay.style.display = 'flex';
        }, 10);
    }

    function closeOverlayFunction() {
        profileOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
        
        // Hide overlay after animation completes
        setTimeout(() => {
            if (!profileOverlay.classList.contains('active')) {
                profileOverlay.style.display = 'none';
            }
        }, 300);
    }
}

function setupActiveNavigation() {
    // Get current page path
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop();
    
    // Remove active class from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class based on current page
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href) {
            const itemPage = href.split('/').pop();
            if (itemPage === currentPage || 
                (currentPage === 'studentdashboard.html' && itemPage === 'studentdashboard.html') ||
                (currentPage === '' && itemPage === 'studentdashboard.html')) {
                item.classList.add('active');
            }
        }
    });
}

// Add smooth transitions for nav items
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(4px)';
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateX(0)';
            }
        });
    });
});

function setupFeedbackModal() {
    const feedbackBubbles = document.querySelectorAll('.feedback-bubble');
    const feedbackOverlay = document.getElementById('feedbackOverlay');
    const feedbackBackdrop = document.getElementById('feedbackBackdrop');
    const feedbackCloseBtn = document.getElementById('feedbackCloseBtn');
    const feedbackSubject = document.getElementById('feedbackSubject');
    const feedbackText = document.getElementById('feedbackText');

    if (!feedbackOverlay || !feedbackBubbles.length) return;

    // Open feedback modal when bubble is clicked
    feedbackBubbles.forEach(bubble => {
        bubble.addEventListener('click', function(e) {
            e.stopPropagation();
            const subject = this.getAttribute('data-subject');
            const feedback = this.getAttribute('data-feedback');
            
            if (subject && feedback) {
                feedbackSubject.textContent = subject + ' - Feedback';
                feedbackText.textContent = feedback;
                openFeedbackModal();
            }
        });
    });

    // Close modal when backdrop is clicked
    if (feedbackBackdrop) {
        feedbackBackdrop.addEventListener('click', function() {
            closeFeedbackModal();
        });
    }

    // Close modal when close button is clicked
    if (feedbackCloseBtn) {
        feedbackCloseBtn.addEventListener('click', function() {
            closeFeedbackModal();
        });
    }

    // Close modal when clicking outside the modal
    feedbackOverlay.addEventListener('click', function(e) {
        if (e.target === feedbackOverlay) {
            closeFeedbackModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && feedbackOverlay.classList.contains('active')) {
            closeFeedbackModal();
        }
    });

    function openFeedbackModal() {
        feedbackOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Add animation delay for smooth transition
        setTimeout(() => {
            feedbackOverlay.style.display = 'flex';
        }, 10);
    }

    function closeFeedbackModal() {
        feedbackOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
        
        // Hide overlay after animation completes
        setTimeout(() => {
            if (!feedbackOverlay.classList.contains('active')) {
                feedbackOverlay.style.display = 'none';
            }
        }, 300);
    }
}
