// Pexels API Configuration
// IMPORTANT: In production, API keys should be stored securely on the backend
// This is for demonstration only - consider using a backend proxy
const PEXELS_API_KEY = 'rFgPbNphzyJfLPuLEoIbWrziQ2IochMKhEWAwodxCriEL8jQ2TLyDkam'; // Replaced with your Pexels API key
const PEXELS_API_BASE = 'https://api.pexels.com/v1/search';

// Check if API key is configured
if (PEXELS_API_KEY === 'YOUR_PEXELS_API_KEY') {
    console.warn('Pexels API key is not configured. Please add your API key in gallery-detail.js');
    console.warn('Get your free API key at: https://www.pexels.com/api/');
}


// Gallery Data with search keywords
const galleryData = {
    'Hunza Valley': {
        title: 'Hunza Valley',
        description: 'Snowy peaks, crystal rivers and pure paradise scenes.',
        keyword: 'hunza valley pakistan mountain snow'
    },
    'Clifton Beach': {
        title: 'Clifton Beach',
        description: 'Karachi\'s famous beach – sunsets, sea breeze & chai vibes.',
        keyword: 'clifton beach karachi pakistan sunset'
    },
    'Mohenjo-Daro': {
        title: 'Mohenjo-Daro',
        description: 'World\'s oldest civilization right here in Sindh!',
        keyword: 'mohenjo daro ancient ruins historical pakistan'
    },
    'Naran & Kaghan Trekking': {
        title: 'Naran & Kaghan Trekking',
        description: 'Misty mountains and adventure trails for explorers.',
        keyword: 'naran kaghan pakistan trekking mountain hiking'
    },
    'Minar-e-Pakistan': {
        title: 'Minar-e-Pakistan',
        description: 'The heart of Lahore\'s history and patriotism.',
        keyword: 'minar e pakistan lahore monument landmark'
    },
    'Gwadar': {
        title: 'Gwadar',
        description: 'Pristine blue beaches and breathtaking coastal roads.',
        keyword: 'gwadar pakistan coastal beach port'
    },
    'Skardu': {
        title: 'Skardu',
        description: 'Sky-high mountains & hot-air adventure feels!',
        keyword: 'skardu pakistan mountain valley scenery'
    },
    'Kumrat Valley': {
        title: 'Kumrat Valley',
        description: 'Forests, rivers & perfect starry night camping spots.',
        keyword: 'kumrat valley pakistan camping forest nature'
    },
    'Fairy Meadows': {
        title: 'Fairy Meadows',
        description: 'Discover the lands lost in time.',
        keyword: 'fairy meadows pakistan nanga parbat mountain'
    },
    'Amazing Pakistani views': {
        title: 'Amazing Pakistani views',
        description: 'Discover the lands lost in time - breathtaking panoramic views of Pakistan.',
        keyword: 'pakistan landscape scenic nature panorama mountain valley beautiful'
    },
    'Best Landmarks': {
        title: 'Best Landmarks',
        description: 'The heart of Lahore\'s history and patriotism - iconic landmarks of Pakistan.',
        keyword: 'pakistan landmarks minar e pakistan monument lahore historical'
    },
    // Keep generic fallbacks for backwards compatibility
    'Tropical Island': {
        title: 'Tropical Island',
        description: 'Snowy peaks, crystal rivers and pure paradise scenes.',
        keyword: 'tropical island paradise scenic nature mountain'
    },
    'Beach Tours': {
        title: 'Beach Tours',
        description: 'Karachi\'s famous beach – sunsets, sea breeze & chai vibes.',
        keyword: 'beach tour karachi pakistan coastal sunset sea'
    },
    'Historical Sites': {
        title: 'Historical Sites',
        description: 'World\'s oldest civilization right here in Sindh!',
        keyword: 'historical site ancient ruins mohenjo daro pakistan'
    },
    'Trekking & Mountain Exploration': {
        title: 'Trekking & Mountain Exploration',
        description: 'Misty mountains and adventure trails for explorers.',
        keyword: 'mountain hiking trekking pakistan landscape adventure'
    },
    'World Landmarks': {
        title: 'World Landmarks',
        description: 'Famous landmarks and monuments.',
        keyword: 'world landmarks monuments famous places'
    },
    'Coastal Adventures': {
        title: 'Coastal Adventures',
        description: 'Pristine blue beaches and breathtaking coastal roads.',
        keyword: 'coastal beach sunset adventure pakistan gwadar'
    },
    'Hot Air Balloon Rides': {
        title: 'Hot Air Balloon Rides',
        description: 'Sky-high mountains & hot-air adventure feels!',
        keyword: 'hot air balloon sky aerial view pakistan adventure'
    },
    'Camping & Outdoor': {
        title: 'Camping & Outdoor',
        description: 'Forests, rivers & perfect starry night camping spots.',
        keyword: 'camping outdoor tent nature pakistan forest'
    },
    'Amazing views': {
        title: 'Amazing views',
        description: 'Discover the lands lost in time.',
        keyword: 'scenic landscape nature panorama vista pakistan'
    }
};

