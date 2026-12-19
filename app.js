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
      src: 'assets/img/lips-03-revitalizacao.webp?v=2',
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

  // Fundo animado e interativo (luz quente + poeira dourada ultraleve)
  function initAmbientBackground() {
    const canvas = document.getElementById('ambient-canvas');
    const rootStyle = document.documentElement.style;
    if (prefersReduced() || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let paused = false;
    let lastTime = 0;
    let pointerActive = false;
    let lastPointerTs = 0;

    // Alvo do foco luminoso (segue mouse no desktop ou toque/deriva suave no mobile)
    const spotTarget = { x: window.innerWidth * 0.72, y: window.innerHeight * 0.26 };
    const spotCurr = { x: spotTarget.x, y: spotTarget.y };
    const pointer = { x: -999, y: -999 };
    const sparks = [];
    let motes = [];
    let scrollOffset = window.scrollY || 0;

    const createMote = (randomY) => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10 + Math.random() * 40,
      r: 0.9 + Math.random() * 1.9,
      vy: 9 + Math.random() * 15,
      vxAmp: 6 + Math.random() * 10,
      freq: 0.45 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.34,
      twinkle: 0.9 + Math.random() * 1.5,
      parallax: 0.04 + Math.random() * 0.12
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 22 : width < 1024 ? 30 : 40;
      motes = Array.from({ length: count }, () => createMote(true));
    };

    const spawnSparks = (x, y) => {
      if (sparks.length > 24) return;
      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.55;
        const speed = 18 + Math.random() * 34;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 8,
          r: 1.2 + Math.random() * 1.8,
          life: 1,
          decay: 1.2 + Math.random() * 0.6
        });
      }
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      spotTarget.x = e.clientX;
      spotTarget.y = e.clientY;
      pointerActive = true;
      lastPointerTs = performance.now();
    };

    const onPointerDown = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      spotTarget.x = e.clientX;
      spotTarget.y = e.clientY;
      pointerActive = true;
      lastPointerTs = performance.now();
      spawnSparks(e.clientX, e.clientY);
    };

    const onScroll = () => {
      scrollOffset = window.scrollY || 0;
    };

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused && !rafId) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const tick = (now) => {
      if (paused) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - (lastTime || now)) / 1000));
      lastTime = now;
      const t = now * 0.001;

      // Deriva automática suave quando o usuário não está movendo mouse/dedo (ótimo no mobile!)
      if (!pointerActive || now - lastPointerTs > 3600) {
        const scrollRatio = Math.min(1, scrollOffset / Math.max(1, document.documentElement.scrollHeight - height));
        spotTarget.x = width * (0.5 + 0.28 * Math.sin(t * 0.34));
        spotTarget.y = height * (0.28 + 0.34 * scrollRatio + 0.1 * Math.cos(t * 0.42));
      }

      spotCurr.x += (spotTarget.x - spotCurr.x) * Math.min(1, dt * 4.5);
      spotCurr.y += (spotTarget.y - spotCurr.y) * Math.min(1, dt * 4.5);
      rootStyle.setProperty('--spot-x', `${spotCurr.x.toFixed(1)}px`);
      rootStyle.setProperty('--spot-y', `${spotCurr.y.toFixed(1)}px`);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        m.y -= m.vy * dt;
        const swayX = Math.sin(t * m.freq + m.phase) * m.vxAmp * dt;
        m.x += swayX;

        if (m.y < -18) {
          motes[i] = createMote(false);
          continue;
        }
        if (m.x < -12) m.x = width + 10;
        if (m.x > width + 12) m.x = -10;

        // Parallax sutil vertical com a rolagem
        const drawY = ((m.y - scrollOffset * m.parallax) % (height + 36) + (height + 36)) % (height + 36) - 18;
        let drawX = m.x;

        // Afastamento sutil quando o cursor/dedo passa perto
        if (pointerActive && now - lastPointerTs < 2400) {
          const dx = drawX - pointer.x;
          const dy = drawY - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 11000) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / 105) * 14;
            drawX += (dx / dist) * push;
          }
        }

        const pulse = 0.62 + 0.38 * Math.sin(t * m.twinkle + m.phase);
        const alpha = m.alpha * pulse;

        ctx.beginPath();
        ctx.arc(drawX, drawY, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(236, 204, 168, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Centelhas delicadas no toque / clique
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.life -= s.decay * dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 221, 190, ${(s.life * 0.65).toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 160);
    }, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    resize();
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(tick);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTracking();
    initFilters();
    initScrollEffects();
    initReveal();
    initFloatingWa();
    initLightbox();
    initAmbientBackground();
  });
})();
