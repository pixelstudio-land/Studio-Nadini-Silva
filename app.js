(() => {
  'use strict';

  /**
   * Canal oficial informado no briefing do Studio Nadini Silva (Ubaíra - BA)
   */
  const OFFICIAL_WA_URL = 'https://wa.me/message/7YS7SMMUCHPMP1';

  const ITEMS = [
    {
      src: 'assets/img/brow-04-lamination.webp',
      alt: 'Procedimento de Brow Lamination com fios alinhados para cima e acabamento natural no Studio Nadini Silva',
      cat: 'Brow Lamination',
      title: 'Fios alinhados e efeito natural',
      desc: 'Técnica personalizada respeitando o desenho natural e a direção dos fios para um olhar marcante e leve.'
    },
    {
      src: 'assets/img/brow-03-nano-efeito.webp',
      alt: 'Detalhe macro de sobrancelha com técnica de Brow Lamination e fios leves e definidos em Ubaíra-BA',
      cat: 'Brow Lamination',
      title: 'Leveza e volume na medida',
      desc: 'Acabamento polido fio a fio que realça a expressão sem pesar.'
    },
    {
      src: 'assets/img/brow-02-alinhamento.webp',
      alt: 'Resultado de Nanopigmentação suave e natural valorizando o olhar no Studio Nadini Silva',
      cat: 'Nanopigmentação',
      title: 'Harmonia e traço delicado',
      desc: 'Sombreado natural integrado aos fios reais para sobrancelhas equilibradas no dia a dia.'
    },
    {
      src: 'assets/img/brow-01-natural.webp',
      alt: 'Sobrancelha com acabamento natural e definição suave realizada por Nadini Silva em Ubaíra-BA',
      cat: 'Nanopigmentação',
      title: 'Preenchimento suave',
      desc: 'Correção delicada de falhas com resultado elegante e natural.'
    },
    {
      src: 'assets/img/lips-01-microlabial.webp',
      alt: 'Resultado de Microlabial com cor rosada suave e hidratação luminosa no Studio Nadini Silva',
      cat: 'Microlabial',
      title: 'Cor saudável e luminosidade',
      desc: 'Neutralização e tom rosado sutil devolvendo viço e uniformidade aos lábios.'
    },
    {
      src: 'assets/img/lips-02-gloss.webp',
      alt: 'Detalhe macro de Microlabial em tom terracota suave com acabamento hidratado no Studio Nadini Silva',
      cat: 'Microlabial',
      title: 'Tom quente e acabamento satin',
      desc: 'Pigmentação uniforme e delicada que valoriza o tom de pele natural.'
    },
    {
      src: 'assets/img/lips-03-revitalizacao.webp',
      alt: 'Lábios revitalizados com técnica Microlabial delicada e efeito natural em Ubaíra-BA',
      cat: 'Microlabial',
      title: 'Revitalização sutil',
      desc: 'Procedimento pensado para um efeito de lábios corados e cuidados todos os dias.'
    },
    {
      src: 'assets/img/lips-04-definicao.webp',
      alt: 'Microlabial com contorno definido e brilho intenso realizada no Studio Nadini Silva em Ubaíra-BA',
      cat: 'Microlabial',
      title: 'Contorno e brilho intenso',
      desc: 'Realce do contorno natural com tom vibrante e sofisticado.'
    }
  ];

  const HERO_ITEM = {
    src: 'assets/img/hero-nadini.webp',
    alt: 'Nadini Silva em blazer claro no Studio Nadini Silva em Ubaíra-BA',
    cat: 'Studio & Cursos · Ubaíra - BA',
    title: 'Nadini Silva',
    desc: 'Espaço acolhedor com profissionais parceiros e procedimentos personalizados em Brow Lamination, Nanopigmentação, Microlabial e Epilação.'
  };

  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function trackClick(source, service) {
    const payload = {
      event: 'whatsapp_lead',
      cta_source: source,
      service_name: service || 'Agendamento geral',
      brand: 'Studio Nadini Silva'
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', { content_name: source, content_category: payload.service_name });
      window.fbq('track', 'Contact', { content_name: source });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'WhatsApp',
        event_label: `${source}:${payload.service_name}`
      });
    }
    document.dispatchEvent(new CustomEvent('nadinisilva:whatsapp_click', { detail: payload }));
  }

  function initTracking() {
    document.querySelectorAll('[data-wa-track]').forEach((link) => {
      link.addEventListener('click', () => {
        trackClick(link.getAttribute('data-wa-track') || 'unknown', link.getAttribute('data-service') || '');
      });
    });
  }

  let toastTimer = null;
  function showToast(text) {
    const el = document.getElementById('toast');
    const txt = document.getElementById('toast-text');
    if (!el || !txt) return;
    txt.textContent = text;
    el.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { el.hidden = true; }, 2600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast('Procedimento copiado para colar no WhatsApp!');
    } catch (_) {
      showToast(text);
    }
  }

  // Filtro rápido por procedimento
  function initFilters() {
    const tabs = Array.from(document.querySelectorAll('[data-filter]'));
    const cards = Array.from(document.querySelectorAll('.gallery-card'));
    const grid = document.getElementById('gallery-grid');
    const epilacao = document.getElementById('epilacao-panel');
    if (!tabs.length || !grid) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-filter') || 'todos';
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });

        if (filter === 'epilacao') {
          grid.hidden = true;
          if (epilacao) epilacao.hidden = false;
          return;
        }

        grid.hidden = false;
        if (epilacao) epilacao.hidden = true;
        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          card.hidden = !(filter === 'todos' || cat === filter);
        });
      });
    });
  }

  // Progresso de leitura + leve paralaxe no arco editorial
  function initScrollEffects() {
    const fill = document.getElementById('scroll-line-fill');
    const outline = document.querySelector('.arch-outline');
    let ticking = false;

    const update = () => {
      const y = window.scrollY || window.pageYOffset;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (fill) fill.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
      if (outline && !prefersReduced() && window.innerWidth >= 960) {
        outline.style.transform = `translate3d(0, ${Math.min(18, y * 0.045).toFixed(1)}px, 0)`;
      } else if (outline) {
        outline.style.transform = '';
      }
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function initReveal() {
    const els = Array.from(document.querySelectorAll('.reveal-item'));
    if (!els.length || !('IntersectionObserver' in window) || prefersReduced()) return;
    els.forEach((el) => el.classList.add('is-pending'));
    const obs = new IntersectionObserver((entries) => {
      let i = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.style.transitionDelay = `${Math.min(i * 45, 180)}ms`;
        e.target.classList.remove('is-pending');
        obs.unobserve(e.target);
        i += 1;
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    els.forEach((el) => obs.observe(el));
  }

  function initFloatingWa() {
    const btn = document.getElementById('floating-wa');
    const hero = document.getElementById('hero');
    const closing = document.getElementById('fechamento');
    if (!btn || !hero || !closing || !('IntersectionObserver' in window)) return;

    let heroIn = true;
    let closingIn = false;
    const sync = () => btn.classList.toggle('is-visible', !heroIn && !closingIn);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) heroIn = e.isIntersecting;
        if (e.target === closing) closingIn = e.isIntersecting;
      });
      sync();
    }, { threshold: 0.14 });
    obs.observe(hero);
    obs.observe(closing);
  }

  function initLightbox() {
    const modal = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const stage = document.getElementById('lightbox-stage');
    const cat = document.getElementById('lightbox-cat');
    const title = document.getElementById('lightbox-title');
    const desc = document.getElementById('lightbox-desc');
    const counter = document.getElementById('lightbox-counter');
    const wa = document.getElementById('lightbox-wa');
    const copyBtn = document.getElementById('lightbox-copy-btn');
    const prev = document.getElementById('lightbox-prev');
    const next = document.getElementById('lightbox-next');
    if (!modal || !img || !stage || !cat || !title || !desc || !counter || !wa || !copyBtn) return;

    let current = 0;
    let isHeroMode = false;
    let lastTrigger = null;
    let touchX = 0;

    function render(idx) {
      const item = isHeroMode ? HERO_ITEM : ITEMS[(idx + ITEMS.length) % ITEMS.length];
      if (!isHeroMode) current = (idx + ITEMS.length) % ITEMS.length;

      img.src = item.src;
      img.alt = item.alt;
      cat.textContent = item.cat;
      title.textContent = item.title;
      desc.textContent = item.desc;
      counter.textContent = isHeroMode ? 'Studio Nadini Silva' : `${String(current + 1).padStart(2, '0')} / ${String(ITEMS.length).padStart(2, '0')}`;
      if (prev) prev.hidden = isHeroMode;
      if (next) next.hidden = isHeroMode;

      wa.setAttribute('href', OFFICIAL_WA_URL);
      wa.setAttribute('data-service', item.cat);
      copyBtn.textContent = 'Copiar nome do procedimento';
      copyBtn.onclick = () => {
        copyText(`Olá Nadini! Vi no site o resultado "${item.title}" (${item.cat}) e gostaria de agendar.`);
        copyBtn.textContent = 'Procedimento copiado ✓';
        window.setTimeout(() => {
          copyBtn.textContent = 'Copiar nome do procedimento';
        }, 2200);
      };
    }

    function open(key, trigger) {
      lastTrigger = trigger || null;
      isHeroMode = key === 'hero';
      render(isHeroMode ? 0 : parseInt(key, 10) || 0);
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      const closeBtn = modal.querySelector('.lightbox__close');
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      img.src = '';
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll('[data-lightbox-open]').forEach((el) => {
      el.addEventListener('click', () => open(el.getAttribute('data-lightbox-open') || '0', el));
    });
    modal.querySelectorAll('[data-lightbox-close]').forEach((el) => el.addEventListener('click', close));
    if (prev) prev.addEventListener('click', () => render(current - 1));
    if (next) next.addEventListener('click', () => render(current + 1));

    stage.addEventListener('touchstart', (e) => {
      if (isHeroMode || !e.changedTouches.length) return;
      touchX = e.changedTouches[0].clientX;
    }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (isHeroMode || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) render(dx > 0 ? current - 1 : current + 1);
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      if (e.key === 'Escape') close();
      if (!isHeroMode && e.key === 'ArrowLeft') render(current - 1);
      if (!isHeroMode && e.key === 'ArrowRight') render(current + 1);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTracking();
    initFilters();
    initScrollEffects();
    initReveal();
    initFloatingWa();
    initLightbox();
  });
})();