let currentCategory = null;
let currentImageIndex = 0;
let filteredImages = [];
let allImages = [];
let currentPage = 1;
let isLoadingMore = false;

// Initialize Gallery
document.addEventListener('DOMContentLoaded', function() {
    const params = new URLSearchParams(window.location.search);
    currentCategory = params.get('category') || 'Tropical Island';
    // Attach event listeners first so UI controls respond even if image loading fails
    try { setupEventListeners(); } catch (e) { console.warn('setupEventListeners error', e); }
    // Then load gallery content (may fail independently)
    loadGallery(currentCategory);
});

// Load Gallery Images from Pexels API
async function loadGallery(category, isLoadMore = false) {
    const categoryData = galleryData[category];
    
    if (!categoryData) {
        showNoResults();
        return;
    }
    
    // Update title and description only on initial load
    if (!isLoadMore) {
        document.getElementById('gallery-title').textContent = categoryData.title;
        document.getElementById('gallery-description').textContent = categoryData.description;
    }
    
    // Show loading state
    const gallery = document.getElementById('gallery-masonry');
    if (!isLoadMore) {
        gallery.innerHTML = '<div class="loading"><p><i class="fas fa-spinner fa-spin"></i> Loading images...</p></div>';
    }
    
    isLoadingMore = true;
    
    try {
        // Fetch images from Pexels API - 20 images per page
        const page = isLoadMore ? currentPage + 1 : 1;
        const response = await fetch(
            `${PEXELS_API_BASE}?query=${encodeURIComponent(categoryData.keyword)}&page=${page}&per_page=20`,
            {
                headers: {
                    'Authorization': PEXELS_API_KEY
                }
            }
        );
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.photos && data.photos.length > 0) {
            // Extract image URLs from Pexels response
            const newImages = data.photos.map(photo => ({
                url: photo.src.large,
                photographer: photo.photographer,
                photographer_url: photo.photographer_url,
                alt: photo.alt
            }));
            
            if (isLoadMore) {
                // Append to existing images
                allImages = [...allImages, ...newImages];
                filteredImages = [...allImages];
                currentPage = page;
                // Add new items to gallery
                renderMoreGallery(newImages);
            } else {
                // Initial load
                allImages = newImages;
                filteredImages = [...allImages];
                currentImageIndex = 0;
                currentPage = page;
                renderGallery(filteredImages);
            }
            
            // Show load more button if we have enough images
            showLoadMoreButton();
        } else if (!isLoadMore) {
            showNoResults();
        }
    } catch (error) {
        console.error('Error fetching images:', error);
        if (!isLoadMore) {
            showLoadingError(error.message);
        } else {
            showLoadMoreError(error.message);
        }
    } finally {
        isLoadingMore = false;
    }
}

// Render Gallery Items
function renderGallery(images) {
    const gallery = document.getElementById('gallery-masonry');
    gallery.innerHTML = '';
    
    if (images.length === 0) {
        showNoResults();
        return;
    }
    
    images.forEach((image, index) => {
        const item = createGalleryItem(image, index);
        gallery.appendChild(item);
    });
}

// Render More Gallery Items (for load more button)
function renderMoreGallery(newImages) {
    const gallery = document.getElementById('gallery-masonry');
    const startIndex = allImages.length - newImages.length;
    
    newImages.forEach((image, index) => {
        const item = createGalleryItem(image, startIndex + index);
        gallery.appendChild(item);
    });
}

// Create Gallery Item
function createGalleryItem(imageData, index) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    
    // Handle both old string format and new object format
    const imageUrl = typeof imageData === 'string' ? imageData : imageData.url;
    const alt = typeof imageData === 'string' ? `Gallery Image ${index + 1}` : imageData.alt;
    
    item.innerHTML = `
        <img src="${imageUrl}" alt="${alt}" loading="lazy">
        <div class="gallery-item-overlay">
            <div class="overlay-content">
                <i class="fas fa-search-plus"></i>
                <p>View</p>
            </div>
        </div>
    `;
    
    item.addEventListener('click', () => {
        openLightbox(index);
    });
    
    return item;
}

