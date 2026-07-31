/* ================================================================
   THE CUSTOMER SCIENCE — script.js  v2
   Incluye: EmailJS para envío real de formulario
================================================================ */

/* ----------------------------------------------------------------
   EMAILJS CONFIGURATION
   ─────────────────────────────────────────────────────────────────
   PASOS PARA ACTIVAR EL ENVÍO DE EMAILS:

   1. Crear cuenta gratuita en https://www.emailjs.com/
   2. En EmailJS Dashboard → "Email Services" → Add New Service
      (Gmail, Outlook, etc.) → copiar el Service ID
   3. En "Email Templates" → Create New Template
      Usar estas variables en el cuerpo del template:
        {{from_name}}   — nombre del contacto
        {{reply_to}}    — email del contacto
        {{company}}     — empresa
        {{phone}}       — teléfono
        {{service}}     — servicio de interés
        {{message}}     — mensaje
      Copiar el Template ID
   4. En "Account" → copiar tu Public Key
   5. Reemplazar los valores de las 3 constantes de abajo:

   ⚠️  El formulario NO enviará mails hasta que completes estos datos.
   ⚠️  El plan gratuito de EmailJS permite 200 emails/mes.
---------------------------------------------------------------- */
const EMAILJS_PUBLIC_KEY  = 'TU_PUBLIC_KEY_AQUI';   // ← reemplazar
const EMAILJS_SERVICE_ID  = 'TU_SERVICE_ID_AQUI';   // ← reemplazar
const EMAILJS_TEMPLATE_ID = 'TU_TEMPLATE_ID_AQUI';  // ← reemplazar

