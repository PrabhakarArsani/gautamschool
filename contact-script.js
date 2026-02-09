// Contact page specific functionality
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = document.querySelector('.btn-text');
    const btnLoading = document.querySelector('.btn-loading');

    // Form validation and submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            submitForm();
        }
    });

    // Form validation
    function validateForm() {
        const requiredFields = contactForm.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('error');
                isValid = false;
            } else {
                field.classList.remove('error');
            }
        });

        // Email validation
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value && !emailRegex.test(email.value)) {
            email.classList.add('error');
            isValid = false;
        }

        // Phone validation
        const phone = document.getElementById('phone');
        const phoneRegex = /^[0-9]{10}$/;
        if (phone.value && !phoneRegex.test(phone.value.replace(/\s/g, ''))) {
            phone.classList.add('error');
            isValid = false;
        }

        return isValid;
    }

    // Submit form
    function submitForm() {
        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-block';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            // Hide loading state
            btnText.style.display = 'inline-block';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;

            // Show success message
            showNotification('Thank you for your message! We will get back to you soon.', 'success');
            contactForm.reset();
        }, 2000);
    }

    // Notification system
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }

    // FAQ functionality
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-question i');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-question i').className = 'fas fa-plus';
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                icon.className = 'fas fa-minus';
            }
        });
    });

    // Add animation classes to elements
    const contactCards = document.querySelectorAll('.contact-info-card');
    contactCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in');
    });

    const processSteps = document.querySelectorAll('.process-step');
    processSteps.forEach((step, index) => {
        step.style.animationDelay = `${index * 0.15}s`;
        step.classList.add('slide-in-left');
    });

    const faqItems_anim = document.querySelectorAll('.faq-item');
    faqItems_anim.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        item.classList.add('fade-in');
    });

    // Real-time form validation
    const formInputs = contactForm.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                input.classList.add('error');
            } else {
                input.classList.remove('error');
            }
        });

        input.addEventListener('input', () => {
            if (input.classList.contains('error') && input.value.trim()) {
                input.classList.remove('error');
            }
        });
    });

    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        e.target.value = value;
    });

    // Auto-resize textarea
    const textarea = document.getElementById('message');
    textarea.addEventListener('input', () => {
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
    });
});

