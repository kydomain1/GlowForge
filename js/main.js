// GlowForge Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initMobileMenu();
    initSearch();
    initScrollAnimations();
    initNewsletterForm();
    initSmoothScrolling();
    initLazyLoading();
    initArticleInteractions();
    initHeroScrollIndicator();
    initNavigationEffects();
});

// Enhanced Mobile Menu Toggle
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMobile = document.querySelector('.nav-mobile');
    const mobileCloseBtn = document.querySelector('.mobile-close-btn');
    
    if (mobileToggle && navMobile) {
        // Open mobile menu
        mobileToggle.addEventListener('click', function() {
            navMobile.classList.toggle('active');
            this.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMobile.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // Close mobile menu
        if (mobileCloseBtn) {
            mobileCloseBtn.addEventListener('click', closeMobileMenu);
        }
        
        // Close when clicking overlay
        navMobile.addEventListener('click', function(e) {
            if (e.target === navMobile) {
                closeMobileMenu();
            }
        });
        
        // Close when pressing Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMobile.classList.contains('active')) {
                closeMobileMenu();
            }
        });
        
        function closeMobileMenu() {
            navMobile.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Handle mobile nav links
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                // Remove active class from all links
                mobileNavLinks.forEach(l => l.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Close menu after clicking a link (except for current page)
                if (this.href !== window.location.href) {
                    setTimeout(closeMobileMenu, 300);
                }
            });
        });
    }
}

// Search Functionality
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchInput && searchBtn) {
        // Create search suggestions container
        createSearchSuggestions(searchInput);
        // Complete articles data for search
        const articles = [
            { title: 'The Future of Sustainable Fashion: Trends Shaping 2025', category: 'Fashion & Accessories', url: 'articles/sustainable-fashion-2025.html', date: 'March 15, 2025', excerpt: 'Discover how eco-conscious fashion is revolutionizing the industry with innovative materials and ethical practices...' },
            { title: 'Morning Wellness Routines That Transform Your Day', category: 'Health & Beauty', url: 'articles/wellness-morning-routines.html', date: 'January 20, 2025', excerpt: 'Discover powerful morning rituals that set the foundation for a healthier, more balanced life...' },
            { title: 'Smart Home Innovations That Redefine Modern Living', category: 'Home & Garden', url: 'articles/smart-home-innovations.html', date: 'February 8, 2025', excerpt: 'Explore the latest in home automation technology that\'s transforming how we live...' },
            { title: 'Top Remote Work Destinations for Digital Nomads', category: 'Travel & Accommodation', url: 'articles/remote-work-destinations.html', date: 'June 12, 2025', excerpt: 'Discover the world\'s most digital nomad-friendly destinations offering perfect blends of high-speed internet...' },
            { title: 'Investment Strategies for the Modern Portfolio', category: 'Finance & Insurance', url: 'articles/investment-strategies-2025.html', date: 'August 5, 2025', excerpt: 'Navigate today\'s complex financial landscape with proven investment strategies tailored for modern investors...' },
            { title: 'The Rise of Artisanal Food Culture in Modern Dining', category: 'Food & Beverage', url: 'articles/artisanal-food-culture.html', date: 'July 22, 2025', excerpt: 'Explore the renaissance of artisanal food craftsmanship that\'s transforming modern dining experiences...' }
        ];
        
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        function performSearch() {
            const query = searchInput.value.trim();
            if (query === '') return;
            
            // Store search data in sessionStorage for the results page
            const results = articles.filter(article => 
                article.title.toLowerCase().includes(query.toLowerCase()) ||
                article.category.toLowerCase().includes(query.toLowerCase()) ||
                article.excerpt.toLowerCase().includes(query.toLowerCase())
            );
            
            // Store search results and query
            sessionStorage.setItem('searchQuery', query);
            sessionStorage.setItem('searchResults', JSON.stringify(results));
            
            // Redirect to search results page (handle different directory levels)
            const currentPath = window.location.pathname;
            let searchResultsPath = 'search-results.html';
            
            // If we're in a subdirectory (categories/ or articles/), adjust the path
            if (currentPath.includes('/categories/') || currentPath.includes('/articles/')) {
                searchResultsPath = '../search-results.html';
            }
            
            window.location.href = searchResultsPath;
        }
    }
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.category-card, .featured-main, .sidebar-article');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Newsletter Form
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const submitBtn = this.querySelector('button');
            const email = emailInput.value.trim();
            
            if (email === '') {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner"></span> Subscribing...';
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Subscribe';
                emailInput.value = '';
                showNotification('Thank you for subscribing!', 'success');
            }, 2000);
        });
    }
}

