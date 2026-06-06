document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================================
     STICKY NAVIGATION
     ========================================================================== */
  const navbar = document.querySelector('.navbar');
  const handleScrollNavbar = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScrollNavbar);
  handleScrollNavbar(); // Run once at start

  /* ==========================================================================
     MOBILE NAVIGATION MENU
     ========================================================================== */
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  };

  const closeMenu = () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  };

  hamburger.addEventListener('click', toggleMenu);
  navLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Close menu if clicked outside
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      closeMenu();
    }
  });

  /* ==========================================================================
     ACTIVE NAVIGATION LINK ON SCROLL
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  
  const highlightNavLink = () => {
    const scrollY = window.scrollY;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);
      
      if (targetLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetLink.classList.add('active');
        } else {
          targetLink.classList.remove('active');
        }
      }
    });
  };
  window.addEventListener('scroll', highlightNavLink);

  /* ==========================================================================
     SCROLL REVEAL ANIMATIONS
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const checkReveal = () => {
    const triggerBottom = window.innerHeight * 0.85;
    
    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      if (elTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', checkReveal);
  checkReveal(); // Run once at start

  /* ==========================================================================
     LIGHTBOX GALLERY
     ========================================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxTitle = lightbox.querySelector('.lightbox-caption-title');
  const lightboxCat = lightbox.querySelector('.lightbox-caption-cat');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const lightboxPrev = lightbox.querySelector('.lightbox-prev');
  const lightboxNext = lightbox.querySelector('.lightbox-next');

  // Extract gallery data from HTML items
  const galleryData = Array.from(galleryItems).map(item => {
    return {
      src: item.getAttribute('data-src') || item.querySelector('img').src,
      title: item.querySelector('.gallery-title').textContent,
      category: item.querySelector('.gallery-category').textContent
    };
  });

  let currentImageIndex = 0;

  const openLightbox = (index) => {
    currentImageIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop page scrolling
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Restore page scrolling
  };

  const updateLightboxContent = () => {
    const data = galleryData[currentImageIndex];
    lightboxImg.src = data.src;
    lightboxTitle.textContent = data.title;
    lightboxCat.textContent = data.category;
  };

  const navigateLightbox = (direction) => {
    currentImageIndex = (currentImageIndex + direction + galleryData.length) % galleryData.length;
    updateLightboxContent();
  };

  // Attach event listeners to gallery items
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(-1);
  });
  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(1);
  });

  // Close when clicking outside content
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  /* ==========================================================================
     TESTIMONIALS SLIDER
     ========================================================================== */
  const slider = document.querySelector('.testimonials-slider');
  const cards = document.querySelectorAll('.testimonial-card');
  const dotsContainer = document.querySelector('.testimonials-controls');
  let currentSlide = 0;
  let testimonialInterval;

  // Dynamically create pagination dots
  cards.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('testimonials-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
      goToSlide(index);
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.testimonials-dot');

  const goToSlide = (index) => {
    currentSlide = index;
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const nextSlide = () => {
    currentSlide = (currentSlide + 1) % cards.length;
    goToSlide(currentSlide);
  };

  const startAutoplay = () => {
    testimonialInterval = setInterval(nextSlide, 5000);
  };

  const resetAutoplay = () => {
    clearInterval(testimonialInterval);
    startAutoplay();
  };

  if (cards.length > 0) {
    startAutoplay();
  }

  /* ==========================================================================
     CONTACT FORM & SUCCESS MODAL
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const modalOverlay = document.getElementById('success-modal-overlay');
  const modalClose = document.getElementById('modal-close-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('form-name');
      const phoneInput = document.getElementById('form-phone');
      const serviceInput = document.getElementById('form-service');
      const messageInput = document.getElementById('form-message');
      
      let isValid = true;

      // Simple validations
      [nameInput, phoneInput].forEach(input => {
        if (!input.value.trim()) {
          input.style.borderColor = '#c62828';
          isValid = false;
        } else {
          input.style.borderColor = '';
        }
      });

      if (!isValid) return;

      // Mock submit (simulate API post or WhatsApp form)
      // Open success modal
      modalOverlay.classList.add('active');
      
      // Clear inputs
      contactForm.reset();
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
    
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }
});