/* ----------------------------------------------------------------
   INIT
---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {

  // Inicializar EmailJS con la public key
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  /* ----------------------------------------------------------------
     CUSTOM CURSOR
  ---------------------------------------------------------------- */
  const cursorDot    = document.getElementById('cursor');
  const cursorFollow = document.getElementById('cursor-follower');
  let mouseX = 0, mouseY = 0, followX = 0, followY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  (function animateFollower() {
    followX += (mouseX - followX) * 0.11;
    followY += (mouseY - followY) * 0.11;
    cursorFollow.style.left = followX + 'px';
    cursorFollow.style.top  = followY + 'px';
    requestAnimationFrame(animateFollower);
  })();

  document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity = '0'; cursorFollow.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursorDot.style.opacity = '1'; cursorFollow.style.opacity = '1';
  });


  /* ----------------------------------------------------------------
     NAVBAR — hide on scroll down / reveal on scroll up
  ---------------------------------------------------------------- */
  const nav = document.getElementById('nav');
  let lastScrollY = 0, ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        y > 60  ? nav.classList.add('scrolled')    : nav.classList.remove('scrolled');
        (y > lastScrollY && y > 120)
                ? nav.classList.add('hidden')       : nav.classList.remove('hidden');

        // Progress bar
        const total = document.body.scrollHeight - window.innerHeight;
        document.getElementById('progress-bar').style.width =
          (total > 0 ? (y / total) * 100 : 0) + '%';

        lastScrollY = y; ticking = false;
      });
      ticking = true;
    }
  });


  /* ----------------------------------------------------------------
     MOBILE MENU
  ---------------------------------------------------------------- */
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');

  const openMenu  = () => { mobileMenu.classList.add('open');    hamburger.classList.add('open');    document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { mobileMenu.classList.remove('open'); hamburger.classList.remove('open'); document.body.style.overflow = ''; };

  hamburger.addEventListener('click', () => mobileMenu.classList.contains('open') ? closeMenu() : openMenu());
  mobileClose.addEventListener('click', closeMenu);
  document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', closeMenu));


  /* ----------------------------------------------------------------
     AOS — Animate On Scroll
  ---------------------------------------------------------------- */
  const aosObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.aosDelay || 0, 10);
        setTimeout(() => entry.target.classList.add('in-view'), delay);
        aosObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-aos]').forEach(el => aosObs.observe(el));


  /* ----------------------------------------------------------------
     COUNTER ANIMATION
  ---------------------------------------------------------------- */
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const step = target / 45;
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current);
      }, 28);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-num[data-count]').forEach(el => counterObs.observe(el));


  /* ----------------------------------------------------------------
     PARALLAX — hero blob & geo shapes
  ---------------------------------------------------------------- */
  const heroBlob  = document.querySelector('.hero-blob');
  const geoShapes = document.querySelectorAll('.geo');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (heroBlob) heroBlob.style.transform = `translateY(calc(-50% + ${y * 0.18}px))`;
    geoShapes.forEach((geo, i) => {
      const speeds = [0.08, 0.12, 0.06, 0.04, 0.1];
      geo.style.transform = `translateY(${y * speeds[i % speeds.length]}px)`;
    });
  }, { passive: true });


  /* ----------------------------------------------------------------
     SERVICE CARDS — 3D tilt on hover
  ---------------------------------------------------------------- */
  document.querySelectorAll('.svc-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = card.getBoundingClientRect();
      const rotX = ((e.clientY - top  - height / 2) / (height / 2)) * -3;
      const rotY = ((e.clientX - left - width  / 2) / (width  / 2)) *  3;
      card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.01)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });


  /* ----------------------------------------------------------------
     PROFILE CARD — subtle tilt
  ---------------------------------------------------------------- */
  const profileCard = document.querySelector('.profile-card');
  if (profileCard) {
    profileCard.addEventListener('mousemove', (e) => {
      const { left, top, width, height } = profileCard.getBoundingClientRect();
      const x = (e.clientX - left - width  / 2) / 20;
      const y = (e.clientY - top  - height / 2) / 20;
      profileCard.style.transform  = `translate(${-3 + x * .3}px, ${-3 + y * .3}px)`;
      profileCard.style.boxShadow  = `${6 - x * .3}px ${6 - y * .3}px 0 var(--yellow)`;
    });
    profileCard.addEventListener('mouseleave', () => {
      profileCard.style.transform = '';
      profileCard.style.boxShadow = '';
    });
  }


  /* ----------------------------------------------------------------
     EXPERTISE CHIPS — stagger reveal
  ---------------------------------------------------------------- */
  const chipsWrap = document.querySelector('.expertise-chips');
  if (chipsWrap) {
    const chipObs = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      chipsWrap.querySelectorAll('.chip').forEach((chip, i) => {
        chip.style.opacity = '0';
        chip.style.transform = 'translateY(12px)';
        setTimeout(() => {
          chip.style.transition = 'opacity .45s ease, transform .45s ease';
          chip.style.opacity    = '1';
          chip.style.transform  = 'translateY(0)';
        }, i * 60);
      });
      chipObs.unobserve(chipsWrap);
    }, { threshold: 0.3 });
    chipObs.observe(chipsWrap);
  }


  /* ----------------------------------------------------------------
     CLIENT ITEMS — ripple click effect
  ---------------------------------------------------------------- */
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = '@keyframes ripple-anim { to { transform:scale(1); opacity:0; } }';
  document.head.appendChild(rippleStyle);

  document.querySelectorAll('.client-item').forEach(item => {
    item.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      const rect   = item.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height) * 1.5;
      ripple.style.cssText = `
        position:absolute; width:${size}px; height:${size}px;
        background:rgba(245,230,66,.5); border-radius:50%;
        top:${e.clientY - rect.top - size/2}px;
        left:${e.clientX - rect.left - size/2}px;
        transform:scale(0); animation:ripple-anim .55s ease forwards;
        pointer-events:none;
      `;
      item.style.position = 'relative'; item.style.overflow = 'hidden';
      item.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });


  /* ----------------------------------------------------------------
     SECTION TITLE REVEAL on scroll
  ---------------------------------------------------------------- */
  document.querySelectorAll('.services-title, .process-intro h2, .contact-left h2').forEach(title => {
    title.style.cssText = 'opacity:0; transform:translateY(20px); transition:opacity .7s ease, transform .7s ease;';
    new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        title.style.opacity   = '1';
        title.style.transform = 'translateY(0)';
      }
    }, { threshold: 0.25 }).observe(title);
  });


  /* ----------------------------------------------------------------
     PROCESS STEP — number glow
  ---------------------------------------------------------------- */
  document.querySelectorAll('.mini-step').forEach(step => {
    step.addEventListener('mouseenter', () => {
      const num = step.querySelector('span');
      if (num) num.style.textShadow = '0 0 24px rgba(245,230,66,.8)';
    });
    step.addEventListener('mouseleave', () => {
      const num = step.querySelector('span');
      if (num) num.style.textShadow = '';
    });
  });


  /* ----------------------------------------------------------------
     SMOOTH ANCHOR SCROLL (with nav offset)
  ---------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('nav').offsetHeight;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navH, behavior: 'smooth' });
    });
  });


  /* ----------------------------------------------------------------
     CONTACT FORM — EmailJS real submission
  ---------------------------------------------------------------- */
  const form      = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const statusEl  = document.getElementById('form-status');

  if (!form) return;

  function setStatus(type, message) {
    statusEl.className = 'form-status ' + type;
    statusEl.textContent = message;
    statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function clearStatus() {
    statusEl.className = 'form-status';
    statusEl.textContent = '';
  }

  function setLoading(loading) {
    const btnText  = submitBtn.querySelector('.btn-submit-text');
    const btnArrow = submitBtn.querySelector('.btn-submit-arrow');
    if (loading) {
      submitBtn.disabled = true;
      btnText.textContent  = 'Enviando…';
      btnArrow.textContent = '⏳';
    } else {
      submitBtn.disabled = false;
      btnText.textContent  = 'Envianos un mensaje';
      btnArrow.textContent = '→';
    }
  }

  function validateForm() {
    const name  = document.getElementById('f-name').value.trim();
    const email = document.getElementById('f-email').value.trim();
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      setStatus('error', '⚠️ Por favor ingresá tu nombre y apellido.');
      document.getElementById('f-name').focus();
      return false;
    }
    if (!email || !emailRe.test(email)) {
      setStatus('error', '⚠️ Por favor ingresá un email válido.');
      document.getElementById('f-email').focus();
      return false;
    }
    return true;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearStatus();

    if (!validateForm()) return;

    // Verificar que las keys de EmailJS fueron configuradas
    if (
      EMAILJS_PUBLIC_KEY  === 'TU_PUBLIC_KEY_AQUI'  ||
      EMAILJS_SERVICE_ID  === 'TU_SERVICE_ID_AQUI'  ||
      EMAILJS_TEMPLATE_ID === 'TU_TEMPLATE_ID_AQUI'
    ) {
      setStatus('error',
        '⚙️ El formulario aún no está configurado. ' +
        'Por favor reemplazá las constantes de EmailJS en script.js con tus credenciales.'
      );
      return;
    }

    setLoading(true);

    // Armar el objeto de template params
    const templateParams = {
      from_name: document.getElementById('f-name').value.trim(),
      reply_to:  document.getElementById('f-email').value.trim(),
      company:   document.getElementById('f-company').value.trim() || '(no indicada)',
      phone:     document.getElementById('f-phone').value.trim()   || '(no indicado)',
      service:   document.getElementById('f-service').value        || '(no indicado)',
      message:   document.getElementById('f-message').value.trim() || '(sin mensaje)',
    };

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);

      // Éxito
      setStatus('success',
        '✅ ¡Mensaje enviado! Nos pondremos en contacto a la brevedad.'
      );
      form.reset();

      // Efecto visual en el botón
      const btnText  = submitBtn.querySelector('.btn-submit-text');
      const btnArrow = submitBtn.querySelector('.btn-submit-arrow');
      btnText.textContent  = '¡Enviado!';
      btnArrow.textContent = '✓';
      submitBtn.style.background = 'var(--yellow)';
      submitBtn.style.color      = 'var(--ink)';

      setTimeout(() => {
        btnText.textContent  = 'Envianos un mensaje';
        btnArrow.textContent = '→';
        submitBtn.style.background = '';
        submitBtn.style.color      = '';
        submitBtn.disabled = false;
      }, 4000);

    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('error',
        '❌ Hubo un problema al enviar el mensaje. ' +
        'Por favor intentá de nuevo o escribinos directamente a ariel@thecustomerscience.com'
      );
      setLoading(false);
    }
  });

  // Live validation feedback
  document.getElementById('f-name').addEventListener('blur', () => {
    if (!document.getElementById('f-name').value.trim()) {
      document.getElementById('f-name').style.borderColor = '#e05555';
    } else {
      document.getElementById('f-name').style.borderColor = '';
    }
  });
  document.getElementById('f-email').addEventListener('blur', () => {
    const val = document.getElementById('f-email').value.trim();
    const ok  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    document.getElementById('f-email').style.borderColor = (!val || ok) ? '' : '#e05555';
  });

}); // end DOMContentLoaded