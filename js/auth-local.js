// Local Storage Authentication System
// No backend required - stores users in browser localStorage

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    checkAuthStatus();
});

// Check if user is logged in
function checkAuthStatus() {
    const currentUser = getCurrentUser();
    updateUIForAuth(currentUser);
}

// Get current logged-in user
function getCurrentUser() {
    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
}

// Get all registered users
function getAllUsers() {
    const usersJson = localStorage.getItem('registeredUsers');
    return usersJson ? JSON.parse(usersJson) : [];
}

// Save user to localStorage
function saveUser(email, password) {
    const users = getAllUsers();
    const newUser = {
        id: Date.now().toString(),
        email: email,
        password: btoa(password), // Simple encoding (not secure for production)
        createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    return newUser;
}

// Update UI based on authentication
function updateUIForAuth(user) {
    const loginBtn = document.querySelector('#login-btn');
    const logoutLink = document.querySelector('.logout-link');
    
    if (user) {
        // User is logged in
        loginBtn.classList.remove('fa-user');
        loginBtn.classList.add('fa-user-check');
        loginBtn.style.color = '#10ac84';
        loginBtn.title = 'Logged in as ' + user.email;
        
        // Show logout link
        if (logoutLink) {
            logoutLink.style.display = 'block';
        }
    } else {
        // User is not logged in
        loginBtn.classList.remove('fa-user-check');
        loginBtn.classList.add('fa-user');
        loginBtn.style.color = '';
        loginBtn.title = 'Login';
        
        // Hide logout link
        if (logoutLink) {
            logoutLink.style.display = 'none';
        }
    }
}

// Handle login
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.querySelector('#loginEmail').value;
    const password = document.querySelector('#loginPassword').value;
    const submitBtn = event.target.querySelector('input[type="submit"]');
    
    submitBtn.disabled = true;
    submitBtn.value = 'Logging in...';
    
    try {
        // Find user
        const users = getAllUsers();
        const user = users.find(u => u.email === email && u.password === btoa(password));
        
        if (!user) {
            throw new Error('Invalid email or password');
        }
        
        // Save as current user
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Update UI
        updateUIForAuth(user);
        
        // Close form
        document.querySelector('.login-form-container').classList.remove('active');
        
        // Reset form
        event.target.reset();
        
        // Show success
        showNotification('Successfully logged in!', 'success');
        
    } catch (error) {
        showNotification(error.message, 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.value = 'login now';
    }
}

// Handle register
async function handleRegister(event) {
    event.preventDefault();
    
    const email = document.querySelector('#registerEmail').value;
    const password = document.querySelector('#registerPassword').value;
    const confirmPassword = document.querySelector('#registerConfirmPassword').value;
    const submitBtn = event.target.querySelector('input[type="submit"]');
    
    // Validate passwords match
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    // Validate password length
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters!', 'error');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }
    
    submitBtn.disabled = true;
    submitBtn.value = 'Creating account...';
    
    try {
        // Check if user already exists
        const users = getAllUsers();
        const existingUser = users.find(u => u.email === email);
        
        if (existingUser) {
            throw new Error('Email already registered! Please login instead.');
        }
        
        // Save new user
        const newUser = saveUser(email, password);
        
        // Show success
        showNotification('Account created successfully! You can now login.', 'success');
        
        // Switch to login form
        toggleForms();
        
        // Reset form
        event.target.reset();
        
        // Auto-fill email in login form
        document.querySelector('#loginEmail').value = email;
        
    } catch (error) {
        showNotification(error.message, 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.value = 'register now';
    }
}

// Handle logout
function handleLogout() {
    localStorage.removeItem('currentUser');
    updateUIForAuth(null);
    document.querySelector('.login-form-container').classList.remove('active');
    showNotification('Successfully logged out!', 'success');
}

// Toggle between login and register forms
function toggleForms() {
    const loginFormDiv = document.querySelector('#loginFormDiv');
    const registerFormDiv = document.querySelector('#registerFormDiv');
    
    loginFormDiv.classList.toggle('hidden');
    registerFormDiv.classList.toggle('hidden');
}

// Handle forgot password
function handleForgotPassword() {
    const email = prompt('Enter your email address:');
    
    if (!email) return;
    
    const users = getAllUsers();
    const user = users.find(u => u.email === email);
    
    if (!user) {
        showNotification('Email not found! Please register first.', 'error');
        return;
    }
    
    // In a real app, you'd send an email. Here we'll just show the password hint
    showNotification('For security, please contact support or register a new account.', 'info');
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove any existing notifications
    const existing = document.querySelectorAll('.auth-notification');
    existing.forEach(n => n.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `auth-notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 400);
    }, 5000);
}

// Check if user needs to login for protected actions
function requireLogin(event, actionName = 'access this feature') {
    if (!isUserLoggedIn()) {
        event.preventDefault();
        showNotification(`Please login to ${actionName}!`, 'warning');
        
        // Open login form
        setTimeout(() => {
            document.querySelector('.login-form-container').classList.add('active');
        }, 500);
        
        return false;
    }
    return true;
}

// Utility function: Check if user is logged in
function isUserLoggedIn() {
    return getCurrentUser() !== null;
}

// Clear all data (for testing)
function clearAllAuthData() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('registeredUsers');
    updateUIForAuth(null);
    showNotification('All authentication data cleared!', 'info');
}

// View all users (for debugging)
function viewAllUsers() {
    const users = getAllUsers();
    console.log('Registered Users:', users);
    return users;
}
