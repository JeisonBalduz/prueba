// Interacciones básicas para el sitio de Grupo SE

(function () {
  const root = document.documentElement;
  const body = document.body;

  // Header elevación on scroll
  const onScroll = () => {
    if (window.scrollY > 8) {
      body.classList.add('is-scrolled');
    } else {
      body.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Nav toggle (mobile)
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
    // Cerrar al navegar
    nav.addEventListener('click', (e) => {
      const target = e.target;
      if (target instanceof HTMLAnchorElement) nav.classList.remove('open');
    });
  }

  // Smooth scroll
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLAnchorElement && target.getAttribute('href')?.startsWith('#')) {
      const id = target.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });

  // Año en footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear().toString();

  // Autoscroll simple para testimonios (si hay overflow)
  // (Reservado) — Se puede reutilizar para un carrusel futuro

  // Validación sencilla del formulario de contacto
  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  if (form && msg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const text = String(data.get('message') || '').trim();
      if (!name || !email || !text) {
        msg.style.color = getComputedStyle(document.documentElement).getPropertyValue('--color-danger');
        msg.textContent = 'Por favor, completa todos los campos.';
        return;
      }
      msg.style.color = getComputedStyle(document.documentElement).getPropertyValue('--color-success');
      msg.textContent = '¡Gracias! Te contactaremos muy pronto.';
      form.reset();
    });
  }

  // Contacto: alternar entre acciones y formulario email
  const actions = document.getElementById('contactActions');
  const btnEmail = document.getElementById('btnEmail');
  const btnWhats = document.getElementById('btnWhats');
  const emailForm = document.getElementById('emailForm');
  const emailCancel = document.getElementById('emailCancel');
  const emailMsg = document.getElementById('emailMsg');
  if (btnEmail && emailForm && actions) {
    btnEmail.addEventListener('click', () => {
      actions.hidden = true;
      emailForm.hidden = false;
    });
  }
  if (emailCancel && actions && emailForm) {
    emailCancel.addEventListener('click', () => {
      emailForm.hidden = true;
      actions.hidden = false;
      emailMsg.textContent = '';
    });
  }
  if (emailForm && emailMsg) {
    emailForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(emailForm);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const text = String(data.get('message') || '').trim();
      if (!name || !email || !text) {
        emailMsg.style.color = getComputedStyle(document.documentElement).getPropertyValue('--color-danger');
        emailMsg.textContent = 'Por favor, completa todos los campos.';
        return;
      }
      emailMsg.style.color = getComputedStyle(document.documentElement).getPropertyValue('--color-success');
      emailMsg.textContent = 'Mensaje enviado. Te responderemos pronto.';
      emailForm.reset();
    });
  }

  // Carrusel de proyectos (legacy). Si existe el multi-carousel de Bootstrap, este bloque no se usa.
  const carousel = document.querySelector('[data-carousel]');
  const track = document.querySelector('[data-track]');
  const prevBtn = document.querySelector('[data-prev]');
  const nextBtn = document.querySelector('[data-next]');
  if (carousel && track && prevBtn && nextBtn) {
    const slides = Array.from(track.querySelectorAll('.slide'));
    let current = slides.findIndex(s => s.classList.contains('current-slide'));
    if (current < 0) current = 1; // centro por defecto

    const setSizes = (index) => {
      slides.forEach((s, i) => {
        s.classList.remove('large', 'small', 'current-slide');
        if (i === index) {
          s.classList.add('large', 'current-slide');
        } else {
          s.classList.add('small');
        }
      });
    };

    const centerSlide = (index) => {
      const target = slides[index];
      const trackBox = track.getBoundingClientRect();
      const slideBox = target.getBoundingClientRect();
      const offset = (slideBox.left + slideBox.width / 2) - (trackBox.left + trackBox.width / 2);
      track.scrollBy({ left: offset, behavior: 'smooth' });
    };

    const move = (dir) => {
      current = (current + dir + slides.length) % slides.length;
      setSizes(current);
      // esperar al reflow para centrar con las nuevas dimensiones
      setTimeout(() => centerSlide(current), 20);
    };

    // Inicial: centra el actual
    setSizes(current);
    setTimeout(() => centerSlide(current), 0);
    prevBtn.addEventListener('click', () => { stop(); move(-1); start(); });
    nextBtn.addEventListener('click', () => { stop(); move(1); start(); });

    // Autoavance
    let timerId = 0;
    const start = () => { timerId = window.setInterval(() => move(1), 5000); };
    const stop = () => { if (timerId) window.clearInterval(timerId); };
    start();

    // Pausa al interactuar
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    carousel.addEventListener('touchstart', stop, { passive: true });
    carousel.addEventListener('touchend', start, { passive: true });
  }
})();


