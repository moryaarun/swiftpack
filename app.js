// Swift Pack Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initSmoothScrolling();
    initContactForm();
    initHeaderScroll();
    initActiveNavigation();
    initDropdownFix();
    initImageGallery();
    initScrollAnimations();
    initServiceCardEffects();
    trackContactClicks();
    
    // Ensure contact buttons work immediately
    setupContactButtons();
    
    console.log('Swift Pack website initialized successfully');
});

/**
 * Setup contact buttons to work immediately
 */
function setupContactButtons() {
    // Make sure all phone links work
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Allow default behavior for phone links
            console.log('Phone call initiated to:', this.href);
        });
    });
    
    // Make sure all WhatsApp links work
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Allow default behavior for WhatsApp links
            console.log('WhatsApp opened');
        });
    });
}

/**
 * Initialize image gallery and modal functionality
 */
function initImageGallery() {
    const galleryItems = document.querySelectorAll('.gallery__item');
    const serviceImages = document.querySelectorAll('.service-card__image');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalClose = document.querySelector('.modal__close');
    const modalBackdrop = document.querySelector('.modal__backdrop');
    
    if (!modal) {
        console.error('Modal not found');
        return;
    }
    
    // Gallery item click handlers
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const img = this.querySelector('.gallery__image');
            const overlay = this.querySelector('.gallery__overlay');
            const title = overlay ? overlay.querySelector('h4')?.textContent || 'Product Image' : 'Product Image';
            const description = overlay ? overlay.querySelector('p')?.textContent || 'High-quality machine change part' : 'High-quality machine change part';
            
            showModal(img.src, img.alt, title, description);
        });
        
        // Add keyboard support
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // Make focusable
        item.setAttribute('tabindex', '0');
        item.style.cursor = 'pointer';
    });
    
    // Service image click handlers
    serviceImages.forEach((imageContainer, index) => {
        imageContainer.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const img = this.querySelector('.service-image');
            const serviceCard = this.closest('.service-card');
            const title = serviceCard.querySelector('.service-card__title')?.textContent || 'Service Image';
            const description = serviceCard.querySelector('.service-card__description')?.textContent || 'Professional service offering';
            
            showModal(img.src, img.alt, title, description);
        });
        
        imageContainer.style.cursor = 'pointer';
    });
    
    // Modal close handlers
    if (modalClose) {
        modalClose.addEventListener('click', function(e) {
            e.preventDefault();
            hideModal();
        });
    }
    
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', function(e) {
            e.preventDefault();
            hideModal();
        });
    }
    
    // Keyboard support for modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            hideModal();
        }
    });
    
    function showModal(src, alt, title, description) {
        if (!modal || !modalImage || !modalTitle || !modalDescription) {
            console.error('Modal elements not found');
            return;
        }
        
        modalImage.src = src;
        modalImage.alt = alt || '';
        modalTitle.textContent = title || 'Product Image';
        modalDescription.textContent = description || 'High-quality machine change part';
        
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Focus management
        if (modalClose) {
            setTimeout(() => modalClose.focus(), 100);
        }
        
        console.log('Modal opened for:', title);
    }
    
    function hideModal() {
        if (!modal) return;
        
        modal.classList.add('hidden');
        document.body.style.overflow = '';
        
        console.log('Modal closed');
    }
}

/**
 * Initialize smooth scrolling for navigation links
 */
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav__link');
    const footerLinks = document.querySelectorAll('.footer__links a[href^="#"]');
    
    // Combine both sets of links
    const allNavLinks = [...navLinks, ...footerLinks];
    
    allNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's an anchor link
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
                    const targetPosition = targetSection.offsetTop - headerHeight - 20;
                    
                    // Smooth scroll to target
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    console.log('Navigating to section:', targetId);
                } else {
                    console.warn('Target section not found:', targetId);
                }
            }
        });
    });
}

/**
 * Fix dropdown functionality
 */
function initDropdownFix() {
    const selectElements = document.querySelectorAll('select.form-control');
    
    selectElements.forEach(select => {
        select.style.cursor = 'pointer';
        
        select.addEventListener('focus', function() {
            this.style.borderColor = 'var(--color-primary)';
        });
        
        select.addEventListener('blur', function() {
            this.style.borderColor = 'var(--color-border)';
        });
        
        select.addEventListener('change', function() {
            console.log('Service selected:', this.value);
        });
    });
}

/**
 * Initialize contact form handling
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) {
        console.warn('Contact form not found');
        return;
    }
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            service: formData.get('service'),
            message: formData.get('message')
        };
        
        // Validate form
        if (!validateForm(data)) {
            return;
        }
        
        // Submit form
        submitContactForm(data);
    });
}

/**
 * Validate contact form data
 */
