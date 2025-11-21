// package.js - renders package page based on ?package= query

const packagesData = {
    'Port Grand Pakistan': {
        title: 'Port Grand Pakistan',
        description: 'A leisure package exploring waterfront dining, cultural shows and vibrant nightlife at Port Grand in Karachi.',
        price: 'PKR 25,200',
        image: 'images/p-1.jpg',
        includes: ['2 nights hotel', 'Guided city walk', 'Ferry ride', 'Meals as specified'],
        itinerary: [
            { location: 'Karachi', duration: 'Day 1 (Arrival)', activities: 'Arrival and check-in, evening walk at Port Grand, welcome dinner' },
            { location: 'Port Grand', duration: 'Day 2', activities: 'Breakfast, guided harbour walk, ferry ride, local seafood tasting and cultural show' },
            { location: 'Karachi Old City', duration: 'Day 3 (Half day)', activities: 'Visit local markets, depart' }
        ]
    },
    'Hunza Valley': {
        title: 'Hunza Valley',
        description: 'A scenic mountain escape across valleys and historic forts with trekking & cultural immersion.',
        price: 'PKR 35,200',
        image: 'images/p-2.jpg',
        includes: ['3 nights hotel/guesthouse', 'Guided trek', 'All transfers', 'Meals as specified'],
        itinerary: [
            { location: 'Gilgit', duration: 'Day 1 (Arrival)', activities: 'Drive to Hunza, check-in and local village stroll' },
            { location: 'Attabad Lake', duration: 'Day 2', activities: 'Boat ride on Attabad Lake, photography stop' },
            { location: 'Baltit Fort', duration: 'Day 3', activities: 'Visit Baltit Fort & cultural tour' },
            { location: 'Hunza Valley', duration: 'Day 4 (Departure)', activities: 'Relax, depart to Gilgit/next destination' }
        ]
    },
    'Deosai National Park': {
        title: 'Deosai National Park',
        description: 'High-altitude plateau tour with wildlife viewing, meadow walks and photography.',
        price: 'PKR 28,200',
        image: 'images/p-3.jpg',
        includes: ['2 nights camping/guesthouse', 'Park permits', 'Guided nature walks', 'Meals as specified'],
        itinerary: [
            { location: 'Skardu', duration: 'Day 1 (Arrival)', activities: 'Drive to Deosai, camp setup, sunset views' },
            { location: 'Deosai Plains', duration: 'Day 2', activities: 'Full day exploration, wildlife spotting, guided walks and picnic' },
            { location: 'Deosai / Skardu', duration: 'Day 3 (Departure)', activities: 'Return journey and departure' }
        ]
    },
    'Khewra Salt Mine': {
        title: 'Khewra Salt Mine',
        description: 'A cultural and geological visit to the famous Khewra Salt Mines with light shows and historic sites.',
        price: 'PKR 20,000',
        image: 'images/p-4.jpg',
        includes: ['Day trip', 'Guided mine tour', 'Transport from nearby city', 'Entry fees'],
        itinerary: [
            { location: 'Jhelum', duration: 'Morning', activities: 'Drive to Khewra, arrival and check-in to local facility' },
            { location: 'Khewra Salt Mine', duration: 'Afternoon', activities: 'Guided mine tour, visit salt mosque, photography' },
            { location: 'Jhelum', duration: 'Evening (Return)', activities: 'Depart back to origin' }
        ]
    },
    'Fairy Meadows': {
        title: 'Fairy Meadows',
        description: 'Trek and stay near Nanga Parbat with breathtaking alpine scenery and village experiences.',
        price: 'PKR 28,200',
        image: 'images/p-5.jpg',
        includes: ['2 nights', 'Trekking guide', 'Camp/guesthouse stay', 'Meals as specified'],
        itinerary: [
            { location: 'Naran/Chilas', duration: 'Day 1 (Arrival)', activities: 'Drive towards Fairy Meadows, jeep transfer to trail head' },
            { location: 'Fairy Meadows', duration: 'Day 2', activities: 'Trek to viewpoints, sunrise view of Nanga Parbat, village visit' },
            { location: 'Fairy Meadows', duration: 'Day 3 (Departure)', activities: 'Morning at leisure, return journey' }
        ]
    },
    'China Border': {
        title: 'China Border',
        description: 'Karakoram Highway scenic journey to the Khunjerab Pass, the highest paved international border crossing.',
        price: 'PKR 35,000',
        image: 'images/p-6.jpg',
        includes: ['2 nights', 'Border permits', 'Guided drive', 'Meals as specified'],
        itinerary: [
            { location: 'Gilgit', duration: 'Day 1 (Start)', activities: 'Drive along Karakoram Highway, scenic stops and photography' },
            { location: 'Sost', duration: 'Day 2', activities: 'Border town visit, local market and rest' },
            { location: 'Khunjerab Pass', duration: 'Day 3 (Visit)', activities: 'Visit pass, take photos, return trip' }
        ]
    }
};

