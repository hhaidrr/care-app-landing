// Dynamic Theme Switching Based on Scroll Position
class CareApp {
    constructor() {
        this.currentMode = 'care';
        this.isTransitioning = false;
        this.init();
    }

    init() {
        this.setupScrollListener();
        this.setupSmoothScrolling();
        this.setupAnimations();
        this.updateTheme('care');
    }

    setupScrollListener() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    handleScroll() {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        
        // Calculate scroll percentage
        const scrollPercentage = scrollY / (documentHeight - windowHeight);
        
        // Define transition points
        const careToFocusTransition = 0.3; // 30% scroll
        const focusToCareTransition = 0.7; // 70% scroll
        
        if (scrollPercentage < careToFocusTransition && this.currentMode !== 'care') {
            this.switchToCareMode();
        } else if (scrollPercentage >= careToFocusTransition && scrollPercentage < focusToCareTransition && this.currentMode !== 'focus') {
            this.switchToFocusMode();
        } else if (scrollPercentage >= focusToCareTransition && this.currentMode !== 'care') {
            this.switchToCareMode();
        }
        
        // Update phone mockup based on scroll
        this.updatePhoneMockup(scrollPercentage);
    }

    switchToCareMode() {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        this.currentMode = 'care';
        this.updateTheme('care');
        
        // Add transition class for smooth animation
        document.body.classList.add('transitioning-to-care');
        
        setTimeout(() => {
            document.body.classList.remove('transitioning-to-care');
            this.isTransitioning = false;
        }, 600);
    }

    switchToFocusMode() {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        this.currentMode = 'focus';
        this.updateTheme('focus');
        
        // Add transition class for smooth animation
        document.body.classList.add('transitioning-to-focus');
        
        setTimeout(() => {
            document.body.classList.remove('transitioning-to-focus');
            this.isTransitioning = false;
        }, 600);
    }

    updateTheme(mode) {
        const root = document.documentElement;
        
        if (mode === 'care') {
            root.style.setProperty('--current-bg', 'var(--care-bg)');
            root.style.setProperty('--current-primary', 'var(--care-primary)');
            root.style.setProperty('--current-secondary', 'var(--care-secondary)');
            root.style.setProperty('--current-accent', 'var(--care-accent)');
            root.style.setProperty('--current-text', 'var(--care-text)');
            root.style.setProperty('--current-text-light', 'var(--care-text-light)');
        } else {
            root.style.setProperty('--current-bg', 'var(--focus-bg)');
            root.style.setProperty('--current-primary', 'var(--focus-primary)');
            root.style.setProperty('--current-secondary', 'var(--focus-secondary)');
            root.style.setProperty('--current-accent', 'var(--focus-accent)');
            root.style.setProperty('--current-text', 'var(--focus-text)');
            root.style.setProperty('--current-text-light', 'var(--focus-text-light)');
        }
    }

    updatePhoneMockup(scrollPercentage) {
        const phoneScreen = document.querySelector('.phone-screen');
        const modeIndicator = document.querySelector('.mode-indicator');
        const modeIcon = document.querySelector('.mode-icon');
        const modeText = document.querySelector('.mode-text');
        const appContent = document.querySelector('.app-content');
        
        if (!phoneScreen || !modeIndicator || !appContent) return;
        
        // Determine current mode based on scroll
        const isFocusMode = scrollPercentage >= 0.3 && scrollPercentage < 0.7;
        
        if (isFocusMode) {
            // Focus mode content
            modeIcon.textContent = '🎯';
            modeText.textContent = 'Focus Mode';
            modeIndicator.className = 'mode-indicator focus-mode';
            appContent.innerHTML = `
                <h3>Ready to focus?</h3>
                <p>Let's block distractions and achieve your goals today.</p>
            `;
        } else {
            // Care mode content
            modeIcon.textContent = '💚';
            modeText.textContent = 'Care Mode';
            modeIndicator.className = 'mode-indicator care-mode';
            appContent.innerHTML = `
                <h3>How are you feeling today?</h3>
                <p>Take a moment to breathe and check in with yourself.</p>
            `;
        }
    }

    setupSmoothScrolling() {
        // Smooth scrolling for navigation links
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
    }

    setupAnimations() {
        // Intersection Observer for fade-in animations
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

        // Observe elements for animation
        document.querySelectorAll('.feature-card, .mode-content, .transition-content').forEach(el => {
            observer.observe(el);
        });
    }
}

// Parallax effect for hero section
class ParallaxEffect {
    constructor() {
        this.setupParallax();
    }

    setupParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.phone-mockup, .care-illustration, .focus-illustration');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }
}

// Button interactions
class ButtonInteractions {
    constructor() {
        this.setupButtonEffects();
    }

    setupButtonEffects() {
        // Add ripple effect to buttons
        document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
            button.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.classList.add('ripple');
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CareApp();
    new ParallaxEffect();
    new ButtonInteractions();
    
    // Add loading animation
    document.body.classList.add('loaded');
});

// Add CSS for animations and effects
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.8s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .transitioning-to-care {
        transition: all 0.6s ease;
    }
    
    .transitioning-to-focus {
        transition: all 0.6s ease;
    }
    
    .loaded {
        opacity: 1;
    }
    
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
`;
document.head.appendChild(style);
