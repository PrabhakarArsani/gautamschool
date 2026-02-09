// Gallery filter functionality
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const closeModal = document.querySelector('.close');

    // Initialize: Show all photos on page load
    const initializeGallery = () => {
        galleryItems.forEach(item => {
            item.style.display = 'block';
            item.style.opacity = '1';
        });
    };
    
    // Initialize gallery on page load
    initializeGallery();

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Modal functionality
    galleryItems.forEach(item => {
        const zoomIcon = item.querySelector('.gallery-zoom');
        const image = item.querySelector('.gallery-image');
        const overlay = item.querySelector('.gallery-overlay');
        
        // Get title and description from hidden elements (they exist but are hidden with CSS)
        const titleElement = overlay.querySelector('h3');
        const descriptionElement = overlay.querySelector('p');
        const title = titleElement ? titleElement.textContent : 'Gallery Image';
        const description = descriptionElement ? descriptionElement.textContent : '';

        if (zoomIcon) {
            zoomIcon.addEventListener('click', (e) => {
                e.stopPropagation();
                modalImage.src = image.src;
                modalImage.alt = image.alt;
                modalTitle.textContent = title;
                modalDescription.textContent = description;
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });
        }

        // Also open modal when clicking on the image
        image.addEventListener('click', () => {
            modalImage.src = image.src;
            modalImage.alt = image.alt;
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Lazy loading for gallery images
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });

    // Add staggered animation to gallery items
    galleryItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('fade-in');
    });
});

// Video gallery functionality
document.addEventListener('DOMContentLoaded', () => {
    const videos = document.querySelectorAll('video');
    
    videos.forEach(video => {
        // Pause other videos when one starts playing
        video.addEventListener('play', () => {
            videos.forEach(otherVideo => {
                if (otherVideo !== video && !otherVideo.paused) {
                    otherVideo.pause();
                }
            });
        });
    });
});

// Add CSS for modal and animations
const modalStyles = `
    .modal {
        display: none;
        position: fixed;
        z-index: 9999;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.9);
        animation: fadeIn 0.3s ease;
    }

    .modal-content {
        position: relative;
        margin: auto;
        padding: 0;
        width: 90%;
        max-width: 800px;
        top: 50%;
        transform: translateY(-50%);
        animation: zoomIn 0.3s ease;
    }

    .modal-content img {
        width: 100%;
        height: auto;
        border-radius: 10px;
    }

    .close {
        position: absolute;
        top: -40px;
        right: 0;
        color: white;
        font-size: 35px;
        font-weight: bold;
        cursor: pointer;
        transition: color 0.3s ease;
    }

    .close:hover {
        color: #2c5530;
    }

    .modal-caption {
        background: white;
        padding: 20px;
        border-radius: 0 0 10px 10px;
    }

    .modal-caption h3 {
        color: #2c5530;
        margin-bottom: 10px;
        font-size: 1.5rem;
    }

    .modal-caption p {
        color: #666;
        line-height: 1.6;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes zoomIn {
        from { transform: translateY(-50%) scale(0.5); }
        to { transform: translateY(-50%) scale(1); }
    }

    .gallery-filter {
        background: #f8f9fa;
        padding: 40px 0;
    }

    .filter-buttons {
        display: flex;
        justify-content: center;
        gap: 20px;
        flex-wrap: wrap;
    }

    .filter-btn {
        background: white;
        border: 2px solid #2c5530;
        color: #2c5530;
        padding: 12px 25px;
        border-radius: 25px;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
    }

    .filter-btn:hover,
    .filter-btn.active {
        background: #2c5530;
        color: white;
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(44, 85, 48, 0.3);
    }

    .video-gallery {
        padding: 80px 0;
        background: #f8f9fa;
    }

    .video-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
        gap: 40px;
    }

    .video-item {
        background: white;
        border-radius: 15px;
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        transition: transform 0.3s ease;
    }

    .video-item:hover {
        transform: translateY(-5px);
    }

    .video-item .video-container {
        position: relative;
        width: 100%;
        height: 250px;
        overflow: hidden;
    }

    .video-item video {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .video-item .video-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(transparent, rgba(0,0,0,0.8));
        color: white;
        padding: 20px;
    }

    .gallery-cta {
        background: linear-gradient(135deg, #2c5530, #4a7c59);
        color: white;
        padding: 80px 0;
        text-align: center;
    }

    .gallery-cta h2 {
        font-size: 2.5rem;
        margin-bottom: 20px;
    }

    .gallery-cta p {
        font-size: 1.2rem;
        margin-bottom: 30px;
        opacity: 0.9;
    }

    @media (max-width: 768px) {
        .filter-buttons {
            gap: 10px;
        }
        
        .filter-btn {
            padding: 10px 20px;
            font-size: 0.9rem;
        }
        
        .video-grid {
            grid-template-columns: 1fr;
        }
        
        .modal-content {
            width: 95%;
        }
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);
