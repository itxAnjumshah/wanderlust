// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Scroll Reveal Animation
const scrollObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, scrollObserverOptions);

// Add scroll reveal to elements
document.querySelectorAll('.tour-card-new, .service-card-new, .gallery-item-new, .award-card-new').forEach(el => {
    el.classList.add('scroll-reveal');
    scrollObserver.observe(el);
});

// Enhanced navbar scroll effect
const header = document.querySelector('.header-professional');
const navbar = document.querySelector('.navbar');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
        header.classList.add('scrolled');
        if (currentScrollY > lastScrollY) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
    } else {
        header.classList.remove('scrolled');
        header.style.transform = 'translateY(0)';
    }
    
    lastScrollY = currentScrollY;
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scroll for all links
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

// Form submission
const contactForm = document.querySelector('.contact-form-new');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form-new');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing!');
        newsletterForm.reset();
    });
}

// Gallery lightbox effect (simple version)
const galleryItems = document.querySelectorAll('.gallery-item-new img');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // You can add a lightbox library here for better image viewing
        window.open(item.src, '_blank');
    });
});

// Counter animation for stats
const animateCounter = (element, target, duration = 2000) => {
    let current = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };
    
    updateCounter();
};

// Intersection Observer for counter animation
const statNumbers = document.querySelectorAll('.stat-number');
const counterObserverOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const text = entry.target.textContent;
            const number = parseInt(text.replace(/\D/g, ''));
            if (number) {
                animateCounter(entry.target, number);
                counterObserver.unobserve(entry.target);
            }
        }
    });
}, counterObserverOptions);

statNumbers.forEach(stat => {
    counterObserver.observe(stat);
});

// Improved Loading Screen with Multiple Fallbacks
function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.add('loaded');
        document.body.classList.add('loaded');
        console.log('Loading screen hidden successfully');
    }
}

// Method 1: Hide on window load
window.addEventListener('load', () => {
    console.log('Window loaded, hiding loading screen in 1 second');
    setTimeout(hideLoadingScreen, 1000);
});

// Method 2: Hide on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM ready, preparing loading screen');
    // Give a small delay to ensure everything is rendered
    setTimeout(() => {
        // Check if all images are loaded
        const images = document.querySelectorAll('img');
        let loadedImages = 0;
        const totalImages = images.length;

        if (totalImages === 0) {
            // No images, hide immediately
            setTimeout(hideLoadingScreen, 500);
        } else {
            // Wait for images to load
            images.forEach(img => {
                if (img.complete) {
                    loadedImages++;
                } else {
                    img.addEventListener('load', () => {
                        loadedImages++;
                        if (loadedImages === totalImages) {
                            setTimeout(hideLoadingScreen, 300);
                        }
                    });
                    img.addEventListener('error', () => {
                        loadedImages++;
                        if (loadedImages === totalImages) {
                            setTimeout(hideLoadingScreen, 300);
                        }
                    });
                }
            });

            if (loadedImages === totalImages) {
                setTimeout(hideLoadingScreen, 300);
            }
        }
    }, 100);
});

// Method 3: Emergency fallback - hide after 8 seconds maximum
setTimeout(() => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen && !loadingScreen.classList.contains('loaded')) {
        console.log('Emergency fallback: hiding loading screen after 8 seconds');
        hideLoadingScreen();
    }
}, 8000);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Active nav link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Manual override for testing - press Escape to hide loading screen
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen && !loadingScreen.classList.contains('loaded')) {
            console.log('Manual override: hiding loading screen');
            hideLoadingScreen();
        }
    }
});