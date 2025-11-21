// Authentication Protection for Action Buttons
// Protects "Discover More", "See More", and "Book Now" buttons

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    protectActionButtons();
});

// Protect all action buttons
function protectActionButtons() {
    // Get all "book now" buttons in packages
    const bookButtons = document.querySelectorAll('.packages .btn, .book .btn');
    bookButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (!isUserLoggedIn()) {
                e.preventDefault();
                showNotification('Please login to book a trip!', 'warning');
                setTimeout(() => {
                    document.querySelector('.login-form-container').classList.add('active');
                }, 600);
            }
        });
    });

    // Get all "see more" buttons in gallery
    const seeMoreButtons = document.querySelectorAll('.gallery .btn');
    seeMoreButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (!isUserLoggedIn()) {
                e.preventDefault();
                showNotification('Please login to view gallery details!', 'warning');
                setTimeout(() => {
                    document.querySelector('.login-form-container').classList.add('active');
                }, 600);
            }
        });
    });

    // Get "discover more" button in home section
    const discoverButton = document.querySelector('.home .btn');
    if (discoverButton) {
        discoverButton.addEventListener('click', function(e) {
            if (!isUserLoggedIn()) {
                e.preventDefault();
                showNotification('Please login to discover our packages!', 'warning');
                setTimeout(() => {
                    document.querySelector('.login-form-container').classList.add('active');
                }, 600);
            }
        });
    }

    // Protect booking form submission
    const bookingForm = document.querySelector('#bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            if (!isUserLoggedIn()) {
                e.preventDefault();
                showNotification('Please login before making a booking!', 'error');
                setTimeout(() => {
                    document.querySelector('.login-form-container').classList.add('active');
                }, 600);
            } else {
                // If logged in, you can add additional booking logic here
                const user = getCurrentUser();
                console.log('Booking by:', user.email);
            }
        });
    }
}

// Add visual indicator for logged-in users
function updateProtectedButtons() {
    const isLoggedIn = isUserLoggedIn();
    
    if (isLoggedIn) {
        // Add a subtle indicator that user is logged in
        const allProtectedBtns = document.querySelectorAll('.packages .btn, .gallery .btn, .home .btn, .book .btn');
        allProtectedBtns.forEach(btn => {
            btn.style.cursor = 'pointer';
            btn.title = 'Click to proceed';
        });
    } else {
        // Add indicator that login is required
        const allProtectedBtns = document.querySelectorAll('.packages .btn, .gallery .btn, .home .btn, .book .btn');
        allProtectedBtns.forEach(btn => {
            btn.title = 'Login required';
        });
    }
}

// Listen for auth state changes
window.addEventListener('DOMContentLoaded', () => {
    updateProtectedButtons();
    
    // Re-check every second (in case user logs in)
    setInterval(updateProtectedButtons, 1000);
});
