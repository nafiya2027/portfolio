document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------
     Footer year
  --------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------
     Custom cursor (desktop only)
  --------------------------------------------------- */
  const cursorDot = document.getElementById('cursorDot');
  if (cursorDot && window.matchMedia('(min-width: 992px)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
    });
    const growTargets = document.querySelectorAll('a, button, .stack-layer, .project-card');
    growTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursorDot.classList.add('grow'));
      el.addEventListener('mouseleave', () => cursorDot.classList.remove('grow'));
    });
  }

  /* ---------------------------------------------------
     Scroll progress bar + navbar background toggle
  --------------------------------------------------- */
  const progressBar = document.getElementById('scrollProgress');
  const nav = document.getElementById('mainNav');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
    if (nav) nav.classList.toggle('scrolled', scrollTop > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------
     Collapse mobile nav after clicking a link
  --------------------------------------------------- */
  const navMenu = document.getElementById('navMenu');
  document.querySelectorAll('#navMenu .nav-link, #navMenu .btn').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('show')) {
        const collapse = bootstrap.Collapse.getOrCreateInstance(navMenu);
        collapse.hide();
      }
    });
  });

  /* ---------------------------------------------------
     Scroll reveal (IntersectionObserver)
  --------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------------------------------------------------
     Animated stat counters
  --------------------------------------------------- */
  const counters = document.querySelectorAll('.stat-num');
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const duration = 1200;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(c => counterObserver.observe(c));
  }

  /* ---------------------------------------------------
     Pipeline layer highlight on hover (hero signature)
  --------------------------------------------------- */
  const pipeLayers = document.querySelectorAll('.pipe-layer');
  const pipelineBody = document.getElementById('pipelineBody');
  if (pipelineBody && pipeLayers.length) {
    let idx = 0;
    const autoHighlight = () => {
      pipeLayers.forEach(l => l.classList.remove('active'));
      pipeLayers[idx].classList.add('active');
      idx = (idx + 1) % pipeLayers.length;
    };
    autoHighlight();
    const cycle = setInterval(autoHighlight, 1600);

    pipeLayers.forEach(layer => {
      layer.addEventListener('mouseenter', () => {
        clearInterval(cycle);
        pipeLayers.forEach(l => l.classList.remove('active'));
        layer.classList.add('active');
      });
    });
  }

  /* ---------------------------------------------------
     Contact form (front-end only demo handling)
  --------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        formNote.textContent = 'Please fill in every field before sending.';
        formNote.style.color = '#FF6A3D';
        return;
      }

      const submitBtn = form.querySelector('.btn-submit');
      const btnText = submitBtn.querySelector('.btn-text');
      const originalText = btnText.textContent;

      btnText.textContent = 'Sending...';
      submitBtn.disabled = true;

      // Simulated send — replace with a real fetch() call to your backend/API
      setTimeout(() => {
        btnText.textContent = originalText;
        submitBtn.disabled = false;
        formNote.style.color = '#10A594';
        formNote.textContent = 'Message received — I\'ll get back to you soon.';
        form.reset();
      }, 900);
    });
  }

  /* ---------------------------------------------------
     Smooth active nav-link state on scroll
  --------------------------------------------------- */
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.style.opacity = link.getAttribute('href') === `#${id}` ? '1' : '0.75';
          });
        }
      });
    }, { threshold: 0.5 });
    sections.forEach(s => navObserver.observe(s));
  }

});