// Setup Event Listeners
function setupEventListeners() {
    // Back button — handle case when page opened in a new tab
    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            // If there's navigation history, go back; otherwise go to index
            try {
                if (window.history.length > 1) {
                    window.history.back();
                } else {
                    window.location.href = 'index.html';
                }
            } catch (e) {
                window.location.href = 'index.html';
            }
        });
    }

    // Lightbox close
    const lightboxClose = document.getElementById('lightbox-close');
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);

    // Lightbox navigation
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');
    if (lbPrev) lbPrev.addEventListener('click', previousImage);
    if (lbNext) lbNext.addEventListener('click', nextImage);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('lightbox');
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') previousImage();
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'Escape') closeLightbox();
        }
    });
    
    // Close lightbox when clicking outside the image
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
}

// Filter Gallery - DISABLED (Search functionality removed)
// function filterGallery(searchTerm) {
//     if (searchTerm === '') {
//         filteredImages = [...allImages];
//     } else {
//         filteredImages = allImages.filter(image => {
//             if (typeof image === 'object' && image.alt) {
//                 return image.alt.toLowerCase().includes(searchTerm);
//             }
//             return false;
//         });
//     }
//     renderGallery(filteredImages);
// }

// Open Lightbox
function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    
    // Handle both old string format and new object format
    const imageData = allImages[currentImageIndex];
    const imageUrl = typeof imageData === 'string' ? imageData : imageData.url;
    
    lightboxImage.src = imageUrl;
    updateLightboxCounter();
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Next Image
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    const lightboxImage = document.getElementById('lightbox-image');
    
    const imageData = filteredImages[currentImageIndex];
    const imageUrl = typeof imageData === 'string' ? imageData : imageData.url;
    
    lightboxImage.src = imageUrl;
    updateLightboxCounter();
}

// Previous Image
function previousImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    const lightboxImage = document.getElementById('lightbox-image');
    
    const imageData = filteredImages[currentImageIndex];
    const imageUrl = typeof imageData === 'string' ? imageData : imageData.url;
    
    lightboxImage.src = imageUrl;
    updateLightboxCounter();
}

// Update Lightbox Counter
function updateLightboxCounter() {
    const counter = document.getElementById('lightbox-counter');
    counter.textContent = `${currentImageIndex + 1} / ${allImages.length}`;
}

// Show No Results Message
function showNoResults() {
    const gallery = document.getElementById('gallery-masonry');
    gallery.innerHTML = `
        <div class="no-results">
            <i class="fas fa-images"></i>
            <p>This function is currently disabled.</p>
        </div>
    `;
}

// Show Loading Error
function showLoadingError(errorMessage) {
    const gallery = document.getElementById('gallery-masonry');
    gallery.innerHTML = `
        <div class="no-results">
            <i class="fas fa-exclamation-triangle"></i>
            <p>Failed to load images. ${errorMessage}</p>
            <p style="font-size: 0.9rem; margin-top: 1rem;">Please make sure your Pexels API key is configured correctly.</p>
        </div>
    `;
}

// Show Load More Button
function showLoadMoreButton() {
    let loadMoreContainer = document.getElementById('load-more-container');
    
    if (!loadMoreContainer) {
        loadMoreContainer = document.createElement('div');
        loadMoreContainer.id = 'load-more-container';
        loadMoreContainer.className = 'load-more-container';
        loadMoreContainer.innerHTML = `
            <button id="load-more-btn" class="load-more-btn">
                <i class="fas fa-chevron-down"></i> Load More 
            </button>
        `;
        document.getElementById('gallery-masonry').parentNode.appendChild(loadMoreContainer);
        
        document.getElementById('load-more-btn').addEventListener('click', () => {
            loadMoreImages();
        });
    }
}

// Load More Images
async function loadMoreImages() {
    if (isLoadingMore) return;
    
    const loadBtn = document.getElementById('load-more-btn');
    loadBtn.disabled = true;
    loadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    
    await loadGallery(currentCategory, true);
    
    // Re-enable button
    loadBtn.disabled = false;
    loadBtn.innerHTML = '<i class="fas fa-chevron-down"></i> Load More ';
}

// Show Load More Error
function showLoadMoreError(errorMessage) {
    const loadBtn = document.getElementById('load-more-btn');
    if (loadBtn) {
        loadBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Failed to load more';
        loadBtn.style.color = '#ff6b6b';
        setTimeout(() => {
            loadBtn.innerHTML = '<i class="fas fa-chevron-down"></i> Load More ';
            loadBtn.style.color = '';
        }, 3000);
    }
}
