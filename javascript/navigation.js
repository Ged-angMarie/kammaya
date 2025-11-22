/**
 * this is for page navigations bc wala pang authentication sa buong project na to
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('navigation.js loaded!');
    
    // Debug: Check if nav buttons exist
    const navButtons = document.querySelectorAll('.nav-btn');
    console.log('Found nav buttons:', navButtons.length);
    
    navButtons.forEach(button => {
        console.log('Button:', button.textContent.trim(), 'data-page:', button.getAttribute('data-page'));
    });
    
    // Initialize user type selection if on registration page
    const userTypeButtons = document.querySelectorAll('.user-type-btn');
    if (userTypeButtons.length > 0) {
        console.log('Initializing user type selection...');
        initUserTypeSelection();
    }
    
    //from index.html to registration.html
    const registerLink = document.getElementById('registerLink');
    if (registerLink) {
        registerLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'registration.html';
        });
    }
    
    //from registration.html to index.html
    const loginLink = document.getElementById('loginLink');
    if (loginLink) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'index.html';
        });
    }
    
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    const loginButton = document.querySelector('.login-button');
    if (loginButton && !loginButton.closest('#registerForm')) {
        loginButton.addEventListener('click', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    //from registration.html to index.html (after registration)
    const registerButton = document.querySelector('#registerForm .login-button');
    if (registerButton) {
        registerButton.addEventListener('click', function(e) {
            e.preventDefault();
            handleRegistration();
        });
    }
});

// User type selection functionality
function initUserTypeSelection() {
    const userTypeButtons = document.querySelectorAll('.user-type-btn');
    const userTypeInput = document.getElementById('userType');
    
    console.log('User type buttons found:', userTypeButtons.length);
    
    if (userTypeButtons.length > 0) {
        userTypeButtons.forEach(button => {
            button.addEventListener('click', function() {
                console.log('User type button clicked:', this.getAttribute('data-type'));
                
                // Remove active class from all buttons
                userTypeButtons.forEach(btn => {
                    btn.classList.remove('active');
                    console.log('Removed active from:', btn.getAttribute('data-type'));
                });
                
                // Add active class to clicked button
                this.classList.add('active');
                console.log('Added active to:', this.getAttribute('data-type'));
                
                // Update hidden input value
                const userType = this.getAttribute('data-type');
                userTypeInput.value = userType;
                
                console.log('User type selected:', userType);
            });
        });
        
        // Set initial active state if none is active
        const activeButton = document.querySelector('.user-type-btn.active');
        if (!activeButton && userTypeButtons.length > 0) {
            userTypeButtons[0].classList.add('active');
            userTypeInput.value = userTypeButtons[0].getAttribute('data-type');
            console.log('Set initial active button:', userTypeButtons[0].getAttribute('data-type'));
        }
    }
}

function handleRegistration() {
    const userType = document.getElementById('userType')?.value || 'farmer';
    
    // Save user type to localStorage for later use
    localStorage.setItem('userType', userType);
    
    console.log('Registration successful - User type:', userType);
    
    alert(`Registration successful as ${userType}! Please login with your credentials.`);
    window.location.href = 'index.html';
}

//login from index.html
function handleLogin() {
    const userType = localStorage.getItem('userType') || 'farmer';
    console.log('Login attempt - User type:', userType);
    
    // If no user type is set (first time user), default to farmer
    if (!localStorage.getItem('userType')) {
        localStorage.setItem('userType', 'farmer');
    }
    
    // Redirect to appropriate dashboard based on user type
    redirectToAppropriateDashboard();
}

// Go to appropriate dashboard based on user type
function redirectToAppropriateDashboard() {
    const userType = localStorage.getItem('userType') || 'farmer';
    
    console.log('Redirecting user type:', userType);
    
    if (userType === 'farmer') {
        window.location.href = '../html/farmer/farmerDashboard.html';
    } else if (userType === 'retailer') {
        window.location.href = '/html/retailer/dashboard.html';
    } else {
        // Default fallback for any unknown user type
        window.location.href = '/html/farmer/farmerDashboard.html';
    }
}

// Simple navigation function
function navigateTo(page) {
    console.log('Navigating to:', page);
    window.location.href = page;
}