// Smooth Scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Lazy Loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('fade-in');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Article Interactions
function initArticleInteractions() {
    // Add hover effects to article cards
    const articleCards = document.querySelectorAll('.featured-main, .sidebar-article, .category-card');
    
    articleCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add reading progress indicator for articles
    if (document.body.classList.contains('article-page')) {
        initReadingProgress();
    }
}

// Reading Progress Indicator
function initReadingProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="reading-progress-bar"></div>';
    document.body.appendChild(progressBar);
    
    // Add CSS for progress bar
    const style = document.createElement('style');
    style.textContent = `
        .reading-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 3px;
            background: rgba(231, 76, 60, 0.1);
            z-index: 9999;
        }
        .reading-progress-bar {
            height: 100%;
            background: #e74c3c;
            width: 0%;
            transition: width 0.3s ease;
        }
    `;
    document.head.appendChild(style);
    
    const progressBarInner = progressBar.querySelector('.reading-progress-bar');
    
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBarInner.style.width = scrolled + '%';
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add CSS for notifications
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
        }
        .notification-success {
            background: #27ae60;
        }
        .notification-error {
            background: #e74c3c;
        }
        .notification-info {
            background: #3498db;
        }
        .notification.show {
            transform: translateX(0);
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Social Media Sharing
function shareArticle(platform, url, title) {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    let shareUrl = '';
    
    switch (platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
            break;
        case 'pinterest':
            shareUrl = `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// Newsletter popup (optional)
function initNewsletterPopup() {
    const popup = document.createElement('div');
    popup.className = 'newsletter-popup';
    popup.innerHTML = `
        <div class="newsletter-popup-content">
            <button class="newsletter-popup-close">&times;</button>
            <h3>Stay Updated!</h3>
            <p>Subscribe to our newsletter for the latest articles and exclusive content.</p>
            <form class="newsletter-popup-form">
                <input type="email" placeholder="Enter your email" required>
                <button type="submit">Subscribe</button>
            </form>
        </div>
    `;
    
    // Add CSS for popup
    const style = document.createElement('style');
    style.textContent = `
        .newsletter-popup {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        .newsletter-popup.show {
            opacity: 1;
            visibility: visible;
        }
        .newsletter-popup-content {
            background: white;
            padding: 2rem;
            border-radius: 8px;
            max-width: 400px;
            width: 90%;
            text-align: center;
            position: relative;
        }
        .newsletter-popup-close {
            position: absolute;
            top: 10px;
            right: 15px;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #999;
        }
        .newsletter-popup-form {
            margin-top: 1rem;
        }
        .newsletter-popup-form input {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid #ddd;
            border-radius: 4px;
            margin-bottom: 1rem;
        }
        .newsletter-popup-form button {
            background: #e74c3c;
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 4px;
            cursor: pointer;
            width: 100%;
        }
    `;
    document.head.appendChild(style);
    
    // Show popup after 30 seconds (optional)
    setTimeout(() => {
        if (!localStorage.getItem('newsletter-popup-shown')) {
            document.body.appendChild(popup);
            setTimeout(() => popup.classList.add('show'), 100);
        }
    }, 30000);
    
    // Handle popup interactions
    popup.addEventListener('click', function(e) {
        if (e.target === popup || e.target.classList.contains('newsletter-popup-close')) {
            popup.classList.remove('show');
            setTimeout(() => document.body.removeChild(popup), 300);
            localStorage.setItem('newsletter-popup-shown', 'true');
        }
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Search Suggestions
function createSearchSuggestions(searchInput) {
    // Popular search terms
    const popularSearches = [
        'fashion', 'sustainable fashion', 'wellness', 'morning routine', 
        'smart home', 'home automation', 'travel', 'remote work', 
        'digital nomad', 'investment', 'finance', 'food', 'artisanal', 
        'health', 'beauty', 'garden', 'lifestyle'
    ];
    
    // Create suggestions container
    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.className = 'search-suggestions';
    suggestionsContainer.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        border: 1px solid #ddd;
        border-top: none;
        border-radius: 0 0 8px 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 1000;
        display: none;
        max-height: 200px;
        overflow-y: auto;
    `;
    
    // Make search container relative
    const searchContainer = searchInput.closest('.search-container');
    if (searchContainer) {
        searchContainer.style.position = 'relative';
        searchContainer.appendChild(suggestionsContainer);
    }
    
    // Show suggestions on input
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            suggestionsContainer.style.display = 'none';
            return;
        }
        
        // Filter suggestions
        const filteredSuggestions = popularSearches.filter(term => 
            term.toLowerCase().includes(query)
        );
        
        if (filteredSuggestions.length > 0) {
            suggestionsContainer.innerHTML = filteredSuggestions
                .slice(0, 5) // Show max 5 suggestions
                .map(term => `
                    <div class="suggestion-item" style="padding: 0.5rem 1rem; cursor: pointer; border-bottom: 1px solid #eee; transition: background 0.2s;">
                        <i class="fas fa-search" style="color: #ccc; margin-right: 0.5rem;"></i>
                        ${term}
                    </div>
                `).join('');
                
            suggestionsContainer.style.display = 'block';
            
            // Add click handlers to suggestions
            suggestionsContainer.querySelectorAll('.suggestion-item').forEach(item => {
                item.addEventListener('mouseenter', function() {
                    this.style.backgroundColor = '#f8f9fa';
                });
                
                item.addEventListener('mouseleave', function() {
                    this.style.backgroundColor = 'white';
                });
                
                item.addEventListener('click', function() {
                    const suggestionText = this.textContent.trim();
                    searchInput.value = suggestionText;
                    suggestionsContainer.style.display = 'none';
                    
                    // Trigger search
                    const event = new Event('keypress');
                    event.key = 'Enter';
                    searchInput.dispatchEvent(event);
                });
            });
        } else {
            suggestionsContainer.style.display = 'none';
        }
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchContainer.contains(e.target)) {
            suggestionsContainer.style.display = 'none';
        }
    });
    
    // Hide suggestions when input loses focus (with delay for clicks)
    searchInput.addEventListener('blur', function() {
        setTimeout(() => {
            suggestionsContainer.style.display = 'none';
        }, 200);
    });
}

