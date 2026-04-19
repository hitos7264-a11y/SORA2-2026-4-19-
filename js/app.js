/* ==========================================================================
   Sora 2 終焉 - Main App Script
   ========================================================================== */

(function() {
  'use strict';

  const D = window.SORA_DATA;
  if (!D) return;

  /* ========== Utilities ========== */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  /* ========== KPI Grid ========== */
  function renderKPIs() {
    const root = $('#kpiGrid');
    if (!root) return;
    const palette = ['', 'cyan', 'amber'];
    D.kpis.forEach((k, i) => {
      const cls = palette[i % palette.length];
      const card = el('div', `kpi-card ${cls} reveal`);
      card.innerHTML = `
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-value">${k.value}<span class="kpi-unit">${k.unit}</span></div>
        <div class="kpi-sub">${k.sub}</div>
      `;
      root.appendChild(card);
    });
  }

  /* ========== Timeline ========== */
  function renderTimeline() {
    const root = $('#timelineRoot');
    if (!root) return;
    D.timeline.forEach(t => {
      const item = el('div', `timeline-item ${t.milestone ? 'milestone' : ''} reveal`);
      item.innerHTML = `
        <div class="timeline-date">${t.date}</div>
        <div class="timeline-title">${t.title}</div>
        <div class="timeline-body">${t.body}</div>
      `;
      root.appendChild(item);
    });
  }

  /* ========== Chapter Cards ========== */
  function renderChapterGrid(rootId, data, prefix) {
    const root = document.getElementById(rootId);
    if (!root) return;
    data.forEach(c => {
      const card = el('a', 'chapter-card reveal');
      card.href = `pages/${prefix}/${c.slug}.html`;
      card.innerHTML = `
        <div class="chapter-card-num">CHAPTER ${c.num}</div>
        <div class="chapter-card-title">${c.title}</div>
        <div class="chapter-card-excerpt">${c.excerpt}</div>
      `;
      root.appendChild(card);
    });
  }

  /* ========== Drawer ========== */
  function setupDrawer() {
    const backdrop = $('#drawerBackdrop');
    const drawer = $('#drawer');
    const menuBtn = $('#menuBtn');
    const closeBtn = $('#drawerClose');
    const body = $('#drawerBody');
    if (!drawer || !body) return;

    // Populate drawer
    const section = (title, items) => {
      const sec = el('div', 'drawer-section');
      sec.appendChild(el('div', 'drawer-section-title', title));
      items.forEach(it => {
        const link = el('a', 'drawer-link');
        link.href = it.href;
        link.innerHTML = `
          <span class="drawer-link-num">${it.num || '•'}</span>
          <span>${it.label}</span>
        `;
        sec.appendChild(link);
      });
      return sec;
    };

    body.appendChild(section('一般', [
      { num: '▸', href: 'index.html', label: 'ホーム' },
      { num: '▸', href: 'index.html#timeline', label: '半年のタイムライン' },
      { num: '▸', href: 'pages/prologue.html', label: 'プロローグ' },
      { num: '▸', href: 'pages/epilogue.html', label: 'エピローグ' },
    ]));

    body.appendChild(section('本編 13章',
      D.mainChapters.map(c => ({
        num: c.num,
        href: `pages/main/${c.slug}.html`,
        label: c.title,
      }))
    ));

    body.appendChild(section('追補 13章',
      D.appendixChapters.map(c => ({
        num: c.num,
        href: `pages/appendix/${c.slug}.html`,
        label: c.title,
      }))
    ));

    body.appendChild(section('参照・ツール', [
      { num: '▸', href: 'pages/terms.html', label: '必須専門用語30選' },
      { num: '▸', href: 'pages/errata.html', label: '訂正ノート34項目' },
      { num: '▸', href: 'pages/sources.html', label: '参考資料・一次ソース' },
    ]));

    const open = () => {
      drawer.classList.add('open');
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
    };

    menuBtn && menuBtn.addEventListener('click', open);
    closeBtn && closeBtn.addEventListener('click', close);
    backdrop && backdrop.addEventListener('click', close);

    // Close on link click (for same-page anchors)
    $$('.drawer-link', body).forEach(a => {
      a.addEventListener('click', () => setTimeout(close, 100));
    });
  }

  /* ========== Scroll Reveal ========== */
  function setupReveal() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(e => e.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    $$('.reveal').forEach(e => io.observe(e));
  }

  /* ========== Init ========== */
  function init() {
    renderKPIs();
    renderTimeline();
    renderChapterGrid('mainChapters', D.mainChapters, 'main');
    renderChapterGrid('appendixChapters', D.appendixChapters, 'appendix');
    setupDrawer();
    // Run reveal after DOM population
    requestAnimationFrame(() => setupReveal());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
