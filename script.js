// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const chatWidget = document.getElementById('chatWidget');
const chatButton = document.getElementById('chatButton');
const chatBody = document.getElementById('chatBody');
const chatToggle = document.getElementById('chatToggle');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');
const contactForm = document.getElementById('contactForm');

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const bars = navToggle.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        if (navMenu.classList.contains('active')) {
            if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
            if (index === 1) bar.style.opacity = '0';
            if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        }
    });
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    });
});

// Enhanced Chat Widget Functionality
let isChatOpen = false;

chatButton.addEventListener('click', () => {
    if (!isChatOpen) {
        chatBody.style.display = 'block';
        chatButton.style.display = 'none';
        isChatOpen = true;
        chatInput.focus();
    }
});

chatToggle.addEventListener('click', () => {
    chatBody.style.display = 'none';
    chatButton.style.display = 'flex';
    isChatOpen = false;
});

// Auto-hide chat widget when not in use
let chatTimeout;
function resetChatTimeout() {
    clearTimeout(chatTimeout);
    if (isChatOpen) {
        chatTimeout = setTimeout(() => {
            chatBody.style.display = 'none';
            chatButton.style.display = 'flex';
            isChatOpen = false;
        }, 30000); // Auto-hide after 30 seconds of inactivity
    }
}

// Reset timeout on user interaction
chatInput.addEventListener('input', resetChatTimeout);
chatInput.addEventListener('focus', resetChatTimeout);

// Send chat message
function sendChatMessage() {
    const message = chatInput.value.trim();
    if (message) {
        // Add user message
        addChatMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            const botResponse = getBotResponse(message);
            addChatMessage(botResponse, 'bot');
        }, 1000);
    }
}

chatSend.addEventListener('click', sendChatMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
});

function addChatMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    // Handle newlines in bot messages
    if (sender === 'bot') {
        const formattedMessage = message.replace(/\n/g, '<br>');
        messageDiv.innerHTML = `<p>${formattedMessage}</p>`;
    } else {
    messageDiv.innerHTML = `<p>${message}</p>`;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Greeting responses
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! Welcome to HEMIS Support Centre. I'm here to help you with our services. How may I assist you today?";
    }
    
    // Software Solutions
    if (lowerMessage.includes('software') || lowerMessage.includes('application') || lowerMessage.includes('system')) {
        return "We offer comprehensive Software Solutions & Custom Applications including:\n• Electronic Board Management\n• Legal Management Systems\n• E-Sign Solutions\n• Contract Lifecycle Management\n• CRM Systems\n• Helpdesk & Complaint Management\n• Exam Management\n\nWould you like to know more about any specific solution? You can also visit our Software Solutions page for detailed information.";
    }
    
    // ICT Infrastructure
    if (lowerMessage.includes('ict') || lowerMessage.includes('infrastructure') || lowerMessage.includes('network') || lowerMessage.includes('telecom')) {
        return "Our ICT & Telecommunication Infrastructure services include:\n• Data Centre Solutions\n• Unified Communications\n• IP & Hybrid PABX & VoIP Solutions\n• Structured Cabling\n• Network Infrastructure & Connectivity Solutions\n\nWhat specific infrastructure requirement do you have?";
    }
    
    // Security Systems
    if (lowerMessage.includes('security') || lowerMessage.includes('surveillance') || lowerMessage.includes('camera') || lowerMessage.includes('access control')) {
        return "Our Advanced Security Systems & Surveillance solutions include:\n• AI-Powered Video Surveillance\n• Access Control Systems\n• Smart Key Management\n• Time & Attendance Management\n• Fire & Emergency Alarm Systems\n\nWhat type of security system are you looking for?";
    }
    
    // Consulting Services
    if (lowerMessage.includes('consulting') || lowerMessage.includes('advisory') || lowerMessage.includes('consultant')) {
        return "Our Consulting & Advisory Services include:\n• Cybersecurity & IT Consultancy\n• Financial Technology & Payment Systems\n• Project Consultancy & Business Advisory\n• Network Security & Infrastructure\n\nHow can our consulting expertise help your business?";
    }
    
    // Card Onboarding
    if (lowerMessage.includes('card') || lowerMessage.includes('onboarding') || lowerMessage.includes('bank') || lowerMessage.includes('financial')) {
        return "Our International Card Onboarding Consultancy helps banks and financial institutions onboard international card management systems and provide their customers with these cards.\n\nAre you looking to implement card solutions for your financial institution?";
    }
    
    // BTS Installation
    if (lowerMessage.includes('bts') || lowerMessage.includes('tower') || lowerMessage.includes('base station') || lowerMessage.includes('telecom installation')) {
        return "Our BTS Installation & Maintenance Works provide professional Base Transceiver Station installation, maintenance, and optimization services for seamless telecommunications infrastructure.\n\nDo you need BTS installation or maintenance services?";
    }
    
    // Contact Information
    if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email') || lowerMessage.includes('address')) {
        return "Here's how you can reach us:\n📞 Phone: +254 745 775208 / +254 111 433414 / +254 723 433773\n📧 Email: hemiscommunications@gmail.com / info@hemisconsulting.com\n📍 Address: Flamingo Towers, Mara Road, Upper Hill, 5th Floor, Nairobi, Kenya\n⏰ Business Hours: Mon-Fri 8:00 AM - 6:00 PM, Sat 9:00 AM - 1:00 PM";
    }
    
    // Quote/Price requests
    if (lowerMessage.includes('quote') || lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('pricing')) {
        return "I'd be happy to help you get a quote! To provide you with an accurate quote, we'll need to understand your specific requirements. You can:\n• Fill out our contact form on the website\n• Call us directly at +254 745 775208 / +254 111 433414 / +254 723 433773\n• Email us at hemiscommunications@gmail.com / info@hemisconsulting.com\n\nPlease provide details about your project requirements for a customized quote.";
    }
    
    // General help
    if (lowerMessage.includes('help') || lowerMessage.includes('support') || lowerMessage.includes('assist')) {
        return "I'm here to help! I can provide information about:\n• Our services and solutions\n• Contact information\n• Project quotes\n• Technical specifications\n\nWhat specific information do you need?";
    }
    
    // Default response with contact information
    return "Thank you for your message! I understand you're interested in our services. For detailed information and personalized assistance, I recommend:\n\n📞 Call us: +254 745 775208 / +254 111 433414 / +254 723 433773\n📧 Email: hemiscommunications@gmail.com / info@hemisconsulting.com\n🌐 Visit our website for detailed service information\n\nHow else can I assist you today?";
}