// Hero Scroll Indicator
function initHeroScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const featuredSection = document.getElementById('featured');
            if (featuredSection) {
                featuredSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
        
        // Hide scroll indicator when user scrolls past hero + parallax effect
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && heroContent) {
            window.addEventListener('scroll', throttle(function() {
                const heroBottom = hero.offsetTop + hero.offsetHeight;
                const scrollPosition = window.pageYOffset;
                const scrollPercent = scrollPosition / heroBottom;
                
                // Fade out scroll indicator
                if (scrollPosition > heroBottom * 0.3) {
                    scrollIndicator.style.opacity = Math.max(0, 1 - (scrollPosition / (heroBottom * 0.6)));
                } else {
                    scrollIndicator.style.opacity = '1';
                }
                
                // Parallax effect for hero content
                if (scrollPosition < heroBottom) {
                    heroContent.style.transform = `translateY(${scrollPosition * 0.3}px)`;
                    heroContent.style.opacity = Math.max(0.3, 1 - scrollPercent * 1.2);
                }
                
                // Floating shapes movement
                const shapes = document.querySelectorAll('.floating-shape');
                shapes.forEach((shape, index) => {
                    const speed = 0.2 + (index * 0.1);
                    shape.style.transform = `translateY(${scrollPosition * speed}px)`;
                });
            }, 10));
        }
    }
}

