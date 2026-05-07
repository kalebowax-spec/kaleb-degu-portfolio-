// script.js - Kaleb Degu Portfolio
// Professional JavaScript | Dark Mode | Mobile Menu | Dropdown | Form Handling with Email Service

// ===== DOM Elements =====
const darkModeToggle = document.getElementById('darkModeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.querySelector('.nav-links');
const dropdownToggle = document.querySelector('.dropdown-toggle');
const dropdownMenu = document.querySelector('.dropdown-menu');
const dropdownItems = document.querySelectorAll('.dropdown-item');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('form-status');

// ===== Dark Mode Toggle =====
function initDarkMode() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    if (darkModeToggle) darkModeToggle.classList.add('dark-active');
  }
}

function toggleDarkMode() {
  document.body.classList.toggle('dark-theme');
  if (darkModeToggle) darkModeToggle.classList.toggle('dark-active');
  
  if (document.body.classList.contains('dark-theme')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
}

if (darkModeToggle) {
  initDarkMode();
  darkModeToggle.addEventListener('click', toggleDarkMode);
}

// ===== Mobile Menu Toggle =====
function toggleMobileMenu() {
  if (navLinks) navLinks.classList.toggle('active');
}

function closeMobileMenu() {
  if (navLinks) navLinks.classList.remove('active');
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Close mobile menu when clicking on nav links
document.querySelectorAll('.nav-link:not(.dropdown-toggle)').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

// ===== Dropdown Menu (Desktop + Mobile) =====
function toggleDropdown(e) {
  if (window.innerWidth <= 768) {
    e.preventDefault();
    if (dropdownMenu) dropdownMenu.classList.toggle('show');
  }
}

function closeDropdown() {
  if (dropdownMenu) dropdownMenu.classList.remove('show');
}

if (dropdownToggle) {
  dropdownToggle.addEventListener('click', toggleDropdown);
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (dropdownToggle && dropdownMenu) {
    if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
      closeDropdown();
    }
  }
});

// Handle window resize - reset dropdown state
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    closeDropdown();
  }
});

// ===== Smooth Scroll for Dropdown Items =====
dropdownItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = item.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    
    closeDropdown();
    closeMobileMenu();
  });
});

// ===== Smooth Scroll for all anchor links =====
document.querySelectorAll('a[href^="#"]:not(.dropdown-item)').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      closeMobileMenu();
    }
  });
});

// ===== Active Nav Link Highlight on Scroll =====
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section, header');
  const scrollPosition = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom && sectionId) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink);
updateActiveNavLink();

// ===== Contact Form Handler with Email Simulation =====
// This function prepares the form data and shows success message
// For actual email delivery, you would need a backend service or EmailJS

function showFormMessage(message, type = 'success') {
  if (formStatus) {
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    setTimeout(() => {
      formStatus.textContent = '';
      formStatus.className = 'form-status';
    }, 5000);
  }
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function sendFormData(name, email, message) {
  // Option 1: Using EmailJS (recommended for production)
  // You would need to set up EmailJS account and uncomment code below:
  /*
  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    from_name: name,
    from_email: email,
    message: message,
    to_name: 'Kaleb Degu',
    reply_to: email
  }).then(function(response) {
    showFormMessage('Message sent successfully! I will get back to you soon.', 'success');
    contactForm.reset();
  }, function(error) {
    showFormMessage('Something went wrong. Please try again later.', 'error');
    console.error('EmailJS error:', error);
  });
  */
  
  // Option 2: Log to console for testing (current implementation)
  console.log('=== New Contact Form Submission ===');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Message:', message);
  console.log('Timestamp:', new Date().toISOString());
  console.log('===================================');
  
  // Show success message to user
  showFormMessage('✓ Message received! I will get back to you within 24 hours.', 'success');
  
  // Reset form
  if (contactForm) contactForm.reset();
  
  // Optional: Store in localStorage for demo purposes
  const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
  submissions.push({ name, email, message, date: new Date().toISOString() });
  localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';
    
    // Validation
    if (!name) {
      showFormMessage('Please enter your full name.', 'error');
      if (nameInput) nameInput.focus();
      return;
    }
    
    if (!email) {
      showFormMessage('Please enter your email address.', 'error');
      if (emailInput) emailInput.focus();
      return;
    }
    
    if (!validateEmail(email)) {
      showFormMessage('Please enter a valid email address (e.g., name@example.com).', 'error');
      if (emailInput) emailInput.focus();
      return;
    }
    
    if (!message) {
      showFormMessage('Please enter your message.', 'error');
      if (messageInput) messageInput.focus();
      return;
    }
    
    if (message.length < 10) {
      showFormMessage('Please enter a more detailed message (at least 10 characters).', 'error');
      return;
    }
    
    // Send the form data
    sendFormData(name, email, message);
  });
}

// ===== Lazy Loading Images =====
const images = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.classList.add('loaded');
      imageObserver.unobserve(img);
    }
  });
});

images.forEach(img => imageObserver.observe(img));

// ===== Add Year to Copyright Automatically =====
const copyrightElement = document.querySelector('.copyright');
if (copyrightElement) {
  const currentYear = new Date().getFullYear();
  copyrightElement.textContent = copyrightElement.textContent.replace('2026', currentYear);
}

// ===== Prevent Form Resubmission on Page Refresh =====
if (window.history.replaceState) {
  window.history.replaceState(null, null, window.location.href);
}

// ===== Console Welcome Message (Professional Touch) =====
console.log('%c🚀 Kaleb Degu Portfolio | Civil Engineer & Infrastructure Specialist', 'color: #e67e22; font-size: 14px; font-weight: bold;');
console.log('%c✨ Built with modern web technologies | Responsive | WCAG Compliant', 'color: #64748b; font-size: 12px;');
console.log('%c📧 For actual email delivery, configure EmailJS or backend API', 'color: #22c55e; font-size: 11px;');

// ===== Optional: Add animation on scroll for cards =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply fade-in animation to cards
document.querySelectorAll('.project-tile, .tool-card, .thematic-card, .tech-category').forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(card);
});