// SecurePath Landing Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    initSmoothScrolling();
    
    // Initialize FAQ functionality
    initFAQ();
    
    // Initialize click tracking for compliance
    initClickTracking();
    
    // Initialize mobile menu if needed
    initMobileOptimizations();
});

/**
 * Initialize smooth scrolling for navigation links
 */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Initialize FAQ toggle functionality
 */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            // Remove any existing onclick handlers to prevent conflicts
            question.removeAttribute('onclick');
            
            question.addEventListener('click', function(e) {
                e.preventDefault();
                toggleFaqItem(item);
            });
        }
    });
}

/**
 * Toggle FAQ item function
 */
function toggleFaqItem(faqItem) {
    const allFaqItems = document.querySelectorAll('.faq-item');
    
    // Close other FAQ items
    allFaqItems.forEach(item => {
        if (item !== faqItem && item.classList.contains('active')) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current item
    faqItem.classList.toggle('active');
}

/**
 * Global FAQ toggle function (called from HTML onclick as fallback)
 */
function toggleFaq(button) {
    const faqItem = button.closest('.faq-item');
    if (faqItem) {
        toggleFaqItem(faqItem);
    }
}

/**
 * Initialize click tracking for ad compliance and analytics
 */
function initClickTracking() {
    // Track phone number clicks
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('phone_click', {
                location: this.closest('section')?.className || 'unknown',
                text: this.textContent.trim()
            });
        });
    });
    
    // Track product CTA clicks
    const productButtons = document.querySelectorAll('.product-card .btn');
    productButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard?.querySelector('h4')?.textContent || 'unknown';
            
            trackEvent('product_cta_click', {
                product: productName,
                price: productCard?.querySelector('.price')?.textContent || 'unknown'
            });
        });
    });
    
    // Track FAQ interactions
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            trackEvent('faq_interaction', {
                question: this.textContent.replace(/\+|-/, '').trim()
            });
        });
    });
}

/**
 * Simple event tracking function (compliant with ad networks)
 */
function trackEvent(eventName, eventData = {}) {
    // This is a placeholder for analytics tracking
    // In a real implementation, you would send this data to your analytics service
    // Make sure any tracking complies with privacy regulations and ad network policies
    
    if (typeof gtag !== 'undefined') {
        // Google Analytics 4 tracking (if gtag is loaded)
        gtag('event', eventName, eventData);
    } else if (typeof fbq !== 'undefined') {
        // Facebook Pixel tracking (if fbq is loaded)
        fbq('trackCustom', eventName, eventData);
    }
    
    // Console log for development (remove in production)
    console.log('Event tracked:', eventName, eventData);
}

/**
 * Initialize mobile-specific optimizations
 */
function initMobileOptimizations() {
    // Add touch-friendly hover effects for mobile
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        
        // Handle product card interactions on mobile
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            card.addEventListener('touchstart', function() {
                // Add a brief highlight effect for better mobile UX
                this.style.transform = 'translateY(-2px) scale(1.01)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            });
        });
    }
    
    // Optimize phone number display for mobile
    optimizePhoneDisplay();
    
    // Handle orientation changes
    window.addEventListener('orientationchange', function() {
        setTimeout(() => {
            // Recalculate any position-dependent elements
            window.scrollTo(window.scrollX, window.scrollY);
        }, 500);
    });
}

/**
 * Optimize phone number display and functionality
 */
function optimizePhoneDisplay() {
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    
    phoneLinks.forEach(link => {
        // Add ARIA labels for accessibility
        if (!link.getAttribute('aria-label')) {
            link.setAttribute('aria-label', 'Call SecurePath at ' + link.textContent.trim());
        }
        
        // Add visual feedback on interaction
        link.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        link.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

/**
 * Handle form submissions (if any forms are added later)
 */
function handleFormSubmissions() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            // Add form validation and tracking here
            const formData = new FormData(this);
            const formType = this.getAttribute('data-form-type') || 'contact';
            
            trackEvent('form_submission', {
                form_type: formType,
                page_url: window.location.href
            });
        });
    });
}

/**
 * Initialize intersection observer for scroll-based animations (optional)
 */
function initScrollAnimations() {
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Observe elements that should animate in
        const animatedElements = document.querySelectorAll('.product-card, .trust-item, .testimonial');
        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
}

/**
 * Add keyboard navigation support for better accessibility
 */
function initKeyboardNavigation() {
    // Handle keyboard navigation for FAQ items
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const faqItem = this.closest('.faq-item');
                if (faqItem) {
                    toggleFaqItem(faqItem);
                }
            }
        });
    });
    
    // Handle escape key to close FAQ items
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeFaqItems = document.querySelectorAll('.faq-item.active');
            activeFaqItems.forEach(item => {
                item.classList.remove('active');
            });
        }
    });
}

/**
 * Initialize all accessibility features
 */
function initAccessibilityFeatures() {
    initKeyboardNavigation();
    
    // Add skip link functionality
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.focus();
                targetElement.scrollIntoView();
            }
        });
    }
}

// Initialize accessibility features when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initAccessibilityFeatures();
});

// Performance optimization: lazy load images if any are added later
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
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
        
        const lazyImages = document.querySelectorAll('img.lazy');
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Error handling for production
window.addEventListener('error', function(e) {
    // Log errors for debugging (remove or modify for production)
    console.error('JavaScript error:', e.error);
    
    // Track errors if analytics is available
    trackEvent('javascript_error', {
        message: e.message,
        filename: e.filename,
        lineno: e.lineno
    });
});

// Export functions for potential external use
window.SecurePathLanding = {
    toggleFaq,
    toggleFaqItem,
    trackEvent,
    initScrollAnimations,
    initLazyLoading
};
Asset 3 of 4