// CTA Button Interactions
function initHeroCTA() {
    const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary');
    
    ctaButtons.forEach(button => {
        // Add ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255,255,255,0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Animated Counter for Hero Stats
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateStatCounter = (element, target, suffix) => {
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                if (suffix === 'K+') {
                    element.textContent = (target / 1000) + 'K+';
                } else {
                    element.textContent = target + '+';
                }
                clearInterval(timer);
            } else {
                if (suffix === 'K+') {
                    element.textContent = Math.floor(current / 1000) + 'K+';
                } else {
                    element.textContent = Math.floor(current) + '+';
                }
            }
        }, 30);
    };
    
    // Observer to trigger animation when stats come into view
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const originalText = element.textContent;
                
                // Parse different number formats (500+, 50K+, etc.)
                let targetNumber = 0;
                let suffix = '';
                
                if (originalText.includes('K')) {
                    targetNumber = parseInt(originalText.replace(/[^0-9]/g, '')) * 1000;
                    suffix = 'K+';
                } else {
                    targetNumber = parseInt(originalText.replace(/[^0-9]/g, ''));
                    suffix = '+';
                }
                
                if (targetNumber > 0) {
                    element.textContent = originalText.includes('K') ? '0K+' : '0+';
                    setTimeout(() => {
                        animateStatCounter(element, targetNumber, suffix);
                    }, 200);
                }
                
                statsObserver.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });
}

// Performance monitoring
window.addEventListener('load', function() {
    console.log('GlowForge website loaded successfully!');
    
    // Initialize CTA effects after load
    initHeroCTA();
    
    // Initialize stat counters
    initStatCounters();
    
    // Log performance metrics
    if (window.performance && window.performance.timing) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        console.log(`Page load time: ${loadTime}ms`);
    }
});

// Enhanced Navigation Effects
function initNavigationEffects() {
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Header scroll effect
    let lastScrollTop = 0;
    window.addEventListener('scroll', throttle(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class for styling
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide header on scroll down, show on scroll up (optional)
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, 10));
    
    // Active navigation highlighting based on current page
    const currentPath = window.location.pathname;
    navLinks.forEach(link => {
        const linkPath = new URL(link.href).pathname;
        
        if (currentPath === linkPath || 
            (currentPath.includes('/categories/') && linkPath.includes('/categories/') && 
             currentPath.split('/').pop() === linkPath.split('/').pop())) {
            link.classList.add('active');
        } else if (currentPath === '/index.html' || currentPath === '/' || currentPath === '') {
            if (linkPath === '/index.html' || linkPath === '/' || linkPath.includes('index.html')) {
                link.classList.add('active');
            }
        }
    });
    
    // Enhanced nav link interactions
    navLinks.forEach(link => {
        // Add ripple effect on click
        link.addEventListener('click', function(e) {
            // Don't add ripple to mobile menu toggle
            if (this.classList.contains('mobile-menu-toggle')) return;
            
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: navRipple 0.6s ease-out;
                pointer-events: none;
                z-index: 0;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for navigation ripple effect
    if (!document.querySelector('#nav-ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'nav-ripple-styles';
        style.textContent = `
            @keyframes navRipple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            
            .header.scrolled {
                background: rgba(255, 255, 255, 0.98);
                box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
            }
            
            .header.scrolled .logo-glow {
                animation-duration: 2s;
            }
        `;
        document.head.appendChild(style);
    }
}