function validateForm(data) {
    removeFormMessages();
    
    let isValid = true;
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
        isValid = false;
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
        isValid = false;
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('Message must be at least 10 characters long');
        isValid = false;
    }
    
    if (!isValid) {
        showFormError(errors.join('<br>'));
    }
    
    return isValid;
}

/**
 * Check if email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Submit contact form
 */
function submitContactForm(data) {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    form.classList.add('form-submitting');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        form.classList.remove('form-submitting');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        showFormSuccess('Thank you for your message! We will contact you soon.');
        form.reset();
        
        // Create WhatsApp message
        const whatsappMessage = createWhatsAppMessage(data);
        
        setTimeout(() => {
            if (confirm('Would you like to send this message via WhatsApp as well?')) {
                window.open(`https://wa.me/918082026381?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
            }
        }, 1500);
        
    }, 2000);
}

/**
 * Create WhatsApp message from form data
 */
function createWhatsAppMessage(data) {
    let message = `Hello Swift Pack,\n\n`;
    message += `Name: ${data.name}\n`;
    message += `Email: ${data.email}\n`;
    
    if (data.phone) {
        message += `Phone: ${data.phone}\n`;
    }
    
    if (data.service) {
        const serviceNames = {
            'blister': 'Blister Machine Change Parts',
            'alu-alu': 'Alu-Alu Machine Change Parts',
            'amc': 'Annual Maintenance Contract',
            'other': 'Other Services'
        };
        message += `Service Interest: ${serviceNames[data.service] || data.service}\n`;
    }
    
    message += `\nMessage: ${data.message}\n\n`;
    message += `Best regards,\n${data.name}`;
    
    return message;
}

/**
 * Show form success message
 */
function showFormSuccess(message) {
    removeFormMessages();
    
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    
    const form = document.getElementById('contactForm');
    if (form && form.parentNode) {
        form.parentNode.insertBefore(successDiv, form);
        
        successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.parentNode.removeChild(successDiv);
            }
        }, 5000);
    }
}

/**
 * Show form error message
 */
function showFormError(message) {
    removeFormMessages();
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${message}`;
    
    const form = document.getElementById('contactForm');
    if (form && form.parentNode) {
        form.parentNode.insertBefore(errorDiv, form);
        
        errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }
}

/**
 * Remove existing form messages
 */
function removeFormMessages() {
    const existingMessages = document.querySelectorAll('.form-success, .form-error');
    existingMessages.forEach(msg => {
        if (msg.parentNode) {
            msg.parentNode.removeChild(msg);
        }
    });
}

/**
 * Initialize header scroll effect
 */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
}

/**
 * Initialize active navigation highlighting
 */
function initActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav__link');
    const sections = document.querySelectorAll('section[id]');
    
    if (sections.length === 0) return;
    
    function updateActiveNav() {
        const scrollPos = window.scrollY + 100;
        
        navLinks.forEach(link => {
            link.classList.remove('nav__link--active');
        });
        
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        if (currentSection) {
            const activeLink = document.querySelector(`.nav__link[href="#${currentSection}"]`);
            if (activeLink) {
                activeLink.classList.add('nav__link--active');
            }
        }
    }
    
    let ticking = false;
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateActiveNav);
            ticking = true;
            setTimeout(() => { ticking = false; }, 100);
        }
    }
    
    window.addEventListener('scroll', requestTick);
    updateActiveNav();
}

/**
 * Track contact clicks
 */
function trackContactClicks() {
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('Phone call initiated to:', this.getAttribute('href'));
        });
    });
    
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('WhatsApp message initiated');
        });
    });
}

/**
 * Service card effects
 */
function initServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
}

/**
 * Initialize scroll animations
 */
function initScrollAnimations() {
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        const animateElements = document.querySelectorAll('.service-card, .product-category, .feature-item, .gallery__item, .highlight');
        animateElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }
}

// Debug function
function debugSections() {
    const sections = document.querySelectorAll('section[id]');
    console.log('Available sections:', Array.from(sections).map(s => s.id));
    
    const navLinks = document.querySelectorAll('.nav__link');
    console.log('Navigation links:', Array.from(navLinks).map(l => l.getAttribute('href')));
    
    const galleryItems = document.querySelectorAll('.gallery__item');
    console.log('Gallery items found:', galleryItems.length);
    
    const modal = document.getElementById('imageModal');
    console.log('Modal found:', !!modal);
}

// Run debug
debugSections();