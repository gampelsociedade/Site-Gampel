/* =========================================================
   GAMPEL — configurações do site
   Altere SÓ AQUI os seus contatos: a página usa daqui.
   ========================================================= */
const GAMPEL = {
  // WhatsApp: só números, com 55 + DDD + número. Ex.: '5511987654321'
  whatsapp: '5511950442052',
  // Instagram: só o usuário, sem @. Deixe '' para esconder os links.
  instagram: 'gampel.oficial',
  // E-mail de contato. Deixe '' para esconder.
  email: 'gampelsociedade@gmail.com',
  // Mensagem padrão que já chega escrita no WhatsApp
  mensagemPadrao: 'Olá, Gampel! Vim pelo site e quero saber mais sobre as soluções para o meu negócio.',
};

(function () {
  const wa = (msg) =>
    'https://wa.me/' + GAMPEL.whatsapp + '?text=' + encodeURIComponent(msg || GAMPEL.mensagemPadrao);

  // Botões de WhatsApp: <a data-whatsapp="mensagem opcional">
  document.querySelectorAll('[data-whatsapp]').forEach((el) => {
    el.href = wa(el.getAttribute('data-whatsapp'));
    el.target = '_blank';
    el.rel = 'noopener';
  });

  // Instagram e e-mail: some da página se não estiver configurado
  document.querySelectorAll('[data-instagram]').forEach((el) => {
    if (!GAMPEL.instagram) return el.remove();
    el.href = 'https://instagram.com/' + GAMPEL.instagram;
    el.target = '_blank';
    el.rel = 'noopener';
    const label = el.querySelector('[data-instagram-label]');
    if (label) label.textContent = '@' + GAMPEL.instagram;
  });
  document.querySelectorAll('[data-email]').forEach((el) => {
    if (!GAMPEL.email) return el.remove();
    el.href = 'mailto:' + GAMPEL.email;
    const label = el.querySelector('[data-email-label]');
    if (label) label.textContent = GAMPEL.email;
  });

  // Ano no rodapé
  document.querySelectorAll('[data-ano]').forEach((el) => (el.textContent = new Date().getFullYear()));

  // Menu mobile: botão [data-menu-toggle] abre/fecha [data-menu]
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  if (toggle && menu) {
    const set = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
    };
    toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
    document.addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
  }

  // Abas [data-abas]: mostra um painel por vez (sem JS, todos aparecem)
  document.querySelectorAll('[data-abas]').forEach((grupo) => {
    const lista = grupo.querySelector('[role="tablist"]');
    const abas = [...grupo.querySelectorAll('[role="tab"]')];
    if (!lista || !abas.length) return;
    const mostrar = (aba, foco) => {
      abas.forEach((a) => {
        const ativa = a === aba;
        a.setAttribute('aria-selected', String(ativa));
        a.tabIndex = ativa ? 0 : -1;
        const painel = document.getElementById(a.getAttribute('aria-controls'));
        if (painel) painel.hidden = !ativa;
      });
      if (foco) aba.focus();
      aba.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
    abas.forEach((a, i) => {
      a.addEventListener('click', () => mostrar(a));
      a.addEventListener('keydown', (e) => {
        const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (passo) { e.preventDefault(); mostrar(abas[(i + passo + abas.length) % abas.length], true); }
        if (e.key === 'Home') { e.preventDefault(); mostrar(abas[0], true); }
        if (e.key === 'End') { e.preventDefault(); mostrar(abas[abas.length - 1], true); }
      });
    });
    lista.hidden = false;
    abas.forEach((a) => { const p = document.getElementById(a.getAttribute('aria-controls')); if (p) p.hidden = a.getAttribute('aria-selected') !== 'true'; a.tabIndex = a.getAttribute('aria-selected') === 'true' ? 0 : -1; });
  });

  // Animação de entrada ao rolar (respeita "reduzir movimento")
  const items = document.querySelectorAll('.reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => io.observe(el));
  }
})();