// Add CSS for contact page specific elements
const contactStyles = `
    .contact-form-section {
        padding: 80px 0;
        background: #f8f9fa;
    }

    .contact-form-container {
        max-width: 800px;
        margin: 0 auto;
    }

    .form-header {
        text-align: center;
        margin-bottom: 50px;
    }

    .form-header h2 {
        color: #2c5530;
        font-size: 2.5rem;
        margin-bottom: 15px;
    }

    .form-header p {
        color: #666;
        font-size: 1.1rem;
    }

    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin-bottom: 20px;
    }

    .form-group {
        margin-bottom: 25px;
    }

    .form-group label {
        display: block;
        margin-bottom: 8px;
        color: #333;
        font-weight: 500;
    }

    .form-group input,
    .form-group textarea,
    .form-group select {
        width: 100%;
        padding: 15px;
        border: 2px solid #eee;
        border-radius: 10px;
        font-size: 1rem;
        transition: all 0.3s ease;
        font-family: 'Poppins', sans-serif;
    }

    .form-group input:focus,
    .form-group textarea:focus,
    .form-group select:focus {
        outline: none;
        border-color: #2c5530;
        box-shadow: 0 0 0 3px rgba(44, 85, 48, 0.1);
    }

    .form-group input.error,
    .form-group textarea.error,
    .form-group select.error {
        border-color: #dc3545;
        box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
    }

    .checkbox-label {
        display: flex;
        align-items: center;
        cursor: pointer;
        font-size: 0.9rem;
        color: #666;
    }

    .checkbox-label input[type="checkbox"] {
        width: auto;
        margin-right: 10px;
    }

    .submit-btn {
        background: linear-gradient(135deg, #2c5530, #4a7c59);
        color: white;
        border: none;
        padding: 15px 40px;
        border-radius: 50px;
        font-size: 1.1rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        width: 100%;
        position: relative;
        overflow: hidden;
    }

    .submit-btn:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(44, 85, 48, 0.3);
    }

    .submit-btn:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }

    .map-section {
        padding: 80px 0;
        background: white;
    }

    .map-container {
        margin-top: 40px;
    }

    .map-placeholder {
        background: #f8f9fa;
        border: 2px dashed #2c5530;
        border-radius: 15px;
        padding: 60px 20px;
        text-align: center;
        color: #666;
    }

    .map-placeholder i {
        font-size: 4rem;
        color: #2c5530;
        margin-bottom: 20px;
    }

    .map-placeholder h3 {
        color: #2c5530;
        font-size: 1.5rem;
        margin-bottom: 15px;
    }

    .map-placeholder p {
        margin-bottom: 20px;
        line-height: 1.6;
    }

    .map-link {
        display: inline-block;
        background: #2c5530;
        color: white;
        padding: 12px 25px;
        border-radius: 25px;
        text-decoration: none;
        font-weight: 600;
        transition: all 0.3s ease;
    }

    .map-link:hover {
        background: #4a7c59;
        transform: translateY(-2px);
    }

    .admission-process {
        padding: 80px 0;
        background: #f8f9fa;
    }

    .process-steps {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 30px;
        margin-top: 40px;
    }

    .process-step {
        background: white;
        padding: 30px;
        border-radius: 15px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        transition: transform 0.3s ease;
        position: relative;
    }

    .process-step:hover {
        transform: translateY(-5px);
    }

    .step-number {
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #2c5530, #4a7c59);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        font-weight: 700;
        margin: 0 auto 20px;
    }

    .step-content h3 {
        color: #2c5530;
        font-size: 1.3rem;
        margin-bottom: 15px;
    }

    .step-content p {
        color: #666;
        line-height: 1.6;
    }

    .faq-section {
        padding: 80px 0;
        background: white;
    }

    .faq-container {
        max-width: 800px;
        margin: 0 auto;
        margin-top: 40px;
    }

    .faq-item {
        background: #f8f9fa;
        border-radius: 10px;
        margin-bottom: 20px;
        overflow: hidden;
        transition: all 0.3s ease;
    }

    .faq-item.active {
        background: white;
        box-shadow: 0 5px 20px rgba(0,0,0,0.1);
    }

    .faq-question {
        padding: 20px;
        cursor: pointer;
        display: flex;
        justify-content: space-between;
        align-items: center;
        transition: all 0.3s ease;
    }

    .faq-question:hover {
        background: rgba(44, 85, 48, 0.05);
    }

    .faq-question h3 {
        color: #2c5530;
        font-size: 1.2rem;
        margin: 0;
    }

    .faq-question i {
        color: #2c5530;
        font-size: 1.2rem;
        transition: transform 0.3s ease;
    }

    .faq-answer {
        padding: 0 20px;
        max-height: 0;
        overflow: hidden;
        transition: all 0.3s ease;
    }

    .faq-item.active .faq-answer {
        padding: 0 20px 20px;
        max-height: 500px;
    }

    .faq-answer p {
        color: #666;
        line-height: 1.6;
        margin: 0;
    }

    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    }

    .notification.show {
        transform: translateX(0);
    }

    .notification.success {
        background: #28a745;
    }

    .notification.error {
        background: #dc3545;
    }

    @media (max-width: 768px) {
        .form-row {
            grid-template-columns: 1fr;
        }
        
        .process-steps {
            grid-template-columns: 1fr;
        }
        
        .notification {
            right: 10px;
            left: 10px;
            transform: translateY(-100px);
        }
        
        .notification.show {
            transform: translateY(0);
        }
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = contactStyles;
document.head.appendChild(styleSheet);
