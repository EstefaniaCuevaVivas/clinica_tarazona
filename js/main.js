/**
 * MAIN.JS - Interactividad, Animaciones de Scroll (AOS), Navegación y Accesibilidad
 * Clínica Veterinaria Tarazona
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  /* ==========================================================================
     1. OBSERVEDOR DE SCROLL / ANIMACIONES ESTILO KATO (AOS)
     ========================================================================== */
  const animatedElements = document.querySelectorAll('[data-aos]');
  
  if ('IntersectionObserver' in window) {
    const animationObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
          // Desconectar una vez animado si data-aos-once no es falso
          if (entry.target.getAttribute('data-aos-once') !== 'false') {
            observer.unobserve(entry.target);
          }
        } else if (entry.target.getAttribute('data-aos-once') === 'false') {
          entry.target.classList.remove('aos-animate');
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.12
    });

    animatedElements.forEach(el => animationObserver.observe(el));
  } else {
    // Fallback si no hay soporte para IntersectionObserver
    animatedElements.forEach(el => el.classList.add('aos-animate'));
  }

  /* ==========================================================================
     2. MENÚ MÓVIL RESPONSIVO Y ACCESIBLE
     ========================================================================== */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('navbar-nav');
  let backdrop = document.querySelector('.nav-backdrop');

  if (!backdrop && nav) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(backdrop);
  }

  function toggleMenu(open) {
    if (!hamburger || !nav) return;
    const isOpen = typeof open === 'boolean' ? open : !nav.classList.contains('open');
    nav.classList.toggle('open', isOpen);
    if (backdrop) backdrop.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => toggleMenu());
    if (backdrop) backdrop.addEventListener('click', () => toggleMenu(false));

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        toggleMenu(false);
        hamburger.focus();
      }
    });

    // Cerrar al hacer clic en un enlace del menú en móvil
    // Solo cerramos para anclas de la misma página (#hash).
    // Para links a otras páginas el navegador ya recarga y el menú empieza cerrado.
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href') || '';
        // Es un hash del mismo documento si empieza con # o si es la misma página + #
        const isSamePage = href.startsWith('#') || (href.includes('#') && href.split('#')[0] === window.location.pathname.split('/').pop());
        if (window.innerWidth < 961 && isSamePage) {
          toggleMenu(false);
        }
        // Para links a otras páginas: dejamos que el navegador navegue sin interferencia
      });
    });
  }

  /* ==========================================================================
     3. HEADER STICKY CON SOMBRA DINÁMICA AL HACER SCROLL
     ========================================================================== */
  const header = document.querySelector('.header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ==========================================================================
     4. MODALES (Precios, Servicios y Agradecimiento)
     ========================================================================== */
  function abrirModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable) focusable.focus();
    }
  }

  function cerrarModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  // Gatillos de apertura
  const btnClinicos = document.getElementById('btn-modal-clinicos');
  const btnPeluqueria = document.getElementById('btn-modal-peluqueria');
  const btnUrgencias = document.getElementById('btn-modal-urgencias');

  if (btnClinicos) btnClinicos.addEventListener('click', () => abrirModal('modal-clinicos'));
  if (btnPeluqueria) btnPeluqueria.addEventListener('click', () => abrirModal('modal-peluqueria'));
  if (btnUrgencias) btnUrgencias.addEventListener('click', () => abrirModal('modal-urgencias'));

  // Botones de cierre
  document.querySelectorAll('.btn-cerrar-modal, [data-close-modal]').forEach(btn => {
    btn.addEventListener('click', function () {
      const modal = this.closest('.modal');
      if (modal) cerrarModal(modal.id);
    });
  });

  // Cerrar al pulsar fondo del modal
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal.id);
    });
  });

  // Cerrar modales con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.open').forEach(modal => cerrarModal(modal.id));
    }
  });

  /* ==========================================================================
     5. ACORDEONES ACCESIBLES
     ========================================================================== */
  const acordeonBtns = document.querySelectorAll('.acordeon-titulo');
  acordeonBtns.forEach(boton => {
    boton.addEventListener('click', function () {
      const acordeon = this.closest('.acordeon');
      const panelId = this.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const isExpanded = this.getAttribute('aria-expanded') === 'true';

      if (isExpanded) {
        this.setAttribute('aria-expanded', 'false');
        if (acordeon) acordeon.classList.remove('is-open');
        if (panel) panel.hidden = true;
      } else {
        this.setAttribute('aria-expanded', 'true');
        if (acordeon) acordeon.classList.add('is-open');
        if (panel) panel.hidden = false;
      }
    });

    // Teclas de flecha para navegar entre acordeones
    boton.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = this.closest('.acordeon')?.nextElementSibling?.querySelector('.acordeon-titulo');
        if (next) next.focus();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = this.closest('.acordeon')?.previousElementSibling?.querySelector('.acordeon-titulo');
        if (prev) prev.focus();
      }
    });
  });

  /* ==========================================================================
     6. FORMULARIO DE CONTACTO
     ========================================================================== */
  const contactForm = document.getElementById('form-contacto');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      // Limpiar errores
      contactForm.querySelectorAll('.error-text').forEach(el => el.textContent = '');

      const nombre = contactForm.nombre ? contactForm.nombre.value.trim() : '';
      const email = contactForm.email ? contactForm.email.value.trim() : '';
      const tel = contactForm.telefono ? contactForm.telefono.value.trim() : '';
      const mensaje = contactForm.mensaje ? contactForm.mensaje.value.trim() : '';
      const rgpd = contactForm.rgpd ? contactForm.rgpd.checked : true;

      if (!nombre) {
        isValid = false;
        const err = contactForm.querySelector('.error-nombre');
        if (err) err.textContent = 'Por favor, indícanos tu nombre.';
      }

      if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        isValid = false;
        const err = contactForm.querySelector('.error-email');
        if (err) err.textContent = 'Introduce una dirección de email válida.';
      }

      if (!tel || !/^\d{9}$/.test(tel.replace(/\s+/g, ''))) {
        isValid = false;
        const err = contactForm.querySelector('.error-telefono');
        if (err) err.textContent = 'Introduce un teléfono de contacto válido (9 dígitos).';
      }

      if (!mensaje) {
        isValid = false;
        const err = contactForm.querySelector('.error-mensaje');
        if (err) err.textContent = 'Por favor, describe en qué podemos ayudarte.';
      }

      if (!rgpd) {
        isValid = false;
        const err = contactForm.querySelector('.error-rgpd');
        if (err) err.textContent = 'Debes aceptar la política de privacidad.';
      }

      if (isValid) {
        abrirModal('modal-gracias');
        contactForm.reset();
      }
    });
  }

  /* ==========================================================================
     7. BANNER DE COOKIES
     ========================================================================== */
  const cookiesBanner = document.getElementById('banner-cookies');
  const cookiesBtn = document.getElementById('btn-cookies');

  if (cookiesBanner && cookiesBtn) {
    if (localStorage.getItem('tarazona_cookies_accepted') === 'true') {
      cookiesBanner.classList.add('hide');
    } else {
      cookiesBanner.classList.remove('hide');
    }

    cookiesBtn.addEventListener('click', () => {
      cookiesBanner.classList.add('hide');
      localStorage.setItem('tarazona_cookies_accepted', 'true');
    });
  }
});