// Contact Form Handling
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const submitButton = this.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.innerHTML = '<span class="loading"></span> Sending...';
    submitButton.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Show success message
        showNotification('Thank you! Your message has been sent successfully. We\'ll get back to you soon.', 'success');
        
        // Reset form
        this.reset();
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#007bff'};
        color: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS for notification animation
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
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: 1rem;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
`;
document.head.appendChild(style);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background Change on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--white)';
        navbar.style.backdropFilter = 'none';
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .stat-item, .cert-item, .contact-item');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Dropdown Menu Enhancement
document.querySelectorAll('.dropdown').forEach(dropdown => {
    const menu = dropdown.querySelector('.dropdown-menu');
    
    // Add hover delay for better UX
    let timeout;
    
    dropdown.addEventListener('mouseenter', () => {
        clearTimeout(timeout);
        menu.style.opacity = '1';
        menu.style.visibility = 'visible';
        menu.style.transform = 'translateY(0)';
    });
    
    dropdown.addEventListener('mouseleave', () => {
        timeout = setTimeout(() => {
            menu.style.opacity = '0';
            menu.style.visibility = 'hidden';
            menu.style.transform = 'translateY(-10px)';
        }, 200);
    });
});

// Form Validation Enhancement
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Add real-time validation
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');

if (emailInput) {
    emailInput.addEventListener('blur', () => {
        if (emailInput.value && !validateEmail(emailInput.value)) {
            emailInput.style.borderColor = '#dc3545';
            showFieldError(emailInput, 'Please enter a valid email address');
        } else {
            emailInput.style.borderColor = '#28a745';
            removeFieldError(emailInput);
        }
    });
}

if (phoneInput) {
    phoneInput.addEventListener('blur', () => {
        if (phoneInput.value && !validatePhone(phoneInput.value)) {
            phoneInput.style.borderColor = '#dc3545';
            showFieldError(phoneInput, 'Please enter a valid phone number');
        } else {
            phoneInput.style.borderColor = '#28a745';
            removeFieldError(phoneInput);
        }
    });
}

function showFieldError(input, message) {
    removeFieldError(input);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #dc3545;
        font-size: 0.8rem;
        margin-top: 0.25rem;
        display: block;
    `;
    input.parentNode.appendChild(errorDiv);
}

function removeFieldError(input) {
    const existingError = input.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

// Service Cards Hover Effect Enhancement
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Statistics Counter Animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-item h3');
    const speed = 200;
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / speed;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + (counter.textContent.includes('+') ? '+' : '') + (counter.textContent.includes('%') ? '%' : '');
                setTimeout(updateCounter, 1);
            } else {
                counter.textContent = target + (counter.textContent.includes('+') ? '+' : '') + (counter.textContent.includes('%') ? '%' : '');
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector('.about-stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// Keyboard Navigation Support
document.addEventListener('keydown', (e) => {
    // Escape key closes chat
    if (e.key === 'Escape' && isChatOpen) {
        chatBody.style.display = 'none';
        chatButton.style.display = 'flex';
        isChatOpen = false;
    }
    
    // Escape key closes mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars.forEach(bar => {
            bar.style.transform = 'none';
            bar.style.opacity = '1';
        });
    }
});

// Performance Optimization: Debounce scroll events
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

// Apply debounce to scroll events
const debouncedScrollHandler = debounce(() => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--white)';
        navbar.style.backdropFilter = 'none';
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Initialize tooltips for better UX
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = e.target.dataset.tooltip;
            tooltip.style.cssText = `
                position: absolute;
                background: var(--dark-gray);
                color: white;
                padding: 0.5rem;
                border-radius: 4px;
                font-size: 0.8rem;
                z-index: 10000;
                pointer-events: none;
                white-space: nowrap;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = e.target.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 5 + 'px';
        });
        
        element.addEventListener('mouseleave', () => {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// Initialize tooltips when DOM is loaded
document.addEventListener('DOMContentLoaded', initTooltips);

console.log('HEMIS Communications website loaded successfully!');
