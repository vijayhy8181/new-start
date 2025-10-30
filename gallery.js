// Gallery state
let currentImages = [];
let currentIndex = 0;
let selectedFiles = [];
let photoToDelete = null;

// Inspirational quotes
const quotes = [
    "We do not remember days, we remember moments.",
    "Sometimes you will never know the value of a moment until it becomes a memory.",
    "In her smile, I see something more beautiful than stars."
];
let currentQuoteIndex = 0;

// Load gallery on page load
document.addEventListener('DOMContentLoaded', () => {
    loadGallery();
    setupUploadHandlers();
    startQuoteRotation();
    createParticles();
    setupScrollIndicator();
});

// Load all images from the directory
async function loadGallery() {
    const gallery = document.getElementById('gallery');
    
    // List of all image files in the directory
    const imageFiles = [
        '2.jpg',
        'IMG-20251027-WA0002.jpg',
        'IMG-20251027-WA0004.jpg',
        'IMG-20251027-WA0006.jpg',
        'IMG-20251027-WA0007.jpg',
        'IMG-20251027-WA0008.jpg',
        'IMG-20251027-WA0009.jpg',
        'IMG-20251027-WA0010.jpg',
        'IMG-20251027-WA0011.jpg',
        'IMG-20251027-WA0012.jpg',
        'IMG-20251027-WA0013.jpg',
        'IMG-20251027-WA0014.jpg',
        'IMG-20251027-WA0015.jpg',
        'IMG-20251027-WA0016.jpg',
        'IMG-20251027-WA0017.jpg',
        'IMG-20251027-WA0021.jpg',
        'IMG-20251027-WA0025.jpg',
        'IMG-20251027-WA0026.jpg',
        'IMG-20251027-WA0027.jpg',
        'IMG-20251027-WA0028.jpg',
        'IMG-20251027-WA0029.jpg',
        'IMG-20251027-WA0030.jpg',
        'IMG-20251027-WA0031.jpg',
        'IMG-20251027-WA0032.jpg',
        'kid1.jpg',
        'kid2.jpg',
        'kid3.jpg',
        'kid4.jpg',
        'kid5.jpg',
        'kid6.jpg',
        'kid7.jpg',
        'kid8.jpg',
        'main.jpg'
    ];

    const videoFiles = [
        'VID-20251027-WA0001.mp4'
    ];

    currentImages = [...imageFiles, ...videoFiles];
    
    // Update stats
    document.getElementById('photoCount').textContent = imageFiles.length;
    document.getElementById('videoCount').textContent = videoFiles.length;
    document.getElementById('totalCount').textContent = imageFiles.length + videoFiles.length;

    // Clear gallery
    gallery.innerHTML = '';

    // Add images to gallery with staggered animation
    imageFiles.forEach((filename, index) => {
        const item = createGalleryItem(filename, index, false);
        item.style.animationDelay = `${index * 0.05}s`;
        gallery.appendChild(item);
    });

    // Add videos to gallery
    videoFiles.forEach((filename, index) => {
        const item = createGalleryItem(filename, imageFiles.length + index, true);
        item.style.animationDelay = `${(imageFiles.length + index) * 0.05}s`;
        gallery.appendChild(item);
    });
}

// Create a gallery item element
function createGalleryItem(filename, index, isVideo) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.setAttribute('data-index', index);
    item.setAttribute('data-filename', filename);
    
    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.onclick = (e) => {
        e.stopPropagation();
        openDeleteModal(index, filename, item);
    };

    if (isVideo) {
        item.innerHTML = `
            <video src="${filename}" style="width: 100%; height: auto; display: block;"></video>
            <div class="video-indicator">
                <i class="fas fa-play"></i>
                <span>VIDEO</span>
            </div>
            <div class="overlay">
                <span class="text-white text-sm">
                    <i class="fas fa-video mr-2"></i>${filename}
                </span>
            </div>
        `;
    } else {
        item.innerHTML = `
            <img src="${filename}" alt="${filename}" loading="lazy">
            <div class="overlay">
                <span class="text-white text-sm">
                    <i class="fas fa-image mr-2"></i>${filename}
                </span>
            </div>
        `;
    }
    
    // Add delete button
    item.appendChild(deleteBtn);
    
    // Set onclick for the item (excluding delete button)
    item.onclick = (e) => {
        if (!e.target.closest('.delete-btn')) {
            openLightbox(index);
        }
    };

    return item;
}

