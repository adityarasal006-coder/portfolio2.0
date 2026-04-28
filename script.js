// =====================================================
// CYBER-SHINOBI NOIR PORTFOLIO 2.0
// Main JavaScript - Interactive Behaviors
// =====================================================

// SMOOTH SCROLL & ACTIVE NAV LINK
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// SCROLL ANIMATIONS
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

function observeElements() {
    const elements = document.querySelectorAll('.about-left, .about-right, .project-card, .hobby-card');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });
}

// CERTIFICATE ROTATION ON SCROLL
function rotateCertificatesOnScroll() {
    const certificates = document.querySelectorAll('.certificate-card');
    const container = document.querySelector('.spinal-cord-container');

    if (!container) return;

    const containerTop = container.getBoundingClientRect().top;
    const containerHeight = container.clientHeight;
    const windowHeight = window.innerHeight;

    const scrollPercent = Math.max(0, Math.min(1, (windowHeight - containerTop) / (windowHeight + containerHeight)));

    certificates.forEach((cert, index) => {
        const rotation = scrollPercent * 720 * (index + 1);
        cert.style.transform = `translateX(calc(var(--index) * 20px)) perspective(1000px) rotateY(${rotation}deg)`;
    });
}

// PARALLAX EFFECT
function parallaxEffect() {
    const heroAccent = document.querySelector('.hero-accent');
    if (heroAccent) {
        const scrolled = window.pageYOffset;
        heroAccent.style.transform = `translate(${scrolled * 0.5}px, ${scrolled * 0.3}px)`;
    }
}

// BUTTON INTERACTIONS
function setupButtonInteractions() {
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// SECTION TITLES GLITCH EFFECT
function setupTitleGlitch() {
    const titles = document.querySelectorAll('.section-title');

    titles.forEach(title => {
        title.addEventListener('mouseenter', function() {
            this.style.animation = 'glitch 0.3s ease-in-out';
        });

        title.addEventListener('animationend', function() {
            this.style.animation = 'none';
        });
    });
}

// FORM HANDLING
function setupFormHandling() {
    const form = document.querySelector('.contact-form');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for reaching out! I\'ll get back to you soon.');
            form.reset();
        });
    }
}

// NAVBAR TOGGLE FOR MOBILE
function setupMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            this.classList.toggle('active');
        });
    }
}

// SCROLL EVENT LISTENER
window.addEventListener('scroll', () => {
    updateActiveNav();
    rotateCertificatesOnScroll();
    parallaxEffect();
});

// INITIALIZATION
function init() {
    observeElements();
    setupButtonInteractions();
    setupTitleGlitch();
    setupFormHandling();
    setupMobileMenu();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Add ripple style
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-link.active {
        color: #CC1414;
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);