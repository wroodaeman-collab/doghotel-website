// Video Controls
document.addEventListener('DOMContentLoaded', function() {
    const video = document.querySelector('.hero-video');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const muteBtn = document.getElementById('muteBtn');
    
    if (video && playPauseBtn && muteBtn) {
        // Play/Pause functionality
        playPauseBtn.addEventListener('click', function() {
            if (video.paused) {
                video.play();
                this.textContent = '⏸ إيقاف';
            } else {
                video.pause();
                this.textContent = '▶️ تشغيل';
            }
        });
        
        // Mute/Unmute functionality
        muteBtn.addEventListener('click', function() {
            video.muted = !video.muted;
            this.textContent = video.muted ? '🔇 كتم الصوت' : '🔊 صوت';
        });
        
        // Update button text when video state changes
        video.addEventListener('play', function() {
            playPauseBtn.textContent = '⏸ إيقاف';
        });
        
        video.addEventListener('pause', function() {
            playPauseBtn.textContent = '▶️ تشغيل';
        });
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});

// Smooth Scrolling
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

// Active Navigation Link
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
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
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Form Validation and Submission
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.phone || !data.message) {
        showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
    }
    
    if (!validateEmail(data.email)) {
        showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    
    if (!validatePhone(data.phone)) {
        showNotification('يرجى إدخال رقم هاتف صحيح', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
    this.reset();
});

// Email Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Phone Validation
function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.length >= 8;
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'error' ? 'var(--primary-red)' : 'var(--primary-gold)'};
        color: ${type === 'error' ? 'white' : 'var(--primary-red)'};
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 500;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Package Button Click Handlers
document.querySelectorAll('.package-button').forEach(button => {
    button.addEventListener('click', function() {
        const packageName = this.closest('.package-card').querySelector('h3').textContent;
        showNotification(`تم اختيار باقة ${packageName}! يرجى ملء نموذج الاتصال لإتمام الحجز.`, 'success');
        
        // Scroll to contact form
        setTimeout(() => {
            document.getElementById('contactForm')?.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 1000);
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll(
        '.feature-card, .package-card, .facility-card, .value-item, .team-member, .achievement'
    );
    
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
});

// Testimonial Slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial');

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.style.display = i === index ? 'block' : 'none';
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}

// Auto-rotate testimonials
if (testimonials.length > 1) {
    setInterval(nextTestimonial, 5000);
    showTestimonial(0);
}

// FAQ Accordion
document.querySelectorAll('.faq-item h3').forEach(question => {
    question.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        const allAnswers = document.querySelectorAll('.faq-item p');
        const allQuestions = document.querySelectorAll('.faq-item h3');
        
        // Close all other FAQs
        allAnswers.forEach(a => {
            if (a !== answer) {
                a.style.maxHeight = null;
            }
        });
        
        allQuestions.forEach(q => {
            if (q !== this) {
                q.style.color = 'var(--primary-red)';
            }
        });
        
        // Toggle current FAQ
        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            this.style.color = 'var(--primary-red)';
        } else {
            answer.style.maxHeight = answer.scrollHeight + 'px';
            this.style.color = 'var(--primary-gold)';
        }
    });
});

// Initialize FAQ answers as hidden
document.querySelectorAll('.faq-item p').forEach(answer => {
    answer.style.maxHeight = null;
    answer.style.overflow = 'hidden';
    answer.style.transition = 'max-height 0.3s ease';
});

// Loading Animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Parallax Effect for Hero Section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Dynamic Year in Footer
document.addEventListener('DOMContentLoaded', function() {
    const yearElements = document.querySelectorAll('.footer-bottom p');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(element => {
        element.textContent = element.textContent.replace(/\d{4}/, currentYear);
    });
});

// Print Styles
window.addEventListener('beforeprint', function() {
    document.body.classList.add('print-mode');
});

window.addEventListener('afterprint', function() {
    document.body.classList.remove('print-mode');
});

// Add print styles
const printStyle = document.createElement('style');
printStyle.textContent = `
    @media print {
        .print-mode header,
        .print-mode footer,
        .print-mode .hamburger {
            display: none !important;
        }
        
        .print-mode main {
            margin-top: 0 !important;
        }
        
        .print-mode .page-header {
            background: none !important;
            color: black !important;
        }
        
        .print-mode .page-header h1 {
            color: black !important;
            text-shadow: none !important;
        }
    }
`;
document.head.appendChild(printStyle);
