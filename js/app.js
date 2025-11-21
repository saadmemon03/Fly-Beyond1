// Section header with login Form 

// Page Loader with Progress
// Add loader-active class to body immediately to hide scrollbar
document.body.classList.add('loader-active');

window.addEventListener('load', function() {
    const loader = document.getElementById('travelLoader');
    const progressBar = document.querySelector('.loader-progress');
    const percentageText = document.querySelector('.percentage-text');
    const loadDuration = 4000; // 4 seconds
    const updateInterval = 50; // Update every 50ms
    let currentProgress = 0;
    const totalSteps = loadDuration / updateInterval;
    const incrementStep = 100 / totalSteps;

    // Animate percentage
    const progressInterval = setInterval(() => {
        currentProgress += incrementStep;
        if (currentProgress >= 100) {
            currentProgress = 100;
            clearInterval(progressInterval);
            
            // Hide loader after reaching 100%
            setTimeout(() => {
                loader.classList.add('hidden');
                // Remove loader-active class to restore scrollbar
                document.body.classList.remove('loader-active');
                setTimeout(() => {
                    loader.style.display = 'none';
                    startMusicAfterLoader(); // Start music after loader is hidden
                }, 800);
            }, 500);
        }
        percentageText.textContent = Math.floor(currentProgress) + '%';
    }, updateInterval);
});

let formBtn = document.querySelector("#login-btn");
let loginForm = document.querySelector(".login-form-container");
let formClose = document.querySelector("#form-close");
let menuBtn = document.querySelector("#menu-bar");
let navbar = document.querySelector(".navbar");

window.onscroll = function () { 
    menuBtn.classList.remove("fa-times"); 
    navbar.classList.remove("active");
    loginForm.classList.remove("active");
};

menuBtn.addEventListener("click", () => { 
    menuBtn.classList.toggle("fa-times"); 
    navbar.classList.toggle("active");
});

formBtn.addEventListener("click", () => { 
    // Check if user is logged in
    const currentUser = getCurrentUser();
    if (currentUser) {
        // Show logout link
        const logoutLink = document.querySelector('.logout-link');
        if (logoutLink) logoutLink.style.display = 'block';
    }
    loginForm.classList.add('active');
});

formClose.addEventListener("click", () => { 
    loginForm.classList.remove('active')
});


// Section home

let videoBtn = document.querySelectorAll(".vid-btn");
let currentVideoIndex = 0;
let autoSlideInterval;
const videoSlider = document.querySelector("#video-slider");

// Function to change video with smooth transition
function changeVideo(index) {
    document.querySelector(".controls .active").classList.remove("active");
    videoBtn[index].classList.add("active");
    
    // Fade out effect
    videoSlider.style.opacity = "0";
    
    setTimeout(() => {
        let src = videoBtn[index].getAttribute("data-src");
        videoSlider.src = src;
        // Fade in effect
        videoSlider.style.opacity = "1";
    }, 400);
}

// Manual click event
videoBtn.forEach((ele, index) => { 
    ele.addEventListener("click", () => { 
        currentVideoIndex = index;
        changeVideo(index);
        resetAutoSlide();
    });
});

// Auto slide function every 5 seconds
function autoSlide() {
    currentVideoIndex = (currentVideoIndex + 1) % videoBtn.length;
    changeVideo(currentVideoIndex);
}

// Start auto sliding
function startAutoSlide() {
    autoSlideInterval = setInterval(autoSlide, 5000);
}

// Reset auto slide on manual interaction
function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// Initialize auto slide
startAutoSlide();

// Touch swipe functionality for mobile
let touchStartX = 0;
let touchEndX = 0;
const homeSection = document.querySelector(".home");

homeSection.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

homeSection.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    
    if (touchEndX < touchStartX - swipeThreshold) {
        // Swipe left - next video
        currentVideoIndex = (currentVideoIndex + 1) % videoBtn.length;
        changeVideo(currentVideoIndex);
        resetAutoSlide();
    }
    
    if (touchEndX > touchStartX + swipeThreshold) {
        // Swipe right - previous video
        currentVideoIndex = (currentVideoIndex - 1 + videoBtn.length) % videoBtn.length;
        changeVideo(currentVideoIndex);
        resetAutoSlide();
    }
}