function decodeParam(val){
    try{ return decodeURIComponent(val.replace(/\+/g,' ')); }catch(e){ return val; }
}

function renderPackage(pkgName){
    const data = packagesData[pkgName];
    const titleEl = document.getElementById('package-title');
    const descEl = document.getElementById('package-description');
    const priceEl = document.getElementById('package-price');
    const itineraryEl = document.getElementById('itinerary');
    const includesEl = document.getElementById('includes');
    const bannerEl = document.getElementById('package-banner');
    const whatsappBtn = document.getElementById('book-whatsapp-btn');
    const fillFormBtn = document.getElementById('fill-form-btn');

    if(!data){
        titleEl.textContent = pkgName || 'Package';
        descEl.textContent = 'Sorry, this package was not found.';
        itineraryEl.innerHTML = '<p>No itinerary available.</p>';
        includesEl.innerHTML = '';
        if(whatsappBtn) whatsappBtn.style.display = 'none';
        if(fillFormBtn) fillFormBtn.style.display = 'none';
        return;
    }

    titleEl.textContent = data.title;
    descEl.textContent = data.description;
    priceEl.textContent = data.price ? `Price: ${data.price}` : '';

    // Set background image if available
    if(data.image && bannerEl){
        bannerEl.style.background = `linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5)), url('${data.image}')`;
        bannerEl.style.backgroundSize = 'cover';
        bannerEl.style.backgroundPosition = 'center';
        bannerEl.style.backgroundAttachment = 'fixed';
    }

    // Render itinerary
    itineraryEl.innerHTML = '';
    data.itinerary.forEach((step, idx) =>{
        const item = document.createElement('div');
        item.className = 'itinerary-step';
        item.innerHTML = `
            <span class="step-number">${idx+1}</span>
            <h3>${step.location}</h3>
            <span class="duration">${step.duration}</span>
            <div class="activities">${step.activities}</div>
        `;
        itineraryEl.appendChild(item);
    });

    // Includes
    includesEl.innerHTML = '';
    (data.includes || []).forEach(it =>{
        const item = document.createElement('div');
        item.className = 'includes-item';
        item.innerHTML = `<i class="fas fa-check-circle"></i><span>${it}</span>`;
        includesEl.appendChild(item);
    });

    // WhatsApp button
    if(whatsappBtn){
        // IMPORTANT: Replace with your actual WhatsApp business number
        const whatsappNumber = 'YOUR_WHATSAPP_NUMBER'; // Format: country code + number (e.g., 923001234567)
        const message = `Hello! I'm interested in booking the *${data.title}* package (${data.price}). Please provide me with more details.`;
        const encodedMessage = encodeURIComponent(message);
        whatsappBtn.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        whatsappBtn.target = '_blank';
    }

    // Fill Form button - creates a form dynamically
    if(fillFormBtn){
        fillFormBtn.addEventListener('click', function(){
            showBookingFormModal(data);
        });
    }
}

// On load: read package query param and render
(function(){
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('package') || params.get('pkg') || params.get('prefill');
    const name = raw ? decodeParam(raw) : 'Port Grand Pakistan';

    renderPackage(name);

    // Back button
    const backBtn = document.getElementById('back-btn');
    if(backBtn) backBtn.addEventListener('click', ()=> window.location.href = 'index.html');
})();

