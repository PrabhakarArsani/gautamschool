// Counter animation for statistics (runs shortly after load, no observer)
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    const duration = 2000;
    const stepMs = 50;
    const steps = Math.max(1, Math.floor(duration / stepMs));

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const suffix = counter.getAttribute('data-suffix') || '';
        if (isNaN(target)) return;

        let current = 0;
        const stepValue = target / steps;
        let step = 0;

        const interval = setInterval(() => {
            step += 1;
            current = Math.min(Math.floor(stepValue * step), target);
            counter.textContent = current + suffix;
            if (step >= steps || current >= target) {
                counter.textContent = target + suffix;
                clearInterval(interval);
            }
        }, stepMs);
    });
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Counter animation optional - uncomment to count up from 0; HTML already shows final numbers
    // animateCounters();

    // Add animation classes to timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
        item.classList.add('fade-in');
    });
    
    // Add animation classes to facility cards
    const facilityCards = document.querySelectorAll('.facility-card');
    facilityCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });
    
    // Add animation classes to mission/vision cards
    const missionCards = document.querySelectorAll('.mission-card, .vision-card, .values-card');
    missionCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
        card.classList.add('slide-in-left');
    });
    
    // Add animation classes to achievement items
    const achievementItems = document.querySelectorAll('.achievement-item');
    achievementItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('slide-in-right');
    });
});

// Parallax effect for page header
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('.page-header');
    
    if (header) {
        const speed = 0.5;
        header.style.transform = `translateY(${scrolled * speed}px)`;
    }
});

// Image lazy loading for chairman photo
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