var swiper = new Swiper(".review-slider ", {

    spaceBetween : 20,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    breakpoints: {
        640: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
    },

});
var swiper = new Swiper(".brand-slider ", {

    spaceBetween : 5,
    loop: true,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    breakpoints: {
        450: {
            slidesPerView: 2,
        },
        768: {
            slidesPerView: 3,
        },
        991: {
            slidePerView: 4,
        },
        1200: {
            slidesPerView: 5,
        },
    },

});

// Contact Form Validation and Popup
const contactForm = document.getElementById('contactForm');
const successPopup = document.getElementById('successPopup');

// Validation functions
function validateName(name) {
    return name.trim().length >= 2;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    return phone.trim().length >= 10;
}

function validateSubject(subject) {
    return subject.trim().length >= 3;
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

// Show popup
function showPopup() {
    successPopup.classList.add('show');
}

// Close popup
function closePopup() {
    successPopup.classList.remove('show');
}

// Form submission handler
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const phone = document.getElementById('contactNumber').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;
    
    let isValid = true;
    
    // Validate name
    if (!validateName(name)) {
        document.getElementById('contactName').classList.add('error');
        document.getElementById('contactName').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('contactName').classList.add('success');
        document.getElementById('contactName').classList.remove('error');
    }
    
    // Validate email
    if (!validateEmail(email)) {
        document.getElementById('contactEmail').classList.add('error');
        document.getElementById('contactEmail').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('contactEmail').classList.add('success');
        document.getElementById('contactEmail').classList.remove('error');
    }
    
    // Validate phone
    if (!validatePhone(phone)) {
        document.getElementById('contactNumber').classList.add('error');
        document.getElementById('contactNumber').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('contactNumber').classList.add('success');
        document.getElementById('contactNumber').classList.remove('error');
    }
    
    // Validate subject
    if (!validateSubject(subject)) {
        document.getElementById('contactSubject').classList.add('error');
        document.getElementById('contactSubject').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('contactSubject').classList.add('success');
        document.getElementById('contactSubject').classList.remove('error');
    }
    
    // Validate message
    if (!validateMessage(message)) {
        document.getElementById('contactMessage').classList.add('error');
        document.getElementById('contactMessage').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('contactMessage').classList.add('success');
        document.getElementById('contactMessage').classList.remove('error');
    }
    
    // If all fields are valid, send email and show popup
    if (isValid) {
        // Create email body
        const emailSubject = `Contact Form: ${subject}`;
        const emailBody = `
Contact Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}

Message:
${message}

---
This message was sent from the Fly Beyond contact form.
        `.trim();

        // Create mailto link
        const mailtoLink = `mailto:saadblogger53@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

        // Open email client
        window.location.href = mailtoLink;
        
        // Show popup
        showPopup();
        
        // Reset form after a short delay
        setTimeout(() => {
            contactForm.reset();
            // Remove success classes
            document.querySelectorAll('.success').forEach(el => {
                el.classList.remove('success');
            });
        }, 500);
    }
});

// Real-time validation on input
document.getElementById('contactName').addEventListener('input', function() {
    if (validateName(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

document.getElementById('contactEmail').addEventListener('input', function() {
    if (validateEmail(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

document.getElementById('contactNumber').addEventListener('input', function() {
    if (validatePhone(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

document.getElementById('contactSubject').addEventListener('input', function() {
    if (validateSubject(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

document.getElementById('contactMessage').addEventListener('input', function() {
    if (validateMessage(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

// Close popup when clicking outside
successPopup.addEventListener('click', function(e) {
    if (e.target === successPopup) {
        closePopup();
    }
});

// Booking Form Validation and Popup
const bookingForm = document.getElementById('bookingForm');
const bookingPopup = document.getElementById('bookingPopup');

// Booking validation functions
function validateDeparture(departure) {
    return departure.trim().length >= 2;
}

function validateDestination(destination) {
    return destination.trim().length >= 2;
}

function validateGuests(guests) {
    return guests >= 1 && guests <= 100;
}

function validateWhatsapp(phone) {
    // Validates Pakistani phone numbers: Must start with +92 and have 13 digits total (including +92)
    // Removes all spaces for validation
    const cleanPhone = phone.replace(/\s+/g, '');
    
    // Check if it starts with +92 and has exactly 13 characters
    if (cleanPhone.startsWith('+92') && cleanPhone.length === 13) {
        const numbersOnly = cleanPhone.substring(3); // Remove +92
        return /^[0-9]{10}$/.test(numbersOnly); // Check if remaining 10 are digits
    }
    
    return false;
}

function validateDate(date) {
    if (!date) return false;
    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
}

function validateDates(arrival, leaving) {
    if (!arrival || !leaving) return false;
    const arrivalDate = new Date(arrival);
    const leavingDate = new Date(leaving);
    return leavingDate > arrivalDate;
}

// Show booking popup
function showBookingPopup() {
    bookingPopup.classList.add('show');
}

// Close booking popup
function closeBookingPopup() {
    bookingPopup.classList.remove('show');
}

// Booking form submission handler
bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const departure = document.getElementById('bookDeparture').value;
    const destination = document.getElementById('bookDestination').value;
    const guests = document.getElementById('bookGuests').value;
    const whatsapp = document.getElementById('bookWhatsapp').value;
    const arrival = document.getElementById('bookArrival').value;
    const leaving = document.getElementById('bookLeaving').value;
    
    let isValid = true;
    
    // Validate departure
    if (!validateDeparture(departure)) {
        document.getElementById('bookDeparture').classList.add('error');
        document.getElementById('bookDeparture').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('bookDeparture').classList.add('success');
        document.getElementById('bookDeparture').classList.remove('error');
    }
    
    // Validate destination
    if (!validateDestination(destination)) {
        document.getElementById('bookDestination').classList.add('error');
        document.getElementById('bookDestination').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('bookDestination').classList.add('success');
        document.getElementById('bookDestination').classList.remove('error');
    }
    
    // Validate guests
    if (!validateGuests(guests)) {
        document.getElementById('bookGuests').classList.add('error');
        document.getElementById('bookGuests').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('bookGuests').classList.add('success');
        document.getElementById('bookGuests').classList.remove('error');
    }
    
    // Validate WhatsApp number
    if (!validateWhatsapp(whatsapp)) {
        document.getElementById('bookWhatsapp').classList.add('error');
        document.getElementById('bookWhatsapp').classList.remove('success');
        alert('Please enter a valid WhatsApp number starting with +92 (e.g., +923001234567)');
        isValid = false;
    } else {
        document.getElementById('bookWhatsapp').classList.add('success');
        document.getElementById('bookWhatsapp').classList.remove('error');
    }
    
    // Validate arrival date
    if (!validateDate(arrival)) {
        document.getElementById('bookArrival').classList.add('error');
        document.getElementById('bookArrival').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('bookArrival').classList.add('success');
        document.getElementById('bookArrival').classList.remove('error');
    }
    
    // Validate leaving date
    if (!validateDate(leaving)) {
        document.getElementById('bookLeaving').classList.add('error');
        document.getElementById('bookLeaving').classList.remove('success');
        isValid = false;
    } else {
        document.getElementById('bookLeaving').classList.add('success');
        document.getElementById('bookLeaving').classList.remove('error');
    }
    
    // Validate date range
    if (isValid && !validateDates(arrival, leaving)) {
        document.getElementById('bookLeaving').classList.add('error');
        document.getElementById('bookLeaving').classList.remove('success');
        alert('Leaving date must be after arrival date');
        isValid = false;
    }
    
    // If all fields are valid, send to WhatsApp and show popup
    if (isValid) {
        // Create WhatsApp message
        const message = `*New Booking Request*%0A%0A` +
                       `*Departure:* ${departure}%0A` +
                       `*Destination:* ${destination}%0A` +
                       `*Number of Guests:* ${guests}%0A` +
                       `*Customer WhatsApp:* ${whatsapp}%0A` +
                       `*Arrival Date:* ${arrival}%0A` +
                       `*Leaving Date:* ${leaving}%0A%0A` +
                       `Please let me know more about this trip.`;
        
        // Open WhatsApp with the message
        const whatsappURL = `https://wa.me/+923138484171 ?text=${message}`;
        window.open(whatsappURL, '_blank');
        
        // Show popup
        showBookingPopup();
        
        // Reset form after a short delay
        setTimeout(() => {
            bookingForm.reset();
            // Remove success classes
            document.querySelectorAll('.success').forEach(el => {
                el.classList.remove('success');
            });
        }, 500);
    }
});