// Lightbox functions
function openLightbox(index) {
    currentIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    
    lightboxImg.src = currentImages[index];
    lightbox.classList.add('active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function navigateLightbox(direction) {
    currentIndex += direction;
    
    if (currentIndex < 0) {
        currentIndex = currentImages.length - 1;
    } else if (currentIndex >= currentImages.length) {
        currentIndex = 0;
    }
    
    const lightboxImg = document.getElementById('lightboxImg');
    lightboxImg.style.opacity = '0';
    
    setTimeout(() => {
        lightboxImg.src = currentImages[currentIndex];
        lightboxImg.style.opacity = '1';
    }, 150);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        }
    }
});

// Upload modal functions
function openUploadModal() {
    const modal = document.getElementById('uploadModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeUploadModal() {
    const modal = document.getElementById('uploadModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    clearPreviews();
}

// Setup upload handlers
function setupUploadHandlers() {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');

    // File input change
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });

    // Drag and drop
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        handleFiles(e.dataTransfer.files);
    });

    // Click to browse
    dropZone.addEventListener('click', () => {
        fileInput.click();
    });
}

// Handle selected files
function handleFiles(files) {
    selectedFiles = Array.from(files).filter(file => 
        file.type.startsWith('image/') || file.type.startsWith('video/')
    );

    if (selectedFiles.length === 0) {
        alert('Please select valid image or video files.');
        return;
    }

    displayPreviews();
}

// Display file previews
function displayPreviews() {
    const previewContainer = document.getElementById('previewContainer');
    const previewGrid = document.getElementById('previewGrid');
    const fileCount = document.getElementById('fileCount');

    previewContainer.classList.remove('hidden');
    previewGrid.innerHTML = '';
    fileCount.textContent = selectedFiles.length;

    selectedFiles.forEach((file, index) => {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const previewItem = document.createElement('div');
            previewItem.className = 'preview-item';
            
            if (file.type.startsWith('image/')) {
                previewItem.innerHTML = `
                    <img src="${e.target.result}" alt="${file.name}">
                    <button class="remove-btn" onclick="removeFile(${index})">
                        <i class="fas fa-times"></i>
                    </button>
                `;
            } else if (file.type.startsWith('video/')) {
                previewItem.innerHTML = `
                    <video src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover;"></video>
                    <div class="video-indicator" style="font-size: 0.6rem; padding: 0.15rem 0.3rem;">
                        <i class="fas fa-video"></i>
                    </div>
                    <button class="remove-btn" onclick="removeFile(${index})">
                        <i class="fas fa-times"></i>
                    </button>
                `;
            }
            
            previewGrid.appendChild(previewItem);
        };
        
        reader.readAsDataURL(file);
    });
}

// Remove file from selection
function removeFile(index) {
    selectedFiles.splice(index, 1);
    
    if (selectedFiles.length === 0) {
        clearPreviews();
    } else {
        displayPreviews();
    }
}

// Clear all previews
function clearPreviews() {
    selectedFiles = [];
    const previewContainer = document.getElementById('previewContainer');
    const previewGrid = document.getElementById('previewGrid');
    const fileInput = document.getElementById('fileInput');
    
    previewContainer.classList.add('hidden');
    previewGrid.innerHTML = '';
    fileInput.value = '';
}

