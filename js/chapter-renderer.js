/* ==========================================================================
   Chapter page renderer
   window.CHAPTER と window.BASE_PATH を利用
   BASE_PATH: ルートへの相対パス接頭辞 (例: '../' or '../../')
   ========================================================================== */

(function() {
  'use strict';

  const BASE = window.BASE_PATH || '../';

  function renderChapterNav() {
    const root = document.getElementById('chapterNav');
    if (!root || !window.CHAPTER) return;
    const c = window.CHAPTER;
    if (!c.prev && !c.next) { root.style.display = 'none'; return; }

    const prevHtml = c.prev ? `
      <a href="${c.prev.href}" class="chapter-nav-link">
        <span class="chapter-nav-direction">← PREV</span>
        <span class="chapter-nav-title">${c.prev.title}</span>
      </a>` : `<div class="chapter-nav-link disabled"><span class="chapter-nav-direction">← PREV</span><span class="chapter-nav-title">—</span></div>`;

    const nextHtml = c.next ? `
      <a href="${c.next.href}" class="chapter-nav-link">
        <span class="chapter-nav-direction">NEXT →</span>
        <span class="chapter-nav-title">${c.next.title}</span>
      </a>` : `<div class="chapter-nav-link disabled"><span class="chapter-nav-direction">NEXT →</span><span class="chapter-nav-title">—</span></div>`;

    root.innerHTML = prevHtml + nextHtml;
  }

  function setupDrawer() {
    const backdrop = document.getElementById('drawerBackdrop');
    const drawer = document.getElementById('drawer');
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('drawerClose');
    if (!drawer || !menuBtn) return;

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

    menuBtn.addEventListener('click', open);
    closeBtn && closeBtn.addEventListener('click', close);
    backdrop && backdrop.addEventListener('click', close);
  }

  function setupReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(e => e.classList.add('visible'));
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
    document.querySelectorAll('.reveal').forEach(e => io.observe(e));
  }

  function populateDrawer() {
    const body = document.getElementById('drawerBody');
    if (!body || !window.SORA_DATA) return;
    const D = window.SORA_DATA;

    const el = (tag, cls, html) => {
      const e = document.createElement(tag);
      if (cls) e.className = cls;
      if (html != null) e.innerHTML = html;
      return e;
    };

    const section = (title, items) => {
      const sec = el('div', 'drawer-section');
      sec.appendChild(el('div', 'drawer-section-title', title));
      items.forEach(it => {
        const link = el('a', 'drawer-link');
        link.href = it.href;
        link.innerHTML = `<span class="drawer-link-num">${it.num || '•'}</span><span>${it.label}</span>`;
        sec.appendChild(link);
      });
      return sec;
    };

    body.appendChild(section('一般', [
      { num: '▸', href: `${BASE}index.html`, label: 'ホーム' },
      { num: '▸', href: `${BASE}index.html#timeline`, label: 'タイムライン' },
      { num: '▸', href: `${BASE}pages/prologue.html`, label: 'プロローグ' },
      { num: '▸', href: `${BASE}pages/epilogue.html`, label: 'エピローグ' },
    ]));

    body.appendChild(section('本編 13章',
      D.mainChapters.map(c => ({
        num: c.num,
        href: `${BASE}pages/main/${c.slug}.html`,
        label: c.title,
      }))));

    body.appendChild(section('追補 13章',
      D.appendixChapters.map(c => ({
        num: c.num,
        href: `${BASE}pages/appendix/${c.slug}.html`,
        label: c.title,
      }))));

    body.appendChild(section('参照・ツール', [
      { num: '▸', href: `${BASE}pages/terms.html`, label: '用語30選' },
      { num: '▸', href: `${BASE}pages/errata.html`, label: '訂正ノート' },
      { num: '▸', href: `${BASE}pages/sources.html`, label: '参考資料' },
    ]));
  }

  function init() {
    populateDrawer();
    setupDrawer();
    renderChapterNav();
    requestAnimationFrame(setupReveal);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
