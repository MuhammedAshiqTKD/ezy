// Custom Cursor
const cursor = document.getElementById('cursor');
if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });
}

// Scroll Progress Bar
const progressBar = document.getElementById('progressBar');

// Navigation visibility
const navbar = document.getElementById('navbar');

// Consolidated Scroll Listener
window.addEventListener('scroll', () => {
    // Scroll Progress Bar
    if (progressBar) {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.transform = `scaleX(${scrolled / 100})`;
    }

    // Navigation visibility
    if (navbar) {
        const currentScroll = window.scrollY;
        if (currentScroll > 100) {
            navbar.classList.remove('nav-hidden');
            navbar.classList.add('nav-visible');
        } else {
            navbar.classList.add('nav-hidden');
            navbar.classList.remove('nav-visible');
        }
    }

    // Parallax Effect on Scroll
    const scrolledY = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax-layer');
    
    parallaxElements.forEach(el => {
        const speed = el.getAttribute('data-speed') || 0.5;
        el.style.transform = `translateY(${scrolledY * speed}px)`;
    });
});

// Intersection Observer for scroll reveals
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger counters if it's a counter element
            if (entry.target.classList.contains('counter')) {
                animateCounter(entry.target);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.scroll-reveal, .stagger-children').forEach(el => observer.observe(el));

// Counter Animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    if (isNaN(target)) return;
    
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, 16);
}

// Horizontal Gallery Scroll
function scrollGallery(direction) {
    const container = document.getElementById('galleryContainer');
    if (!container) return;
    
    const scrollAmount = 400;
    if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

// Balloon Interaction
const balloon = document.getElementById('balloon');
if (balloon) {
    balloon.addEventListener('click', () => {
        balloon.style.animation = 'none';
        setTimeout(() => {
            balloon.style.animation = 'float 6s ease-in-out infinite';
        }, 10);
        
        // Create particle effect
        createParticles(balloon);
    });
}

function createParticles(element) {
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = rect.left + rect.width / 2 + 'px';
        particle.style.top = rect.top + rect.height / 2 + 'px';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.background = '#c0c0c0';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 10;
        const velocity = 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 800,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        }).onfinish = () => particle.remove();
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Initialize hero animations
window.addEventListener('load', () => {
    const heroText = document.getElementById('heroText');
    if (heroText) {
        heroText.classList.add('visible');
    }
});
