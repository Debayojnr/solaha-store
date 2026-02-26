(function () {

  // Year in footer
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Sticky nav shadow
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Mobile menu
  const burger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      burger.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => { mobileNav.hidden = true; });
    });
    document.addEventListener('click', e => {
      if (header && !header.contains(e.target)) mobileNav.hidden = true;
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = header ? header.offsetHeight + 16 : 80;
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    });
  });

  // Size badge selector — highlights chosen size + appends it to WhatsApp link
  document.querySelectorAll('.card').forEach(card => {
    const spans = card.querySelectorAll('.sizes span');
    const waBtn = card.querySelector('.wa-btn');
    if (!spans.length || !waBtn) return;
    const base = waBtn.href;
    spans.forEach(span => {
      span.addEventListener('click', () => {
        spans.forEach(s => s.classList.remove('active'));
        span.classList.add('active');
        waBtn.href = base + encodeURIComponent(span.textContent.trim());
      });
    });
  });

  // Scroll fade-in animations
  const fadeEls = document.querySelectorAll('.card, .cat-card, .faq, .section-head');
  if ('IntersectionObserver' in window && fadeEls.length) {
    fadeEls.forEach(el => el.classList.add('fade-in'));
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const siblings = [...(entry.target.parentElement?.children || [])];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => entry.target.classList.add('visible'), idx * 80);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    fadeEls.forEach(el => obs.observe(el));
  }

  // Track WhatsApp clicks — works with GA4 and Meta Pixel
  document.querySelectorAll('.wa-btn, .float-wa, .btn').forEach(btn => {
    if (!btn.href?.includes('wa.me')) return;
    btn.addEventListener('click', () => {
      const name = btn.closest('.card')?.querySelector('.product-name')?.textContent || 'general';
      if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', { event_category: 'engagement', event_label: name });
      }
      if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead', { content_name: name, content_category: 'Fashion' });
      }
    });
  });

})();

// Hero image carousel
(function() {
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  
  function showNextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }
  
  // Change image every 4 seconds
  setInterval(showNextSlide, 4000);
})();

// Close FAQ when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('details')) {
    document.querySelectorAll('details[open]').forEach(detail => {
      detail.removeAttribute('open');
    });
  }
});