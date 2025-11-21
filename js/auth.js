// Initialize Supabase client
// IMPORTANT: In production, these should be stored in environment variables
// Never commit real credentials to version control
const supabaseUrl = 'YOUR_SUPABASE_URL'; // Replace with your Supabase URL
const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'; // Replace with your Supabase anon key
const supabase = window.supabase ? window.supabase.createClient(supabaseUrl, supabaseKey) : null;

// Check if Supabase is configured
if (!supabase || supabaseUrl === 'YOUR_SUPABASE_URL') {
    console.warn('Supabase is not configured. Please add your credentials in auth.js');
    console.warn('For local development, use auth-local.js instead (no backend needed)');
}

// Check authentication status on page load
window.addEventListener('DOMContentLoaded', async () => {
    if (!supabase) return;
    const { data: { session } } = await supabase.auth.getSession();
    updateUIForAuth(session);
});

// Listen for auth state changes
if (supabase) {
    supabase.auth.onAuthStateChange((event, session) => {
        updateUIForAuth(session);
        
        if (event === 'SIGNED_IN') {
            showNotification('Successfully logged in!', 'success');
        } else if (event === 'SIGNED_OUT') {
            showNotification('Successfully logged out!', 'success');
        }
    });
}

// Update UI based on authentication status
function updateUIForAuth(session) {
    const loginBtn = document.querySelector('#login-btn');
    const loginForm = document.querySelector('.login-form-container');
    const logoutLink = document.querySelector('.logout-link');
    
    if (session) {
        // User is logged in
        loginBtn.classList.remove('fa-user');
        loginBtn.classList.add('fa-user-check');
        loginBtn.style.color = '#10ac84';
        loginBtn.title = 'Logged in as ' + session.user.email;
        
        // Show logout link if form is open
        if (logoutLink && loginForm.classList.contains('active')) {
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

// Handle login form submission
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.querySelector('#loginEmail').value;
    const password = document.querySelector('#loginPassword').value;
    const submitBtn = event.target.querySelector('input[type="submit"]');
    
    // Disable button and show loading
    submitBtn.disabled = true;
    submitBtn.value = 'Logging in...';
    
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });
        
        if (error) {
            // Provide more helpful error messages
            if (error.message.includes('Failed to fetch')) {
                throw new Error('Connection failed. Please check: 1) Internet connection 2) Supabase Email provider is enabled in Dashboard 3) Project is active');
            }
            throw error;
        }
        
        // Close the login form
        document.querySelector('.login-form-container').classList.remove('active');
        
        // Reset form
        event.target.reset();
        
    } catch (error) {
        showNotification(error.message, 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.value = 'login now';
    }
}

// Handle register form submission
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
    
    // Disable button and show loading
    submitBtn.disabled = true;
    submitBtn.value = 'Creating account...';
    
    try {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password
        });
        
        if (error) {
            // Provide more helpful error messages
            if (error.message.includes('Failed to fetch')) {
                throw new Error('Connection failed. Please: 1) Enable Email provider in Supabase Dashboard (Authentication → Providers) 2) Check internet connection 3) Verify project is active');
            }
            throw error;
        }
        
        // Check if email confirmation is required
        if (data.user && !data.session) {
            showNotification('Account created! Check your email to verify. (Or disable email confirmation in Supabase for testing)', 'success');
        } else {
            showNotification('Account created successfully! You can now login.', 'success');
        }
        
        // Switch back to login form
        toggleForms();
        
        // Reset form
        event.target.reset();
        
    } catch (error) {
        showNotification(error.message, 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.value = 'register now';
    }
}

// Handle logout
async function handleLogout() {
    try {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        
        // Close the form if open
        document.querySelector('.login-form-container').classList.remove('active');
        
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

// Toggle between login and register forms
function toggleForms() {
    const loginFormDiv = document.querySelector('#loginFormDiv');
    const registerFormDiv = document.querySelector('#registerFormDiv');
    
    loginFormDiv.classList.toggle('hidden');
    registerFormDiv.classList.toggle('hidden');
}

// Handle forgot password
async function handleForgotPassword() {
    const email = prompt('Enter your email address to reset password:');
    
    if (!email) return;
    
    try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin
        });
        
        if (error) throw error;
        
        showNotification('Password reset email sent! Check your inbox.', 'success');
        
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `auth-notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Check if user is logged in (utility function for other scripts)
async function isUserLoggedIn() {
    const { data: { session } } = await supabase.auth.getSession();
    return session !== null;
}

// Get current user (utility function for other scripts)
async function getCurrentUser() {
    const { data: { session } } = await supabase.auth.getSession();
    return session?.user || null;
}
