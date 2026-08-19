/* =============================================
   PORTFOLIO — Vasudha Suryawanshi
   Full Advanced JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Page Loader ── */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 600);
  });

  /* ── AOS Init ── */
  AOS.init({ duration: 700, once: true, offset: 60, easing: 'ease-out-cubic' });

  /* ── Footer Year ── */
  document.getElementById('footerYear').textContent = new Date().getFullYear();

  /* ── Theme Toggle ── */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
  }

  /* ── Navbar Scroll Effect & Active Link ── */
  const navbar = document.getElementById('mainNav');
  const sections = document.querySelectorAll('section[id], .section-wrapper[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Scrolled class
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    // Back to Top
    const btn = document.getElementById('backToTop');
    btn.classList.toggle('visible', window.scrollY > 300);

    // Active nav link
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
    });
    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
    });
  }, { passive: true });

  /* ── Back to Top ── */
  document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Typed Text Animation ── */
  const phrases = [
    'AI/ML Enthusiast',
    'Web Developer',
    'Data Engineer',
    'MCA Student',
    'Frontend Developer',
    'ML Explorer'
  ];
  let pIdx = 0, cIdx = 0, isDeleting = false;
  const typedEl = document.getElementById('typedText');

  function typeLoop() {
    if (!typedEl) return;
    const phrase = phrases[pIdx];
    if (isDeleting) {
      typedEl.textContent = phrase.substring(0, --cIdx);
    } else {
      typedEl.textContent = phrase.substring(0, ++cIdx);
    }
    let delay = isDeleting ? 60 : 110;
    if (!isDeleting && cIdx === phrase.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && cIdx === 0) {
      isDeleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      delay = 300;
    }
    setTimeout(typeLoop, delay);
  }
  typeLoop();

  /* ── Particle Canvas ── */
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function createParticles() {
      particles = [];
      const count = Math.floor((canvas.width * canvas.height) / 14000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.5 + 0.4,
          dx: (Math.random() - 0.5) * 0.4,
          dy: (Math.random() - 0.5) * 0.4,
          o: Math.random() * 0.5 + 0.2
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      const color = isDark ? '88, 166, 255' : '9, 105, 218';

      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.o})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${color}, ${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawParticles);
    }

    resize();
    createParticles();
    drawParticles();
    window.addEventListener('resize', () => { resize(); createParticles(); }, { passive: true });
  }

  /* ── Skill Bar Animation (Intersection Observer) ── */
  const skillSection = document.getElementById('skills');
  if (skillSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          document.querySelectorAll('.skill-bar-fill').forEach(bar => {
            const target = bar.getAttribute('data-width');
            setTimeout(() => { bar.style.width = target + '%'; }, 200);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(skillSection);
  }

  /* ── Project Filter ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectItems.forEach(item => {
        const match = filter === 'all' || item.getAttribute('data-category') === filter;
        item.style.opacity = match ? '1' : '0';
        item.style.transform = match ? 'scale(1)' : 'scale(0.92)';
        item.style.pointerEvents = match ? '' : 'none';
        setTimeout(() => { item.style.display = match ? '' : 'none'; }, match ? 0 : 350);
        if (match) { setTimeout(() => { item.style.display = ''; item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10); }
      });
    });
  });

  /* ── Contact Form Submission ── */
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const submitBtn = document.getElementById('submitBtn');

  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      form.classList.add('was-validated');
      if (!form.checkValidity()) return;

      // Loading state
      const btnText = submitBtn.querySelector('.btn-text');
      const btnLoading = submitBtn.querySelector('.btn-loading');
      btnText.classList.add('d-none');
      btnLoading.classList.remove('d-none');
      submitBtn.disabled = true;

      const formData = new FormData(form);

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          formMessage.innerHTML = `
            <div class="alert alert-success border-0 d-flex align-items-center gap-2" style="background:rgba(35,134,54,0.15);color:#3fb950;border-radius:10px;">
              <i class="bi bi-check-circle-fill"></i>
              <span>Thanks! Your message has been sent. I'll get back to you soon.</span>
            </div>`;
          form.reset();
          form.classList.remove('was-validated');
        } else {
          const data = await response.json();
          const errorMsg = data.errors ? data.errors.map(e => e.message).join(', ') : 'Something went wrong.';
          throw new Error(errorMsg);
        }
      } catch (err) {
        formMessage.innerHTML = `
          <div class="alert alert-danger border-0 d-flex align-items-center gap-2" style="background:rgba(248,81,73,0.15);color:#f85149;border-radius:10px;">
            <i class="bi bi-exclamation-circle-fill"></i>
            <span>${err.message || 'Network error. Please check your connection.'}</span>
          </div>`;
      } finally {
        btnText.classList.remove('d-none');
        btnLoading.classList.add('d-none');
        submitBtn.disabled = false;
        setTimeout(() => { formMessage.innerHTML = ''; }, 6000);
      }
    });
  }

  /* ── Navbar collapse on mobile link click ── */
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const navCollapse = document.getElementById('navbarNav');
      if (navCollapse.classList.contains('show')) {
        bootstrap.Collapse.getInstance(navCollapse)?.hide();
      }
    });
  });

  /* ── Smooth scroll for all anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
