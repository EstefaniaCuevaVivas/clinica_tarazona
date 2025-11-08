document.addEventListener('DOMContentLoaded', function () {
  function abrirModal(id) {
    document.getElementById(id).classList.add('open');
    document.getElementById(id).setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function cerrarModal(id) {
    document.getElementById(id).classList.remove('open');
    document.getElementById(id).setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  // Abrir modales al hacer clic en las imágenes
  const btnClinicos = document.getElementById('btn-modal-clinicos');
  const btnPeluqueria = document.getElementById('btn-modal-peluqueria');
  const btnUrgencias = document.getElementById('btn-modal-urgencias');
  if (btnClinicos) {
    btnClinicos.addEventListener('click', () => abrirModal('modal-clinicos'));
    btnClinicos.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') abrirModal('modal-clinicos'); });
  }
  if (btnPeluqueria) {
    btnPeluqueria.addEventListener('click', () => abrirModal('modal-peluqueria'));
    btnPeluqueria.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') abrirModal('modal-peluqueria'); });
  }
  if (btnUrgencias) {
    btnUrgencias.addEventListener('click', () => abrirModal('modal-urgencias'));
    btnUrgencias.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') abrirModal('modal-urgencias'); });
  }
  // Cerrar modales
  document.getElementById('cerrar-modal-clinicos')?.addEventListener('click', () => cerrarModal('modal-clinicos'));
  document.getElementById('cerrar-modal-peluqueria')?.addEventListener('click', () => cerrarModal('modal-peluqueria'));
  document.getElementById('cerrar-modal-urgencias')?.addEventListener('click', () => cerrarModal('modal-urgencias'));
  // Cerrar modal con Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      ['modal-clinicos','modal-peluqueria','modal-urgencias'].forEach(id => cerrarModal(id));
    }
  });
  // Cerrar modal al hacer clic fuera del contenido
  ['modal-clinicos','modal-peluqueria','modal-urgencias'].forEach(id => {
    const modal = document.getElementById(id);
    if (modal) {
      modal.addEventListener('click', function(e) {
        if (e.target === modal) cerrarModal(id);
      });
    }
  });
});
// Menú hamburguesa accesible
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('navbar-nav');
if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', nav.classList.contains('open'));
  });
}
// Cerrar menú al navegar (móvil)
document.querySelectorAll('.navbar-nav a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 801 && nav.classList.contains('open')) {
      nav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
});
// Banner cookies
const cookiesBanner = document.getElementById('banner-cookies');
const cookiesBtn = document.getElementById('btn-cookies');
if (cookiesBanner && cookiesBtn) {
  cookiesBtn.addEventListener('click', () => {
    cookiesBanner.classList.add('hide');
    localStorage.setItem('cookiesAccepted', '1');
  });
  if (localStorage.getItem('cookiesAccepted')) {
    cookiesBanner.classList.add('hide');
  }
}
// Slider testimonios
const slider = document.querySelector('.slider');
if (slider) {
  const track = slider.querySelector('.slider-track');
  const slides = slider.querySelectorAll('.slider-slide');
  const dots = slider.querySelectorAll('.slider-dot');
  let idx = 0;
  function showSlide(i) {
    idx = i;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle('active', j === i));
  }
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => showSlide(i));
  });
  showSlide(0);
}
// Validación y envío simulado del formulario de contacto
const form = document.getElementById('form-contacto');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('.error').forEach(el => el.textContent = '');
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const tel = form.telefono.value.trim();
    const motivo = form.motivo.value;
    const mensaje = form.mensaje.value.trim();
    const fecha = form.fecha.value;
    const rgpd = form.rgpd.checked;
    if (!nombre) {
      valid = false;
      form.querySelector('.error-nombre').textContent = 'Por favor, introduce tu nombre.';
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      valid = false;
      form.querySelector('.error-email').textContent = 'Introduce un email válido.';
    }
    if (!tel || !/^\d{9}$/.test(tel)) {
      valid = false;
      form.querySelector('.error-telefono').textContent = 'Introduce un teléfono válido (9 dígitos).';
    }
    if (!motivo) {
      valid = false;
      form.querySelector('.error-motivo').textContent = 'Selecciona un motivo.';
    }
    if (!mensaje) {
      valid = false;
      form.querySelector('.error-mensaje').textContent = 'Escribe tu mensaje.';
    }
    if (!fecha) {
      valid = false;
      form.querySelector('.error-fecha').textContent = 'Selecciona una fecha.';
    }
    if (!rgpd) {
      valid = false;
      form.querySelector('.error-rgpd').textContent = 'Debes aceptar la política de privacidad.';
    }
    if (valid) {
      document.getElementById('modal-gracias').classList.add('open');
      form.reset();
    }
  });
  document.getElementById('cerrar-modal').addEventListener('click', function() {
    document.getElementById('modal-gracias').classList.remove('open');
  });
}

// Acordeón accesible para precios (Laboratorio y Documentación)
document.addEventListener('DOMContentLoaded', function () {
  const acordeonBtns = document.querySelectorAll('.acordeon-titulo');
  acordeonBtns.forEach(boton => {
    boton.addEventListener('click', function () {
      const panel = document.getElementById(boton.getAttribute('aria-controls'));
      const acordeon = boton.closest('.acordeon');
      const abierto = boton.getAttribute('aria-expanded') === 'true';
      if (abierto) {
        boton.setAttribute('aria-expanded', 'false');
        const icon = boton.querySelector('.acordeon-simbolo, .acordeon-icono');
        if (icon) icon.textContent = '+';
        if (panel) panel.hidden = true;
        if (acordeon) acordeon.classList.remove('is-open');
      } else {
        boton.setAttribute('aria-expanded', 'true');
        const icon = boton.querySelector('.acordeon-simbolo, .acordeon-icono');
        if (icon) icon.textContent = '–';
        if (panel) { panel.hidden = false; panel.focus && panel.focus(); }
        if (acordeon) acordeon.classList.add('is-open');
      }
    });
    // Accesibilidad: abrir/cerrar con Enter/Espacio
    boton.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        boton.click();
      }
      // Flechas: navegar entre acordeones
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        let next = boton.parentElement.nextElementSibling;
        while (next && !next.querySelector('.acordeon-titulo')) next = next.nextElementSibling;
        const nextBtn = next ? next.querySelector('.acordeon-titulo') : acordeonBtns[0];
        if (nextBtn) nextBtn.focus();
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        let prev = boton.parentElement.previousElementSibling;
        while (prev && !prev.querySelector('.acordeon-titulo')) prev = prev.previousElementSibling;
        const prevBtn = prev ? prev.querySelector('.acordeon-titulo') : acordeonBtns[acordeonBtns.length - 1];
        if (prevBtn) prevBtn.focus();
      }
    });
  });
});