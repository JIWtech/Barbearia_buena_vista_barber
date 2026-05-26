document.addEventListener('DOMContentLoaded', () => {
  // --- HEADER SCROLL BEHAVIOR ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- MOBILE MENU TOGGLE ---
  const mobileToggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('nav');
  const navLinks = document.querySelectorAll('nav ul li a');

  if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      nav.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        nav.classList.remove('active');
      });
    });
  }

  // --- GALLERY LIGHTBOX SYSTEM ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox-modal');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-arrow.prev');
  const lightboxNext = document.querySelector('.lightbox-arrow.next');

  if (galleryItems.length > 0 && lightbox && lightboxImg) {
    let currentIndex = 0;
    const images = Array.from(galleryItems).map(item => {
      const img = item.querySelector('img');
      return {
        src: img.getAttribute('src'),
        alt: img.getAttribute('alt') || 'Foto Galeria Buena Vista'
      };
    });

    function openLightbox(index) {
      currentIndex = index;
      lightboxImg.setAttribute('src', images[currentIndex].src);
      lightboxImg.setAttribute('alt', images[currentIndex].alt);
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop scrolling background
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto'; // Restore scrolling
    }

    function showNext() {
      currentIndex = (currentIndex + 1) % images.length;
      lightboxImg.setAttribute('src', images[currentIndex].src);
      lightboxImg.setAttribute('alt', images[currentIndex].alt);
    }

    function showPrev() {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      lightboxImg.setAttribute('src', images[currentIndex].src);
      lightboxImg.setAttribute('alt', images[currentIndex].alt);
    }

    // Attach click listeners to gallery elements
    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        openLightbox(index);
      });
    });

    // Close controls
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    // Navigation buttons
    if (lightboxNext) lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      showNext();
    });
    if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      showPrev();
    });

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    });
  }

  // --- INTERSECTION OBSERVER FOR ANIMATIONS ---
  const animElements = document.querySelectorAll('[data-animate]');
  if ('IntersectionObserver' in window && animElements.length > 0) {
    const animObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          animObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animElements.forEach(el => {
      animObserver.observe(el);
    });
  } else {
    animElements.forEach(el => el.classList.add('animated'));
  }

  // --- DYNAMIC YOUTUBE EMBED WITH ORIGIN AND FALLBACK ---
  const ytIframe = document.querySelector('iframe[data-video-id]');
  const fallbackLink = document.querySelector('.video-fallback');
  if (ytIframe) {
    try {
      let origin = window.location.origin;
      if (!origin || origin === 'null' || origin.startsWith('file://')) {
        origin = 'http://localhost';
      }
      const videoId = ytIframe.getAttribute('data-video-id');
      const params = new URLSearchParams({ rel: '0', enablejsapi: '1', origin });
      ytIframe.src = `https://www.youtube.com/embed/${videoId}?${params.toString()}`;

      let loaded = false;
      ytIframe.addEventListener('load', () => {
        loaded = true;
        if (fallbackLink) fallbackLink.classList.add('hidden');
      });

      // If iframe doesn't load in 8s, show fallback link so user can open YouTube
      setTimeout(() => {
        if (!loaded && fallbackLink) fallbackLink.classList.remove('hidden');
      }, 8000);
    } catch (e) {
      if (fallbackLink) fallbackLink.classList.remove('hidden');
    }
  }
});
