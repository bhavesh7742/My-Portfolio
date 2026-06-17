/**
 * Bhavesh Kumar — Portfolio Javascript
 * Features:
 * - Hamburger mobile menu toggle
 * - Sticky navbar on scroll
 * - Dynamic active section highlight in navbar
 * - Typing animation effect in Hero section
 * - Scroll reveal animations
 * - Client-side form validation and interactive mock submission
 * - Back to top button visibility & action
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. DYNAMIC YEAR
  // ==========================================
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear().toString();
  }

  // ==========================================
  // 2. STICKY NAVBAR
  // ==========================================
  const navbar = document.getElementById('navbar');
  const scrollThreshold = 50;

  function handleNavbarScroll() {
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // Initial check

  // ==========================================
  // 3. MOBILE HAMBURGER MENU
  // ==========================================
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('nav-links');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const navLinks = document.querySelectorAll('.nav-link');

  function toggleMenu() {
    const isOpen = hamburger.classList.toggle('active');
    navLinksList.classList.toggle('open');
    mobileOverlay.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen.toString());
  }

  function closeMenu() {
    hamburger.classList.remove('active');
    navLinksList.classList.remove('open');
    mobileOverlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMenu);
  }

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on ESC key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
    }
  });

  // ==========================================
  // 4. ACTIVE NAV LINK ON SCROLL
  // ==========================================
  const sections = document.querySelectorAll('section[id]');

  function highlightActiveSection() {
    const scrollPos = window.scrollY + 100; // Offset for navbar

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveSection);
  highlightActiveSection(); // Run once initially

  // ==========================================
  // 5. TYPING ANIMATION (Hero Section Tagline)
  // ==========================================
  const typedTextSpan = document.getElementById('typed-text');
  const roles = [
    "Full Stack Developer",
    "MERN Stack Developer",
    "DSA Learner",
    "GATE 2026 Aspirant"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100; // speed of typing
  let eraseSpeed = 50;   // speed of erasing
  let delayBetweenRoles = 2000; // wait before next role

  function typeEffect() {
    if (!typedTextSpan) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      // Erasing characters
      typedTextSpan.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      
      // Delay speed
      setTimeout(typeEffect, eraseSpeed);
    } else {
      // Typing characters
      typedTextSpan.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;

      // Delay speed
      setTimeout(typeEffect, typingSpeed);
    }

    // Checking boundaries
    if (!isDeleting && charIndex === currentRole.length) {
      // Finished typing, pause, then start deleting
      isDeleting = true;
      setTimeout(typeEffect, delayBetweenRoles);
    } else if (isDeleting && charIndex === 0) {
      // Finished erasing, switch to next word
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      // Small pause before typing again
      setTimeout(typeEffect, 500);
    }
  }

  // Start typing loop
  if (typedTextSpan) {
    setTimeout(typeEffect, 1000);
  }

  // ==========================================
  // 6. SCROLL REVEAL (Reveal Animations)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve to run animation only once
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1, // trigger when 10% of element is visible
    rootMargin: '0px 0px -50px 0px' // offset so elements don't pop in too early at the bottom
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // ==========================================
  // 7. BACK TO TOP BUTTON
  // ==========================================
  const backToTopBtn = document.getElementById('back-to-top');

  function handleBackToTopVisibility() {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  if (backToTopBtn) {
    window.addEventListener('scroll', handleBackToTopVisibility);
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // 8. CONTACT FORM UI & VALIDATION (Mock Submission)
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve elements
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email-input');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');
      const submitBtn = document.getElementById('contact-submit');

      let isValid = true;

      // Simple Validation Helper
      function validateField(input) {
        if (!input.value.trim()) {
          input.classList.add('error');
          isValid = false;
        } else {
          input.classList.remove('error');
        }
      }

      validateField(nameInput);
      validateField(emailInput);
      validateField(subjectInput);
      validateField(messageInput);

      // Specific email format validation
      if (emailInput.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
          emailInput.classList.add('error');
          isValid = false;
        }
      }

      if (!isValid) {
        formStatus.textContent = 'Please fill out all required fields correctly.';
        formStatus.className = 'form-note error';
        return;
      }

      // Mock interactive loading state
      submitBtn.disabled = true;
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = `
        <svg class="spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="animation: spin 1s linear infinite;">
          <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
        </svg> Sending...`;
      formStatus.textContent = '';

      // Mock delay submission simulation (1.5 seconds)
      setTimeout(() => {
        formStatus.textContent = 'Thank you, Bhavesh will receive your message soon!';
        formStatus.className = 'form-note success';
        
        // Reset form
        contactForm.reset();
        
        // Restore submit button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Clear status text after 5s
        setTimeout(() => {
          formStatus.textContent = '';
        }, 5000);

      }, 1500);
    });
  }

});

// Add dynamic CSS keyframe animation for spinning loader
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`;
document.head.appendChild(styleSheet);
