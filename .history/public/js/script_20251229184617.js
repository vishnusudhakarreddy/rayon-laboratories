// ============================================
// Image Slider Functionality
// ============================================

let slideIndex = 1;
let slideTimer;

function initializeSlider() {
    // console.log('Slider initialized');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    // console.log('Slides found:', slides.length);
    // console.log('Dots found:', dots.length);

    // Make functions globally available
    window.changeSlide = changeSlide;
    window.currentSlide = currentSlide;
    
    showSlide(slideIndex);
    autoSlide();
}

function changeSlide(n) {
    // console.log('changeSlide called with n:', n);
    clearTimeout(slideTimer);
    slideIndex += n;
    showSlide(slideIndex);
    autoSlide();
}

function currentSlide(n) {
    // console.log('currentSlide called with n:', n);
    clearTimeout(slideTimer);
    slideIndex = n;
    showSlide(slideIndex);
    autoSlide();
}

function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    // console.log('showSlide called with n:', n, 'slides:', slides.length, 'dots:', dots.length);

    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    // Hide all slides
    slides.forEach((slide, index) => {
        slide.style.display = 'none';
        // console.log('Hiding slide', index + 1);
    });

    // Remove active class from all dots
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        // console.log('Removing active from dot', index + 1);
    });

    // Show current slide
    if (slides.length > 0 && slideIndex - 1 >= 0 && slideIndex - 1 < slides.length) {
        slides[slideIndex - 1].style.display = 'block';
        // console.log('Showing slide:', slideIndex);
    }
    
    // Activate current dot
    if (dots.length > 0 && slideIndex - 1 >= 0 && slideIndex - 1 < dots.length) {
        dots[slideIndex - 1].classList.add('active');
        // console.log('Activating dot:', slideIndex);
    }
}

function autoSlide() {
    slideTimer = setTimeout(() => {
        slideIndex++;
        showSlide(slideIndex);
        autoSlide();
    }, 5000); // Change image every 5 seconds
}

// Initialize slider when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSlider);
} else {
    initializeSlider();
}

// Attach event listeners to prev/next buttons and dots
document.addEventListener('DOMContentLoaded', () => {
    // console.log('Attaching event listeners to slider controls');
    
    // Attach event listeners to prev/next buttons
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    
    if (prevBtn) {
        console.log('Prev button found, attaching listener');
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // console.log('Prev button clicked');
            changeSlide(-1);
        });
    } else {
        console.log('Prev button NOT found');
    }
    
    if (nextBtn) {
        console.log('Next button found, attaching listener');
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Next button clicked');
            changeSlide(1);
        });
    } else {
        console.log('Next button NOT found');
    }
    
    // Attach event listeners to dots
    const dots = document.querySelectorAll('.dot');
    console.log('Total dots found:', dots.length);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Dot clicked, index:', index, 'slide number:', index + 1);
            currentSlide(index + 1);
        });
    });
});


const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu && hamburger) {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// Close menu on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu) {
        navMenu.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    }
});

// ============================================
// Form Submission
// ============================================

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Show success message (in production, this would send data to a server)
        alert('Thank you for your message! We will get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// ============================================
// Smooth Scroll Enhancement
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Navbar Background on Scroll
// ============================================

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// Intersection Observer for Animations
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards, team members, and testimonial cards
document.querySelectorAll('.service-card, .team-member, .testimonial-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// Counter Animation for Stats (Optional)
// ============================================

function animateCounter(element, target, duration = 1000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ============================================
// Active Navigation Link on Scroll
// ============================================

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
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
});

// ============================================
// Add Loading Animation
// ============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease-in';