// Upload files
async function uploadFiles() {
    if (selectedFiles.length === 0) {
        alert('Please select files to upload.');
        return;
    }

    const uploadProgress = document.getElementById('uploadProgress');
    const previewContainer = document.getElementById('previewContainer');
    
    previewContainer.classList.add('hidden');
    uploadProgress.classList.remove('hidden');

    try {
        // Simulate upload process
        // In a real application, you would send files to a server here
        await new Promise(resolve => setTimeout(resolve, 2000));

        // For this demo, we'll add the files to the gallery using local URLs
        const gallery = document.getElementById('gallery');
        const currentPhotoCount = parseInt(document.getElementById('photoCount').textContent);
        const currentVideoCount = parseInt(document.getElementById('videoCount').textContent);
        
        let newPhotoCount = 0;
        let newVideoCount = 0;

        selectedFiles.forEach((file, index) => {
            const reader = new FileReader();
            
            reader.onload = (e) => {
                const currentIndex = currentImages.length;
                const isVideo = file.type.startsWith('video/');
                
                if (file.type.startsWith('image/')) {
                    newPhotoCount++;
                } else if (isVideo) {
                    newVideoCount++;
                }
                
                // Use the createGalleryItem function to ensure delete button is added
                const item = createGalleryItem(e.target.result, currentIndex, isVideo);
                item.style.animationDelay = `${index * 0.05}s`;
                item.setAttribute('data-filename', file.name);
                
                // Update the overlay with the filename
                const overlay = item.querySelector('.overlay span');
                if (overlay) {
                    overlay.innerHTML = `<i class="fas fa-${isVideo ? 'video' : 'image'} mr-2"></i>${file.name}`;
                }
                
                currentImages.push(e.target.result);
                gallery.appendChild(item);
            };
            
            reader.readAsDataURL(file);
        });

        // Update stats
        setTimeout(() => {
            document.getElementById('photoCount').textContent = currentPhotoCount + newPhotoCount;
            document.getElementById('videoCount').textContent = currentVideoCount + newVideoCount;
        }, 100);

        // Show success message
        uploadProgress.innerHTML = `
            <div class="text-center">
                <i class="fas fa-check-circle text-green-500 text-5xl mb-3"></i>
                <p class="text-gray-700 font-semibold">Upload Successful!</p>
                <p class="text-sm text-gray-500 mt-2">${selectedFiles.length} file(s) added to gallery</p>
            </div>
        `;

        setTimeout(() => {
            closeUploadModal();
            uploadProgress.classList.add('hidden');
            uploadProgress.innerHTML = `
                <div class="loader"></div>
                <p class="text-center text-gray-600">Uploading...</p>
            `;
        }, 2000);

    } catch (error) {
        console.error('Upload error:', error);
        uploadProgress.innerHTML = `
            <div class="text-center">
                <i class="fas fa-exclamation-circle text-red-500 text-5xl mb-3"></i>
                <p class="text-gray-700 font-semibold">Upload Failed</p>
                <p class="text-sm text-gray-500 mt-2">Please try again</p>
            </div>
        `;
        
        setTimeout(() => {
            uploadProgress.classList.add('hidden');
            previewContainer.classList.remove('hidden');
            uploadProgress.innerHTML = `
                <div class="loader"></div>
                <p class="text-center text-gray-600">Uploading...</p>
            `;
        }, 2000);
    }
}

// Close modals on outside click
document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') {
        closeLightbox();
    }
});

document.getElementById('uploadModal').addEventListener('click', (e) => {
    if (e.target.id === 'uploadModal') {
        closeUploadModal();
    }
});

// Quote rotation functions
function changeQuote(index) {
    currentQuoteIndex = index;
    const quoteText = document.getElementById('quoteText');
    const dots = document.querySelectorAll('.quote-dot');
    
    // Remove active class from all dots
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Add active class to current dot
    dots[index].classList.add('active');
    
    // Fade out
    quoteText.style.opacity = '0';
    quoteText.style.transform = 'translateY(20px)';
    
    // Change text and fade in
    setTimeout(() => {
        quoteText.textContent = quotes[index];
        quoteText.style.opacity = '1';
        quoteText.style.transform = 'translateY(0)';
    }, 300);
}

