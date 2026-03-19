/**
 * script.js – Nexora Agency Website
 * Handles: Navbar scroll/toggle, smooth scrolling, scroll-reveal,
 *          counter animation, portfolio filter, testimonial slider,
 *          contact form, back-to-top, footer year, newsletter.
 */

/* ============================================================
   1. HELPERS
   ============================================================ */
/**
 * Run callback when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     2. FOOTER YEAR
     ========================================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     3. NAVBAR – Scroll Shrink & Active Link
     ========================================================= */
  const navbar      = document.getElementById('navbar');
  const navLinks    = document.querySelectorAll('.nav-link');
  const sections    = document.querySelectorAll('section[id]');
  const hamburger   = document.getElementById('hamburger');
  const navLinksEl  = document.getElementById('nav-links');

  // Shrink navbar on scroll
  window.addEventListener('scroll', onScroll, { passive: true });

  function onScroll() {
    // Shrink
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link highlighting based on section in view
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });

    // Back to top visibility
    toggleBackToTop();

    // Scroll reveal
    revealOnScroll();

    // Counter trigger (only once)
    maybeTriggerCounters();
  }

  /* =========================================================
     4. HAMBURGER MENU (Mobile)
     ========================================================= */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksEl.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinksEl.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinksEl.classList.remove('open');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!navLinksEl.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinksEl.classList.remove('open');
    }
  });

  /* =========================================================
     5. SMOOTH SCROLLING for anchor links
     ========================================================= */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navH = navbar ? navbar.offsetHeight : 70;
        const y = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  /* =========================================================
     6. SCROLL REVEAL
     ========================================================= */
  const revealEls = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    const trigger = window.innerHeight * 0.88;
    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < trigger) {
        el.classList.add('visible');
      }
    });
  }

  // Run on load too
  revealOnScroll();

  /* =========================================================
     7. ANIMATED COUNTER
     ========================================================= */
  const counterEls     = document.querySelectorAll('.stat-number');
  let   countersTriggered = false;

  function maybeTriggerCounters() {
    if (countersTriggered) return;
    const statsSection = document.querySelector('.hero-stats');
    if (!statsSection) return;
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      countersTriggered = true;
      counterEls.forEach(el => animateCounter(el));
    }
  }

  function animateCounter(el) {
    const target   = +el.getAttribute('data-count');
    const duration = 2000; // ms
    const step     = target / (duration / 16);
    let   current  = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 16);
  }

  // Trigger counters on initial load if visible
  maybeTriggerCounters();

  /* =========================================================
     8. PORTFOLIO FILTER
     ========================================================= */
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.classList.remove('hidden');
          // Re-trigger reveal if newly shown
          setTimeout(() => card.classList.add('visible'), 10);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* =========================================================
     9. TESTIMONIALS SLIDER (Mobile)
     ========================================================= */
  const track   = document.getElementById('testimonials-track');
  const prevBtn = document.getElementById('t-prev');
  const nextBtn = document.getElementById('t-next');
  const dotsEl  = document.getElementById('t-dots');

  if (track && prevBtn && nextBtn) {
    const cards     = track.querySelectorAll('.testimonial-card');
    let   current   = 0;
    let   isSlider  = false; // only active on mobile

    // Build dots
    cards.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.className = `t-dot${i === 0 ? ' active' : ''}`;
      dot.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(dot);
    });

    function goTo(index) {
      current = (index + cards.length) % cards.length;
      if (isSlider) {
        track.style.transform = `translateX(-${current * 100}%)`;
      }
      updateDots();
    }

    function updateDots() {
      dotsEl.querySelectorAll('.t-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    // Auto-play (slider mode only)
    let autoplay = setInterval(() => {
      if (isSlider) goTo(current + 1);
    }, 5000);

    // Detect slider mode
    function checkSliderMode() {
      isSlider = window.innerWidth <= 768;
    }

    checkSliderMode();
    window.addEventListener('resize', checkSliderMode);

    // Swipe / touch support
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? goTo(current + 1) : goTo(current - 1);
      }
    });
  }

  /* =========================================================
     10. CONTACT FORM
     ========================================================= */
  const contactForm  = document.getElementById('contact-form');
  const successMsg   = document.getElementById('form-success');
  const submitBtn    = document.getElementById('submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      const inputs = contactForm.querySelectorAll('[required]');
      let valid = true;
      inputs.forEach(input => {
        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = '#FC5C7D';
          input.addEventListener('input', () => { input.style.borderColor = ''; }, { once: true });
        }
      });
      if (!valid) return;

      // Simulate sending
      const btnSpan = submitBtn.querySelector('span');
      const btnIcon = submitBtn.querySelector('i');
      btnSpan.textContent = 'Sending…';
      btnIcon.className   = 'fas fa-spinner fa-spin';
      submitBtn.disabled  = true;

      setTimeout(() => {
        // Reset button
        btnSpan.textContent = 'Send Message';
        btnIcon.className   = 'fas fa-paper-plane';
        submitBtn.disabled  = false;

        // Show success
        successMsg.classList.add('show');
        contactForm.reset();

        // Hide success after 5s
        setTimeout(() => successMsg.classList.remove('show'), 5000);
      }, 1800);
    });
  }

  /* =========================================================
     11. NEWSLETTER FORM
     ========================================================= */
  const newsletterForm  = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!newsletterEmail.value.trim()) return;
      newsletterEmail.value = '';
      newsletterEmail.placeholder = '✓ Subscribed! Thank you.';
      setTimeout(() => { newsletterEmail.placeholder = 'your@email.com'; }, 4000);
    });
  }

  /* =========================================================
     12. BACK TO TOP BUTTON
     ========================================================= */
  const backTopBtn = document.getElementById('back-to-top');

  function toggleBackToTop() {
    if (backTopBtn) {
      if (window.scrollY > 400) {
        backTopBtn.classList.add('show');
      } else {
        backTopBtn.classList.remove('show');
      }
    }
  }

  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Initial scroll state on load
  onScroll();

}); // end DOMContentLoaded