// Real-time validation for booking form
document.getElementById('bookDeparture').addEventListener('change', function() {
    if (validateDeparture(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

document.getElementById('bookDestination').addEventListener('change', function() {
    if (validateDestination(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

document.getElementById('bookGuests').addEventListener('input', function() {
    if (validateGuests(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

document.getElementById('bookWhatsapp').addEventListener('input', function() {
    if (validateWhatsapp(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

document.getElementById('bookArrival').addEventListener('change', function() {
    if (validateDate(this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

document.getElementById('bookLeaving').addEventListener('change', function() {
    const arrival = document.getElementById('bookArrival').value;
    if (validateDate(this.value) && validateDates(arrival, this.value)) {
        this.classList.add('success');
        this.classList.remove('error');
    } else {
        this.classList.remove('success');
    }
});

// Close booking popup when clicking outside
bookingPopup.addEventListener('click', function(e) {
    if (e.target === bookingPopup) {
        closeBookingPopup();
    }
});

// Search Functionality
const searchInput = document.getElementById('search-bar');
const searchForm = document.querySelector('.search-bar-container');

searchForm.addEventListener('submit', function(e) {
    e.preventDefault();
    performSearch();
});

searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        performSearch();
    }
});

function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        alert('Please enter a search term');
        return;
    }
    
    // Search through packages
    const packages = document.querySelectorAll('.packages .box-container .box');
    let foundInPackages = false;
    
    packages.forEach(box => {
        const title = box.querySelector('.content h3').textContent.toLowerCase();
        const description = box.querySelector('.content p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            box.style.display = 'block';
            box.style.animation = 'highlight 1s ease';
            foundInPackages = true;
        } else {
            box.style.display = 'none';
        }
    });
    
    // Search through gallery
    const galleryItems = document.querySelectorAll('.gallery .box-container .box');
    let foundInGallery = false;
    
    galleryItems.forEach(box => {
        const title = box.querySelector('.content h3').textContent.toLowerCase();
        const description = box.querySelector('.content p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            box.style.display = 'block';
            box.style.animation = 'highlight 1s ease';
            foundInGallery = true;
        } else {
            box.style.display = 'none';
        }
    });
    
    // Close search bar
    searchBtn.classList.remove('fa-times');
    searchBar.classList.remove('active');
    
    // Navigate to relevant section
    if (foundInPackages) {
        document.querySelector('#packages').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            alert(`Found ${searchTerm} in Packages section!`);
        }, 500);
    } else if (foundInGallery) {
        document.querySelector('#gallery').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            alert(`Found ${searchTerm} in Gallery section!`);
        }, 500);
    } else {
        alert(`No results found for "${searchTerm}". Showing all items.`);
        // Reset all items to visible
        packages.forEach(box => box.style.display = 'block');
        galleryItems.forEach(box => box.style.display = 'block');
    }
    
    // Clear search after 3 seconds and reset
    setTimeout(() => {
        searchInput.value = '';
    }, 3000);
}

// Reset button to show all items
function resetSearch() {
    const packages = document.querySelectorAll('.packages .box-container .box');
    const galleryItems = document.querySelectorAll('.gallery .box-container .box');
    
    packages.forEach(box => box.style.display = 'block');
    galleryItems.forEach(box => box.style.display = 'block');
}

// Prefill booking destination if provided via URL (query param 'prefill' or 'package')
(function prefillBookingFromURL(){
    try{
        const params = new URLSearchParams(window.location.search);
        const pre = params.get('prefill') || params.get('package');
        if(pre){
            const destSelect = document.getElementById('bookDestination');
            const decoded = decodeURIComponent(pre.replace(/\+/g,' '));
            if(destSelect){
                // set value if option exists
                for(let i=0; i<destSelect.options.length; i++){
                    if(destSelect.options[i].value.toLowerCase() === decoded.toLowerCase()){
                        destSelect.selectedIndex = i;
                        destSelect.classList.add('success');
                        break;
                    }
                }
                // scroll to book section
                const bookSection = document.getElementById('book');
                if(bookSection){
                    setTimeout(()=> bookSection.scrollIntoView({behavior:'smooth'}), 200);
                }
            }
        }
    }catch(e){
        // ignore
    }
})();

// --- Smooth Scrolling for All Navigation Links ---
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            var targetId = this.getAttribute('href').slice(1);
            if (targetId && document.getElementById(targetId)) {
                e.preventDefault();
                document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Function to start music after the loader
function startMusicAfterLoader() {
    const musicAudio = document.getElementById('background-music');
    if (musicAudio) {
        musicAudio.play().catch((error) => {
            console.error('Music playback failed:', error);
        });
    }
}
