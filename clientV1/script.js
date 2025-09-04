// Google Analytics GA4 Tracking Functions
function trackWhatsAppClick() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            'event_category': 'Contact',
            'event_label': 'WhatsApp Button',
            'value': 1
        });
    }
    
    // Track in console for development
    console.log('WhatsApp button clicked - tracked for analytics');
}

function trackCallClick() {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            'event_category': 'Contact',
            'event_label': 'Call Button',
            'value': 1
        });
    }
    
    // Track in console for development
    console.log('Call button clicked - tracked for analytics');
}

// Function to open WhatsApp with pre-filled order message
function openWhatsApp() {
    const phoneNumber = '916001692066';
    const message = encodeURIComponent('Hi! I would like to order a customized sweet gift box for ₹300. Can you please provide more details about delivery and customization options?');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    // Track the WhatsApp order button click
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            'event_category': 'Order',
            'event_label': 'Order Now Button - WhatsApp',
            'value': 1
        });
    }
    
    // Track in console for development
    console.log('Order Now button clicked - redirecting to WhatsApp');
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
}

// Track page views for different sections
function trackSectionView(sectionName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'view', {
            'event_category': 'Page Section',
            'event_label': sectionName,
            'value': 1
        });
    }
}

// Smooth scrolling functionality
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

function scrollToProducts() {
    scrollToSection('#products');
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
        
        // Close menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }
}

// Header scroll effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Intersection Observer for section tracking
function initSectionTracking() {
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-50px 0px -50px 0px'
    };
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionName = entry.target.id;
                trackSectionView(sectionName);
                
                // Add animation class
                entry.target.classList.add('section-visible');
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Add loading animation to buttons
function initButtonAnimations() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!this.classList.contains('btn-whatsapp') && !this.classList.contains('btn-call')) {
                // Add loading state
                this.classList.add('loading');
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                
                // Remove loading state after animation
                setTimeout(() => {
                    this.classList.remove('loading');
                    this.innerHTML = this.dataset.originalText || this.innerHTML;
                }, 1000);
            }
        });
        
        // Store original text
        this.dataset.originalText = this.innerHTML;
    });
}

// Parallax effect for hero section
function initParallax() {
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroImage.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Add festive badges to products
function addFestiveBadges() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach((card, index) => {
        const badge = document.createElement('div');
        badge.className = 'festive-badge';
        
        const badges = ['🎉 Best Seller', '⭐ Premium', '🎁 Perfect Gift'];
        badge.textContent = badges[index] || '🎉 Special';
        
        badge.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: linear-gradient(135deg, #ff6b6b, #ee5a24);
            color: white;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            z-index: 10;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        `;
        
        card.style.position = 'relative';
        card.appendChild(badge);
    });
}

// Add countdown timer for limited offer
function initCountdownTimer() {
    const offerBanner = document.querySelector('.offer-banner');
    
    if (offerBanner) {
        // Set end date (24 hours from now)
        const endDate = new Date();
        endDate.setHours(endDate.getHours() + 24);
        
        const timerElement = document.createElement('div');
        timerElement.className = 'countdown-timer';
        timerElement.style.cssText = `
            font-size: 0.9rem;
            margin-top: 5px;
            font-weight: 400;
        `;
        
        offerBanner.appendChild(timerElement);
        
        function updateTimer() {
            const now = new Date();
            const distance = endDate - now;
            
            if (distance > 0) {
                const hours = Math.floor(distance / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);
                
                timerElement.innerHTML = `⏰ Offer ends in: ${hours}h ${minutes}m ${seconds}s`;
            } else {
                timerElement.innerHTML = '⏰ Offer Expired!';
                offerBanner.style.background = 'linear-gradient(135deg, #95a5a6, #7f8c8d)';
            }
        }
        
        updateTimer();
        setInterval(updateTimer, 1000);
    }
}

// Add floating notification for new visitors
function showWelcomeNotification() {
    if (!localStorage.getItem('giftabite_visited')) {
        setTimeout(() => {
            const notification = document.createElement('div');
            notification.className = 'welcome-notification';
            notification.innerHTML = `
                <div class="notification-content">
                    <h4>🎉 Welcome to Gift A Bite!</h4>
                    <p>Get 10% off your first order! Use code: WELCOME10</p>
                    <button class="notification-close">×</button>
                </div>
            `;
            
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                border: 2px solid var(--primary-color);
                border-radius: 12px;
                padding: 20px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.15);
                z-index: 1001;
                max-width: 300px;
                animation: slideInRight 0.5s ease-out;
            `;
            
            document.body.appendChild(notification);
            
            // Close button functionality
            const closeBtn = notification.querySelector('.notification-close');
            closeBtn.addEventListener('click', () => {
                notification.remove();
            });
            
            // Auto-remove after 10 seconds
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 10000);
            
            // Mark as visited
            localStorage.setItem('giftabite_visited', 'true');
        }, 3000);
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Gift A Bite website loaded successfully!');
    
    // Initialize all features
    initMobileMenu();
    initHeaderScroll();
    initSectionTracking();
    initLazyLoading();
    initButtonAnimations();
    initParallax();
    addFestiveBadges();
    initCountdownTimer();
    showWelcomeNotification();
    
    // Track page load
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            'page_title': 'Gift A Bite - Premium Sweet Gift Boxes',
            'page_location': window.location.href
        });
    }
    
    // Add scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const animationObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.product-card, .occasion-card, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        animationObserver.observe(el);
    });
    
    // Add CSS for notification
    const style = document.createElement('style');
    style.textContent = `
        .notification-close {
            position: absolute;
            top: 10px;
            right: 10px;
            background: none;
            border: none;
            font-size: 20px;
            cursor: pointer;
            color: var(--text-light);
        }
        
        .notification-close:hover {
            color: var(--primary-color);
        }
        
        .welcome-notification h4 {
            margin-bottom: 10px;
            color: var(--primary-color);
        }
        
        .welcome-notification p {
            margin-bottom: 0;
            color: var(--text-light);
        }
    `;
    document.head.appendChild(style);
});

// Track form submissions (if any forms are added later)
function trackFormSubmission(formName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'form_submit', {
            'event_category': 'Form',
            'event_label': formName,
            'value': 1
        });
    }
}

// Track social media clicks
function trackSocialClick(platform) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', {
            'event_category': 'Social Media',
            'event_label': platform,
            'value': 1
        });
    }
}

// Add social media tracking
document.addEventListener('DOMContentLoaded', function() {
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const platform = this.querySelector('i').className.includes('facebook') ? 'Facebook' :
                           this.querySelector('i').className.includes('instagram') ? 'Instagram' :
                           this.querySelector('i').className.includes('youtube') ? 'YouTube' : 'Social';
            trackSocialClick(platform);
        });
    });
});

// Performance monitoring
window.addEventListener('load', function() {
    if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0];
        const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'timing_complete', {
                'name': 'load',
                'value': loadTime,
                'event_category': 'Performance'
            });
        }
        
        console.log(`Page load time: ${loadTime}ms`);
    }
});

// Error tracking
window.addEventListener('error', function(e) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'exception', {
            'description': e.message,
            'fatal': false
        });
    }
    
    console.error('Website error:', e.message);
});

// Export functions for global access
window.GiftABite = {
    trackWhatsAppClick,
    trackCallClick,
    scrollToProducts,
    scrollToSection,
    trackFormSubmission,
    trackSocialClick
};
