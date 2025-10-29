// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuBtn.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close mobile menu when clicking on a link
const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Multimedia Gallery Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
// Select all gallery elements that have a data-type attribute (photos or videos)
const galleryItems = document.querySelectorAll('[data-type]');
const galleryContainer = document.getElementById('gallery-container');

// Initialize gallery
function initGallery() {
    galleryItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
}

// Filter functionality
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.classList.remove('bg-gradient-to-r', 'from-purple-600', 'to-pink-600', 'text-white');
            btn.classList.add('bg-white', 'text-gray-700', 'border-2', 'border-gray-200');
        });
        
        button.classList.add('active');
        button.classList.add('bg-gradient-to-r', 'from-purple-600', 'to-pink-600', 'text-white');
        button.classList.remove('bg-white', 'text-gray-700', 'border-2', 'border-gray-200');
        
        // Filter items with animation
        let delay = 0;
        galleryItems.forEach(item => {
            const itemType = item.getAttribute('data-type');
            
            if (filterValue === 'all' || itemType === filterValue) {
                setTimeout(() => {
                    item.classList.remove('hide');
                    item.classList.add('show');
                    item.style.display = 'block';
                }, delay);
                delay += 50;
            } else {
                item.classList.remove('show');
                item.classList.add('hide');
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
        
        // Re-layout gallery
        setTimeout(() => {
            rearrangeGallery();
        }, 350);
    });
});

// Rearrange gallery after filtering
function rearrangeGallery() {
    const visibleItems = Array.from(galleryItems).filter(item => 
        window.getComputedStyle(item).display !== 'none'
    );
    
    visibleItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.05}s`;
    });
}

// Initialize gallery on load
initGallery();

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');

const revealOnScroll = () => {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Initial check

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hobbies Bar Animation on Scroll
const skillBars = document.querySelectorAll('.Hobbies-bar');

const animateSkillBars = () => {
    skillBars.forEach(bar => {
        const barTop = bar.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (barTop < windowHeight - 50) {
            bar.style.animation = 'growWidth 1.5s ease-out forwards';
        }
    });
};

window.addEventListener('scroll', animateSkillBars);
animateSkillBars(); // Initial check

// Project Cards Hover Effect
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Gallery Item Click Handler (for lightbox effect)
galleryItems.forEach(item => {
    item.addEventListener('click', function(e) {
        const itemType = this.getAttribute('data-type');

        if (itemType === 'photos') {
            const img = this.querySelector('img');
            if (img) {
                const imgSrc = img.src;
                openLightbox(imgSrc, 'image');
            }
        } else if (itemType === 'videos') {
            // Handle video playback - get the <video> inside the item
            const videoEl = this.querySelector('video');
            if (videoEl) {
                const videoSrc = videoEl.getAttribute('src') || videoEl.currentSrc;
                openLightbox(videoSrc, 'video');
            }
        }
    });
});

// Simple Lightbox Function
function openLightbox(src, type) {
    // Create lightbox overlay
    const lightbox = document.createElement('div');
    lightbox.className = 'fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4';
    lightbox.style.animation = 'fadeIn 0.3s ease';
    
    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'absolute top-6 right-6 text-white text-4xl hover:text-purple-400 transition-colors';
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.onclick = () => closeLightbox(lightbox);
    
    // Content
    if (type === 'image') {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'max-w-full max-h-full object-contain rounded-lg';
        img.style.animation = 'zoomIn 0.3s ease';
        lightbox.appendChild(img);
    } else if (type === 'video') {
        // Create a proper video element for playback inside the lightbox
        const videoEl = document.createElement('video');
        videoEl.src = src;
        videoEl.controls = true;
        videoEl.autoplay = true; // attempt to autoplay since user initiated the click
        videoEl.playsInline = true;
        videoEl.className = 'max-w-full max-h-full object-contain rounded-lg';
        videoEl.style.animation = 'zoomIn 0.3s ease';
        // Try to play when metadata is loaded; catch any promise rejection silently
        videoEl.addEventListener('loadedmetadata', () => {
            videoEl.play().catch(() => {});
        });

        lightbox.appendChild(videoEl);
    }
    
    lightbox.appendChild(closeBtn);
    
    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox(lightbox);
        }
    });
    
    // Close on ESC key
    const escHandler = (e) => {
        if (e.key === 'Escape') {
            closeLightbox(lightbox);
            document.removeEventListener('keydown', escHandler);
        }
    };
    document.addEventListener('keydown', escHandler);
    
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
}

function closeLightbox(lightbox) {
    // Pause and clean up any playing video inside the lightbox before closing
    const videoInside = lightbox.querySelector('video');
    if (videoInside) {
        try {
            videoInside.pause();
            // Remove source to free memory in some browsers
            videoInside.removeAttribute('src');
            videoInside.load();
        } catch (err) {
            // ignore
        }
    }

    lightbox.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => {
        lightbox.remove();
        document.body.style.overflow = '';
    }, 300);
}

// Form Validation
const contactForm = document.querySelector('form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = contactForm.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';
                
                setTimeout(() => {
                    input.style.borderColor = '';
                }, 2000);
            }
        });
        
        if (isValid) {
            // Show success message
            showNotification('Message sent successfully! 🎉', 'success');
            contactForm.reset();
        } else {
            showNotification('Please fill in all fields', 'error');
        }
    });
}

// Notification Function
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-6 px-6 py-4 rounded-lg shadow-lg text-white z-50 transform transition-all duration-300`;
    
    if (type === 'success') {
        notification.classList.add('bg-gradient-to-r', 'from-green-500', 'to-emerald-500');
    } else {
        notification.classList.add('bg-gradient-to-r', 'from-red-500', 'to-pink-500');
    }
    
    notification.textContent = message;
    notification.style.animation = 'slideInRight 0.3s ease';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add slide animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Typing Effect for Hero Text (Optional)
const typingText = document.querySelector('.text-content h1 span');
if (typingText) {
    const originalText = typingText.textContent;
    typingText.textContent = '';
    let charIndex = 0;
    
    function typeText() {
        if (charIndex < originalText.length) {
            typingText.textContent += originalText.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, 100);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeText, 500);
}

// Counter Animation for Stats
const counters = document.querySelectorAll('.text-3xl');

function animateCounter(element) {
    const target = parseInt(element.textContent);
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.ceil(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };
    
    updateCounter();
}

const observerOptions = {
    threshold: 0.5
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            if (counter.textContent.includes('+')) {
                animateCounter(counter);
                counterObserver.unobserve(counter);
            }
        }
    });
}, observerOptions);

counters.forEach(counter => {
    if (counter.textContent.includes('+')) {
        counterObserver.observe(counter);
    }
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('text-purple-600');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('text-purple-600');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink(); // Initial check

// Lazy Loading Images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => imageObserver.observe(img));
}

// Add smooth reveal animation to sections
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
    sectionObserver.observe(section);
});

// Console welcome message
console.log('%c👋 Welcome to Juliana\'s Portfolio!', 'color: #9333ea; font-size: 20px; font-weight: bold;');
console.log('%cLooking for something? Feel free to explore the code!', 'color: #ec4899; font-size: 14px;');

// Performance Monitoring
window.addEventListener('load', () => {
    console.log('%c✨ Page loaded successfully!', 'color: #10b981; font-size: 14px; font-weight: bold;');
    
    // Log performance metrics
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page load time: ${pageLoadTime}ms`);
    }
});