// Function to show booking form modal
function showBookingFormModal(packageData) {
    // Create modal HTML
    const modalHTML = `
        <div id="bookingModal" style="display: flex; position: fixed; z-index: 9999; left: 0; top: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.7); align-items: center; justify-content: center; overflow-y: auto;">
            <div style="background-color: #fff; border-radius: 1rem; max-width: 600px; width: 90%; margin: 2rem auto; position: relative; box-shadow: 0 1rem 3rem rgba(0,0,0,0.3);">
                <div style="background: linear-gradient(135deg, var(--main-color), #ff8c00); padding: 2rem; border-radius: 1rem 1rem 0 0; position: relative;">
                    <h2 style="color: #fff; font-size: 2.5rem; margin: 0;">Booking Form</h2>
                    <button id="closeModal" style="position: absolute; top: 1rem; right: 1rem; background: rgba(255,255,255,0.2); border: none; color: #fff; font-size: 3rem; cursor: pointer; width: 4rem; height: 4rem; border-radius: 50%; line-height: 1; display: flex; align-items: center; justify-content: center; transition: all .3s;">&times;</button>
                </div>
                <form id="packageBookingForm" style="padding: 2rem;">
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; font-size: 1.6rem; color: #333; margin-bottom: .5rem; font-weight: 600;">Package</label>
                        <input type="text" id="modalPackage" value="${packageData.title}" readonly style="width: 100%; padding: 1rem; font-size: 1.6rem; border: .2rem solid #ddd; border-radius: .5rem; background: #f5f5f5;">
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; font-size: 1.6rem; color: #333; margin-bottom: .5rem; font-weight: 600;">Full Name *</label>
                        <input type="text" id="modalName" required style="width: 100%; padding: 1rem; font-size: 1.6rem; border: .2rem solid #ddd; border-radius: .5rem;">
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; font-size: 1.6rem; color: #333; margin-bottom: .5rem; font-weight: 600;">Email *</label>
                        <input type="email" id="modalEmail" required style="width: 100%; padding: 1rem; font-size: 1.6rem; border: .2rem solid #ddd; border-radius: .5rem;">
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; font-size: 1.6rem; color: #333; margin-bottom: .5rem; font-weight: 600;">WhatsApp Number *</label>
                        <input type="tel" id="modalPhone" placeholder="+923001234567" required style="width: 100%; padding: 1rem; font-size: 1.6rem; border: .2rem solid #ddd; border-radius: .5rem;">
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; font-size: 1.6rem; color: #333; margin-bottom: .5rem; font-weight: 600;">Number of Guests *</label>
                        <input type="number" id="modalGuests" min="1" required style="width: 100%; padding: 1rem; font-size: 1.6rem; border: .2rem solid #ddd; border-radius: .5rem;">
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; font-size: 1.6rem; color: #333; margin-bottom: .5rem; font-weight: 600;">Preferred Date *</label>
                        <input type="date" id="modalDate" required style="width: 100%; padding: 1rem; font-size: 1.6rem; border: .2rem solid #ddd; border-radius: .5rem;">
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; font-size: 1.6rem; color: #333; margin-bottom: .5rem; font-weight: 600;">Additional Notes</label>
                        <textarea id="modalNotes" rows="4" style="width: 100%; padding: 1rem; font-size: 1.6rem; border: .2rem solid #ddd; border-radius: .5rem; resize: vertical;"></textarea>
                    </div>
                    <button type="submit" style="width: 100%; background: linear-gradient(135deg, var(--main-color), #ff8c00); color: #fff; border: none; padding: 1.2rem; font-size: 1.8rem; border-radius: .5rem; cursor: pointer; transition: all .3s; font-weight: 600;">Submit Booking Request</button>
                </form>
            </div>
        </div>
    `;

    // Insert modal into body
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Get modal elements
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.getElementById('closeModal');
    const form = document.getElementById('packageBookingForm');

    // Close modal on close button click
    closeBtn.addEventListener('click', function() {
        modal.remove();
    });

    // Close modal on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });

    // Close button hover effect
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = 'rgba(255,255,255,0.3)';
        this.style.transform = 'rotate(90deg)';
    });
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'rgba(255,255,255,0.2)';
        this.style.transform = 'rotate(0deg)';
    });

    // Handle form submission via email
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            package: document.getElementById('modalPackage').value,
            name: document.getElementById('modalName').value,
            email: document.getElementById('modalEmail').value,
            phone: document.getElementById('modalPhone').value,
            guests: document.getElementById('modalGuests').value,
            date: document.getElementById('modalDate').value,
            notes: document.getElementById('modalNotes').value
        };

        // Create email body
        const emailSubject = `Booking Request: ${formData.package}`;
        const emailBody = `
Package: ${formData.package}
Name: ${formData.name}
Email: ${formData.email}
WhatsApp: ${formData.phone}
Number of Guests: ${formData.guests}
Preferred Date: ${formData.date}
Additional Notes: ${formData.notes || 'None'}
        `.trim();

        // Create mailto link
        // IMPORTANT: Replace with your actual contact email
        const mailtoLink = `mailto:your-email@example.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        
        // For production, consider using a backend API to send emails securely
        // Example: fetch('/api/send-booking', { method: 'POST', body: JSON.stringify(formData) });

        // Open email client
        window.location.href = mailtoLink;

        // Show success message
        alert('Your booking request is being prepared. Your email client will open to send the booking details.');

        // Close modal after a short delay
        setTimeout(() => {
            modal.remove();
        }, 1000);
    });
}
