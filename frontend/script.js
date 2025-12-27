// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Contact Form with Local Backend
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// API URL - Change this when deploying
const API_URL = 'http://localhost:5000/api/contact';

// Message display function
function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.style.display = 'block';
    
    // Reset styles
    formMessage.style.backgroundColor = '';
    formMessage.style.color = '';
    
    if (type === 'error') {
        formMessage.style.backgroundColor = '#ffebee';
        formMessage.style.color = '#c62828';
    } else if (type === 'success') {
        formMessage.style.backgroundColor = '#e8f5e9';
        formMessage.style.color = '#2e7d32';
    } else if (type === 'loading') {
        formMessage.style.backgroundColor = '#fff3e0';
        formMessage.style.color = '#ef6c00';
    }
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: this.querySelector('input[type="text"]').value,
        email: this.querySelector('input[type="email"]').value,
        subject: this.querySelectorAll('input[type="text"]')[1].value,
        message: this.querySelector('textarea').value
    };
    
    // Validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showMessage('Please fill all fields!', 'error');
        return;
    }
    
    // Show loading
    showMessage('Sending your message...', 'loading');
    
    try {
        // Send to backend
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('✅ Message saved successfully!', 'success');
            contactForm.reset();
            
            // Optional: Log to console
            console.log('Server response:', data);
        } else {
            showMessage(`❌ ${data.error || 'Failed to send message'}`, 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('🌐 Network error. Make sure backend is running!', 'error');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'white';
        navbar.style.backdropFilter = 'none';
    }
});