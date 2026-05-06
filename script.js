/* ============================================================
   AMEH ALLEN EV WEBSITE — script.js
   Interactions: Preloader, Navbar, Scroll Reveal, Form, etc.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ===================== PRELOADER =====================
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 2000);
  });

  // ===================== NAVBAR SCROLL =====================
  const navbar = document.getElementById('navbar');
  const scrollTop = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      scrollTop.classList.add('visible');
    } else {
      scrollTop.classList.remove('visible');
    }

    // Active nav item
    updateActiveNav();
  });

  // ===================== HAMBURGER MENU =====================
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  // Close menu on nav item click
  document.querySelectorAll('.nav-item:not(.dropdown-toggle)').forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // ===================== SCROLL TO TOP =====================
  scrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===================== ACTIVE NAV =====================
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-item');
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      const href = item.getAttribute('href');
      if (href && href === `#${current}`) {
        item.classList.add('active');
      }
    });
  }

  // ===================== SMOOTH SCROLLING =====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = 72;
        const targetPos = target.offsetTop - navHeight;

        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });

        // Close mobile menu
        navLinks.classList.remove('open');
      }
    });
  });

  // ===================== SCROLL REVEAL =====================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  // Add reveal to elements
  const revealTargets = [
    '.service-card',
    '.partner-card',
    '.why-card',
    '.gallery-item',
    '.contact-card',
    '.about-text-col',
    '.about-img-col',
    '.booking-info',
    '.booking-form-wrap',
    '.stat',
    '.detail-item'
  ];

  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  });

  // ===================== BOOKING FORM =====================
  const bookingForm = document.getElementById('bookingForm');

  if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const formData = new FormData(this);
      const name    = formData.get('name');
      const email   = formData.get('email');
      const phone   = formData.get('phone') || 'Not provided';
      const org     = formData.get('org') || 'Not provided';
      const service = formData.get('service');
      const date    = formData.get('date') || 'Flexible';
      const message = formData.get('message');

      // Build mailto link
      const subject = encodeURIComponent(`Consultation Request – ${service}`);
      const body = encodeURIComponent(
        `Hello Ameh Allen,\n\n` +
        `I would like to book a consultation with you.\n\n` +
        `────────────────────────\n` +
        `CONSULTATION REQUEST DETAILS\n` +
        `────────────────────────\n` +
        `Name:           ${name}\n` +
        `Email:          ${email}\n` +
        `Phone:          ${phone}\n` +
        `Organisation:   ${org}\n` +
        `Service Area:   ${service}\n` +
        `Preferred Date: ${date}\n\n` +
        `Message / Brief:\n${message}\n\n` +
        `────────────────────────\n\n` +
        `Regards,\n${name}`
      );

      const mailtoLink = `mailto:amehallenowoicho@gmail.com?subject=${subject}&body=${body}`;
      window.open(mailtoLink, '_blank');

      // Show success state
      showFormSuccess();
    });
  }

  function showFormSuccess() {
    const formWrap = document.querySelector('.booking-form-wrap');

    const successHTML = `
      <div class="form-success show">
        <div class="success-icon">⚡</div>
        <h3>Request Sent!</h3>
        <p>Your consultation request has been prepared. Your email client should have opened — please send the email to confirm your booking.</p>
        <p style="margin-top: 16px; color: var(--text-muted);">You can also reach Ameh directly via WhatsApp or phone for faster response.</p>
        <div style="display:flex; gap:12px; justify-content:center; margin-top:28px; flex-wrap:wrap;">
          <a href="https://wa.me/2349029199992" target="_blank" class="social-btn whatsapp">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp Now
          </a>
          <button onclick="resetForm()" style="padding:12px 24px; background:transparent; border:1px solid var(--border-bright); color:var(--cyber-blue); border-radius:8px; font-family:var(--font-display); font-size:0.7rem; letter-spacing:0.1em; cursor:pointer;">
            Submit Another
          </button>
        </div>
      </div>
    `;

    const existingForm = formWrap.querySelector('.booking-form');
    if (existingForm) {
      existingForm.style.display = 'none';
      formWrap.insertAdjacentHTML('beforeend', successHTML);
    }
  }

  window.resetForm = function() {
    const formWrap = document.querySelector('.booking-form-wrap');
    const success = formWrap.querySelector('.form-success');
    const form = formWrap.querySelector('.booking-form');
    if (success) success.remove();
    if (form) {
      form.style.display = '';
      form.reset();
    }
  };

  // ===================== TICKER PAUSE ON HOVER =====================
  const ticker = document.querySelector('.ticker');
  if (ticker) {
    ticker.addEventListener('mouseenter', () => {
      ticker.style.animationPlayState = 'paused';
    });
    ticker.addEventListener('mouseleave', () => {
      ticker.style.animationPlayState = 'running';
    });
  }

  // ===================== ANIMATED COUNTER =====================
  function animateCounter(el, target, duration = 1500) {
    const start = 0;
    const step = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
    }, 16);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const nums = entry.target.querySelectorAll('.stat-num[data-count]');
        nums.forEach(num => {
          animateCounter(num, parseInt(num.dataset.count));
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) statsObserver.observe(statsSection);

  // ===================== PARALLAX HERO BG =====================
  const heroBgImg = document.querySelector('.hero-bg-img');
  if (heroBgImg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBgImg.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    });
  }

  // ===================== CURSOR GLOW (DESKTOP) =====================
  if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
      position: fixed;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
  }

  // ===================== INIT =====================
  console.log('⚡ Ameh Allen EV Authority — amehallen.online');
  console.log('📧 amehallenowoicho@gmail.com');
  console.log('💬 WA: +234 902 919 9992');
});