function startQuoteRotation() {
    // Auto-rotate quotes every 6 seconds
    setInterval(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        changeQuote(currentQuoteIndex);
    }, 6000);
}

// Create floating particles - Glowing stars
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50; // More stars for galaxy effect
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        
        // Random size classes for variety
        const rand = Math.random();
        if (rand > 0.85) {
            particle.className = 'particle large';
        } else if (rand > 0.6) {
            particle.className = 'particle medium';
        } else {
            particle.className = 'particle';
        }
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 120 + 'vh'; // Start from below viewport
        
        // Random animation delay and duration
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (12 + Math.random() * 15) + 's';
        
        particlesContainer.appendChild(particle);
    }
    
    // Create shooting stars
    createShootingStars();
}

// Create shooting stars
function createShootingStars() {
    const particlesContainer = document.getElementById('particles');
    const shootingStarCount = 5;
    
    for (let i = 0; i < shootingStarCount; i++) {
        const star = document.createElement('div');
        star.className = 'shooting-star';
        
        // Random starting position (top-right area)
        star.style.left = (60 + Math.random() * 40) + '%';
        star.style.top = Math.random() * 30 + '%';
        
        // Random animation delay
        star.style.animationDelay = (i * 8 + Math.random() * 5) + 's';
        star.style.animationDuration = (2 + Math.random() * 2) + 's';
        
        particlesContainer.appendChild(star);
    }
}

// Scroll indicator functionality
function setupScrollIndicator() {
    const scrollIndicator = document.getElementById('scrollIndicator');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) {
            scrollIndicator.classList.add('hidden');
        } else {
            scrollIndicator.classList.remove('hidden');
        }
    });
}

function scrollToGallery() {
    const gallery = document.getElementById('gallery');
    gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Delete photo functions
function openDeleteModal(index, filename, itemElement) {
    photoToDelete = { index, filename, element: itemElement };
    const modal = document.getElementById('deleteModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeDeleteModal() {
    const modal = document.getElementById('deleteModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    photoToDelete = null;
}

function confirmDelete() {
    if (!photoToDelete) return;
    
    const { index, filename, element } = photoToDelete;
    
    // Add fade out animation
    element.style.animation = 'fadeOut 0.5s ease forwards';
    
    setTimeout(() => {
        // Remove from DOM
        element.remove();
        
        // Remove from currentImages array
        currentImages.splice(index, 1);
        
        // Update all remaining items' indices
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach((item, idx) => {
            item.setAttribute('data-index', idx);
            item.onclick = (e) => {
                if (!e.target.closest('.delete-btn')) {
                    openLightbox(idx);
                }
            };
            
            // Update delete button
            const deleteBtn = item.querySelector('.delete-btn');
            if (deleteBtn) {
                deleteBtn.onclick = (e) => {
                    e.stopPropagation();
                    openDeleteModal(idx, item.getAttribute('data-filename'), item);
                };
            }
        });
        
        // Update photo/video count
        updateCounts();
        
        // Show success notification
        showNotification('Photo deleted successfully', 'success');
        
    }, 500);
    
    closeDeleteModal();
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.8);
        }
    }
`;
document.head.appendChild(style);

// Update photo/video counts
function updateCounts() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    let photoCount = 0;
    let videoCount = 0;
    
    galleryItems.forEach(item => {
        if (item.querySelector('video')) {
            videoCount++;
        } else {
            photoCount++;
        }
    });
    
    document.getElementById('photoCount').textContent = photoCount;
    document.getElementById('videoCount').textContent = videoCount;
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 2.5s;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 600;
    `;
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Close delete modal on outside click
document.getElementById('deleteModal').addEventListener('click', (e) => {
    if (e.target.id === 'deleteModal') {
        closeDeleteModal();
    }
});
