// Curriculum page specific functionality
document.addEventListener('DOMContentLoaded', () => {
    // Add animation classes to curriculum cards
    const curriculumCards = document.querySelectorAll('.curriculum-card-detailed');
    curriculumCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('fade-in');
    });

    // Add animation classes to program cards
    const programCards = document.querySelectorAll('.program-card');
    programCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('slide-in-left');
    });

    // Add animation classes to activity categories
    const activityCategories = document.querySelectorAll('.activity-category');
    activityCategories.forEach((category, index) => {
        category.style.animationDelay = `${index * 0.15}s`;
        category.classList.add('slide-in-right');
    });

    // Add animation classes to assessment cards
    const assessmentCards = document.querySelectorAll('.assessment-card');
    assessmentCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });

    // Add hover effects to program cards
    programCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 20px 50px rgba(44, 85, 48, 0.2)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        });
    });

    // Add click animation to curriculum cards
    curriculumCards.forEach(card => {
        card.addEventListener('click', () => {
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add progress bars animation
    const progressBars = document.querySelectorAll('.progress-bar');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                progressBar.style.width = width + '%';
                progressObserver.unobserve(progressBar);
            }
        });
    });

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });

    // Add tooltip functionality
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = e.target.getAttribute('data-tooltip');
            document.body.appendChild(tooltip);

            const rect = e.target.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            tooltip.style.opacity = '1';
        });

        element.addEventListener('mouseleave', () => {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
});

// Add CSS for additional elements
const additionalStyles = `
    .special-programs {
        padding: 80px 0;
        background: #f8f9fa;
    }

    .programs-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin-top: 40px;
    }

    .program-card {
        background: white;
        padding: 30px;
        border-radius: 20px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        transition: all 0.3s ease;
        border-top: 4px solid #2c5530;
    }

    .program-card:hover {
        transform: translateY(-10px);
    }

    .program-icon {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, #2c5530, #4a7c59);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 20px;
    }

    .program-icon i {
        color: white;
        font-size: 2rem;
    }

    .program-card h3 {
        color: #2c5530;
        font-size: 1.5rem;
        margin-bottom: 10px;
    }

    .program-card h4 {
        color: #4a7c59;
        font-size: 1.1rem;
        margin-bottom: 15px;
        font-weight: 500;
    }

    .program-card p {
        color: #666;
        line-height: 1.6;
    }

    .co-curricular {
        padding: 80px 0;
        background: white;
    }

    .activities-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 30px;
        margin-top: 40px;
    }

    .activity-category {
        background: #f8f9fa;
        padding: 30px;
        border-radius: 15px;
        border-left: 4px solid #2c5530;
        transition: transform 0.3s ease;
    }

    .activity-category:hover {
        transform: translateY(-5px);
    }

    .activity-category h3 {
        color: #2c5530;
        font-size: 1.4rem;
        margin-bottom: 20px;
        text-align: center;
    }

    .activity-category ul {
        list-style: none;
    }

    .activity-category li {
        padding: 8px 0;
        border-bottom: 1px solid #eee;
        color: #555;
        position: relative;
        padding-left: 20px;
    }

    .activity-category li:last-child {
        border-bottom: none;
    }

    .activity-category li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: #2c5530;
        font-weight: bold;
    }

    .assessment-section {
        padding: 80px 0;
        background: #f8f9fa;
    }

    .assessment-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 30px;
        margin-top: 40px;
    }

    .assessment-card {
        background: white;
        padding: 30px;
        border-radius: 15px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        transition: transform 0.3s ease;
    }

    .assessment-card:hover {
        transform: translateY(-5px);
    }

    .assessment-card i {
        font-size: 3rem;
        color: #2c5530;
        margin-bottom: 20px;
    }

    .assessment-card h3 {
        color: #2c5530;
        font-size: 1.3rem;
        margin-bottom: 15px;
    }

    .assessment-card p {
        color: #666;
        line-height: 1.6;
    }

    .curriculum-cta {
        background: linear-gradient(135deg, #2c5530, #4a7c59);
        color: white;
        padding: 80px 0;
        text-align: center;
    }

    .curriculum-cta h2 {
        font-size: 2.5rem;
        margin-bottom: 20px;
    }

    .curriculum-cta p {
        font-size: 1.2rem;
        margin-bottom: 40px;
        opacity: 0.9;
    }

    .cta-buttons {
        display: flex;
        justify-content: center;
        gap: 20px;
        flex-wrap: wrap;
    }

    .cta-button.secondary {
        background: transparent;
        border: 2px solid white;
        color: white;
    }

    .cta-button.secondary:hover {
        background: white;
        color: #2c5530;
    }

    .tooltip {
        position: absolute;
        background: #333;
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 0.9rem;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
        pointer-events: none;
    }

    .tooltip::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 50%;
        margin-left: -5px;
        border-width: 5px;
        border-style: solid;
        border-color: #333 transparent transparent transparent;
    }

    @media (max-width: 768px) {
        .programs-grid {
            grid-template-columns: 1fr;
        }
        
        .activities-grid {
            grid-template-columns: 1fr;
        }
        
        .assessment-grid {
            grid-template-columns: 1fr;
        }
        
        .cta-buttons {
            flex-direction: column;
            align-items: center;
        }
        
        .cta-button.secondary {
            width: 200px;
        }
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
