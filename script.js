const CONFIG = {
  whatsapp: '5511940870490', // WhatsApp real do banner Eli Marques
  mensagemPadrao: 'Olá! Vim pelo site do Eli Marques Salão de Beleza e gostaria de agendar um horário.'
};

document.addEventListener('DOMContentLoaded', () => {
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  document.querySelectorAll('.js-wa').forEach((btn) => {
    const msg = btn.getAttribute('data-wa-msg') || CONFIG.mensagemPadrao;
    btn.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
  });

  // Montador de combo de beleza
  const chips = document.querySelectorAll('.chip');
  const listEl = document.getElementById('sum-list');
  const ctaEl = document.getElementById('sum-cta');

  function updateCombo() {
    const selected = Array.from(chips).filter((c) => c.classList.contains('active'));
    if (!selected.length) {
      chips[0].classList.add('active');
      chips[0].querySelector('span').textContent = '✓';
      return updateCombo();
    }
    listEl.innerHTML = '';
    const names = selected.map((c) => c.dataset.srv);
    names.forEach((n) => {
      const li = document.createElement('li');
      li.textContent = n;
      listEl.appendChild(li);
    });
    const msg = `Olá! Vim pelo site do Eli Marques Salão de Beleza e gostaria de agendar:\n- ${names.join('\n- ')}\n\nQuais horários vocês têm disponíveis?`;
    ctaEl.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  chips.forEach((c) => {
    c.addEventListener('click', () => {
      const on = c.classList.toggle('active');
      c.querySelector('span').textContent = on ? '✓' : '+';
      updateCombo();
    });
  });
  updateCombo();

  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-menu');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
});
