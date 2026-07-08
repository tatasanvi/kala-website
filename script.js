/* ========================================
   KALA CORPORATION — JAVASCRIPT
   ========================================= */

// WhatsApp Business Number (Placez votre numéro ici)
const WHATSAPP_NUMBER = '22893234515'; // À remplacer par le vrai numéro
const WHATSAPP_MESSAGE = 'Bonjour KALA Corporation, je suis intéressé(e) par vos services.';

// ========== UTILITY FUNCTIONS ==========
function ready(fn) {
    if (document.readyState !== 'loading') {
        fn();
    } else {
        document.addEventListener('DOMContentLoaded', fn);
    }
}

function initializeWhatsAppLinks() {
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    
    document.querySelectorAll('[data-whatsapp="true"]').forEach(link => {
        link.href = whatsappUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
    });
}

// ========== NAVBAR MOBILE MENU ==========
function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const menu = document.querySelector('.navbar__menu');
    
    if (!toggle || !menu) return;
    
    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
    });
    
    // Close menu when a link is clicked
    menu.querySelectorAll('.navbar__link').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
        });
    });
}

// ========== NAVBAR STICKY EFFECT ==========
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
}

// ========== SCROLL REVEAL ANIMATION ==========
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.service-card, .persona-card, .differentiator-item, .process__step'
    );

    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-reveal');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });
}

// ========== COUNTER ANIMATION ==========
function initCounterAnimation() {
    const metrics = document.querySelectorAll('.metric__value');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                const value = entry.target.textContent;
                const numericValue = parseInt(value.replace(/\D/g, ''));
                const suffix = value.replace(/[0-9]/g, '');

                animateCounter(entry.target, numericValue, suffix);
                entry.target.dataset.counted = 'true';
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    metrics.forEach((metric) => {
        counterObserver.observe(metric);
    });
}

function animateCounter(element, target, suffix = '') {
    const duration = 1500;
    const start = Date.now();

    function update() {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);

        const current = Math.floor(progress * target);
        element.textContent = current + suffix;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target + suffix;
        }
    }

    update();
}

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
function initAnchorLinks() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========== PARALLAX EFFECT (SUBTLE) ==========
function initHeroParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY < hero.offsetHeight) {
            const scrolled = window.scrollY * 0.5;
            hero.style.backgroundPosition = `0 ${scrolled}px`;
        }
    });
}

// ========== MOBILE MENU & STICKY WHATSAPP BAR ==========
function initMobileOptimizations() {
    const mobileBar = document.querySelector('.mobile-whatsapp-bar');
    if (!mobileBar) return;

    // Ensure mobile bar doesn't cover content
    const updatePadding = () => {
        if (window.innerWidth < 768) {
            document.body.style.paddingBottom = mobileBar.offsetHeight + 'px';
        } else {
            document.body.style.paddingBottom = '0';
        }
    };

    updatePadding();
    window.addEventListener('resize', updatePadding);
}

// ========== INITIAL ANIMATIONS ==========
function initHeroAnimations() {
    // Bounce animation on hero button (load once)
    const heroButton = document.querySelector('[data-whatsapp="true"]');
    if (heroButton) {
        heroButton.style.animation = 'bounce 0.8s ease-in-out 1.5s 1 forwards';
    }

    // Typewriter effect on code block
    const codeLines = document.querySelectorAll('.code-line');
    codeLines.forEach((line, index) => {
        setTimeout(() => {
            line.style.animation = 'slideInCode 0.5s ease-out forwards';
        }, index * 150);
    });
}

// ========== NAVIGATION ACTIVE STATE ==========
function initNavigationHighlight() {
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= sectionTop - 300) {
                current = section.getAttribute('id');
            }
        });

        // You can use this to highlight nav items if a nav is added
    });
}

// ========== EMAIL BUTTON HANDLER ==========
function initEmailButton() {
    const emailButtons = document.querySelectorAll('[data-email="true"]');
    if (!emailButtons.length) return;

    emailButtons.forEach((btn) => {
        btn.href = 'mailto:contact@kala-corporation.tg?subject=Demande%20de%20services%20KALA&body=Bonjour%20KALA%20Corporation%2C%20je%20suis%20int%C3%A9ress%C3%A9%20par%20vos%20services.';
    });
}

function initServiceCardLinks() {
    document.querySelectorAll('.service-card__link').forEach((link, index) => {
        const contexts = ['support', 'development', 'transformation', 'data', 'security', 'infrastructure'];
        const context = contexts[index] || 'support';

        link.addEventListener('click', (e) => {
            e.preventDefault();
            const message = updateWhatsappMessage(context);
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    });
}

// ========== PERFORMANCE: LAZY LOAD IMAGES ==========
function initLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach((img) => {
            imageObserver.observe(img);
        });
    }
}

// ========== KEYBOARD NAVIGATION ==========
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Esc to close any modals or popups
        if (e.key === 'Escape') {
            // Could be used for modals in future
        }

        // Skip to main content (accessibility)
        if (e.altKey && e.key === 'm') {
            document.querySelector('main')?.focus();
        }
    });
}

// ========== ERROR BOUNDARY ==========
function handleErrors() {
    window.addEventListener('error', (event) => {
        console.error('Global error:', event.error);
        // Could log to error tracking service
    });

    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled promise rejection:', event.reason);
    });
}

// ========== PERFORMANCE MONITORING ==========
function monitorPerformance() {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime =
            perfData.loadEventEnd - perfData.navigationStart;

        console.log(`Page load time: ${pageLoadTime}ms`);

        // Report if load time exceeds 3 seconds
        if (pageLoadTime > 3000) {
            console.warn('⚠️ Page load time exceeds 3 seconds');
        }
    });
}

// ========== INIT ALL ==========
ready(() => {
    console.log('🚀 KALA Corporation website initialized');

    // Initialize all features
    initializeWhatsAppLinks();
    initMobileMenu();
    initNavbarScroll();
    initScrollReveal();
    initCounterAnimation();
    initAnchorLinks();
    initHeroParallax();
    initMobileOptimizations();
    initHeroAnimations();
    initNavigationHighlight();
    initEmailButton();
    initServiceCardLinks();
    initLazyLoading();
    initKeyboardNavigation();
    handleErrors();
    monitorPerformance();
});

// ========== ADDITIONAL ANIMATIONS ==========
// Bounce animation
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-8px);
        }
    }
`;
document.head.appendChild(style);

// ========== DYNAMIC WHATSAPP MESSAGE BASED ON CONTEXT ==========
function updateWhatsappMessage(context) {
    const messages = {
        support: 'Je suis intéressé(e) par votre service de support informatique.',
        development: 'Je souhaite discuter d\'un projet de développement web.',
        security: 'Je cherche une solution de cybersécurité.',
        transformation: 'Je veux transformer numériquement mon entreprise.',
        data: 'Je souhaite en savoir plus sur la gestion et le traitement des données.',
        infrastructure: 'Je cherche un partenaire pour gérer mon réseau et mon infrastructure.'
    };

    return messages[context] || WHATSAPP_MESSAGE;
}

// ========== FORM VALIDATION (IF NEEDED) ==========
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
    return re.test(phone.replace(/\s/g, ''));
}
