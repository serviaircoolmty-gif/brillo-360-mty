/* 360° Brillo MTY — Main Scripts */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Scroll Progress ── */
  const bar = document.getElementById('scrollProgress');
  if (bar) {
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? (window.scrollY / h * 100) + '%' : '0%';
    });
  }

  /* ── Nav scroll ── */
  const nav = document.getElementById('navbar');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  /* ── Mobile nav ── */
  const mobileNav = document.getElementById('mobileNav');
  const openBtn = document.getElementById('mobileOpen');
  const closeBtn = document.getElementById('mobileClose');
  if (mobileNav && openBtn && closeBtn) {
    openBtn.addEventListener('click', () => mobileNav.classList.add('open'));
    closeBtn.addEventListener('click', () => mobileNav.classList.remove('open'));
    mobileNav.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => mobileNav.classList.remove('open'))
    );
  }

  /* ── Reveal on scroll ── */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach(el => observer.observe(el));

  /* ── Tabs ── */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const el = document.getElementById(target);
      if (el) el.classList.add('active');
    });
  });

  /* ── Contact form → WhatsApp ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value || '';
      const phone = document.getElementById('contactPhone')?.value || '';
      const type = document.getElementById('contactType')?.value || '';
      const msg = document.getElementById('contactMessage')?.value || '';
      const text = `Hola, soy ${name}.\nTeléfono: ${phone}\nTipo de servicio: ${type}\n\n${msg}`;
      window.open('https://wa.me/528182003017?text=' + encodeURIComponent(text), '_blank');
    });
  }

  /* ── Quoter estimate ── */
  const quoterType = document.getElementById('quoterType');
  const quoterSize = document.getElementById('quoterSize');
  const quoterFreq = document.getElementById('quoterFreq');
  const quoterResult = document.getElementById('quoterResult');
  function calcQuote() {
    if (!quoterType || !quoterSize || !quoterFreq || !quoterResult) return;
    const base = { casa:800, depto:600, oficina:1000, airbnb:700 };
    const sizeMult = { chico:1, mediano:1.5, grande:2.2 };
    const freqDisc = { unica:1, semanal:0.85, quincenal:0.9, mensual:0.95 };
    const b = base[quoterType.value] || 700;
    const s = sizeMult[quoterSize.value] || 1;
    const f = freqDisc[quoterFreq.value] || 1;
    const total = Math.round(b * s * f);
    quoterResult.textContent = '$' + total.toLocaleString('es-MX');
  }
  [quoterType, quoterSize, quoterFreq].forEach(el => {
    if (el) el.addEventListener('change', calcQuote);
  });
  calcQuote();
});
