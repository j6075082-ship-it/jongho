(function () {
  const DATA = window.GAMES_DATA;
  if (!DATA) return;

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderHeaderFooter() {
    const navItems = [
      { href: '#top', label: '홈' },
      { href: '#games', label: '게임 목록' },
      { href: '#guide', label: '이용 안내' },
      { href: 'mailto:' + DATA.brand.email, label: '문의' }
    ];

    const header = document.getElementById('site-header');
    if (header) {
      header.className = 'site-header';
      header.innerHTML =
        '<div class="container header-inner">' +
        '  <a class="brand" href="#top">' +
        '    <span class="brand-mark">게</span>' +
        '    <span>' + esc(DATA.brand.name) + '</span>' +
        '  </a>' +
        '  <button class="menu-toggle" id="menu-toggle" aria-label="메뉴 열기" aria-expanded="false">☰</button>' +
        '  <nav class="gnb" id="gnb">' +
        navItems.map(function (n) {
          return '<a href="' + n.href + '">' + n.label + '</a>';
        }).join('') +
        '  </nav>' +
        '</div>';

      const toggle = document.getElementById('menu-toggle');
      const gnb = document.getElementById('gnb');
      if (toggle && gnb) {
        toggle.addEventListener('click', function () {
          const open = gnb.classList.toggle('open');
          toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
          toggle.textContent = open ? '✕' : '☰';
        });
        gnb.querySelectorAll('a').forEach(function (a) {
          a.addEventListener('click', function () {
            gnb.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.textContent = '☰';
          });
        });
      }
    }

    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.className = 'site-footer';
      footer.innerHTML =
        '<div class="container">' +
        '  <div class="footer-grid">' +
        '    <div>' +
        '      <div class="footer-brand">' + esc(DATA.brand.name) + '</div>' +
        '      <div style="font-size:0.9rem;color:#B8C5BE;">' + esc(DATA.brand.tagline) + ' · 대표 ' + esc(DATA.brand.owner) + '</div>' +
        '    </div>' +
        '    <div class="footer-links">' +
        navItems.map(function (n) { return '<a href="' + n.href + '">' + n.label + '</a>'; }).join('') +
        '    </div>' +
        '  </div>' +
        '  <div class="footer-bottom">' +
        '    <span>© ' + new Date().getFullYear() + ' ' + esc(DATA.brand.name) + '. All rights reserved.</span>' +
        '    <span>공식 문의: ' + esc(DATA.brand.email) + ' · 업데이트: ' + esc(DATA.brand.updatedAt) + '</span>' +
        '  </div>' +
        '</div>';
    }
  }

  function gameCardHTML(game) {
    return '<article class="game-card">' +
      '<div class="game-banner" data-game-slug="' + esc(game.slug) + '">' +
      '  <img src="' + esc(game.graphic) + '" alt="' + esc(game.title) + ' 배너" loading="lazy">' +
      '</div>' +
      '<div class="game-body">' +
      '  <div class="game-head">' +
      '    <img class="game-icon" src="' + esc(game.icon) + '" alt="' + esc(game.title) + ' 아이콘" loading="lazy">' +
      '    <div>' +
      '      <h3 class="game-title">' + esc(game.title) + '</h3>' +
      '      <div class="game-sub">' + esc(game.category) + ' · ' + esc(game.ageRating) + '</div>' +
      '    </div>' +
      '  </div>' +
      '  <p class="game-desc">' + esc(game.oneLiner) + '</p>' +
      '  <div class="card-actions">' +
      '    <button type="button" class="btn btn-outline btn-sm" data-game-slug="' + esc(game.slug) + '">상세·화면</button>' +
      '    <a class="btn btn-primary btn-sm" style="flex:1;" href="' + esc(game.playUrl) + '" target="_blank" rel="noopener noreferrer">바로 플레이 ▶</a>' +
      '  </div>' +
      '</div>' +
      '</article>';
  }

  function ensureModal() {
    let bd = document.getElementById('modal-backdrop');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'modal-backdrop';
      bd.className = 'modal-backdrop';
      bd.innerHTML =
        '<div class="modal" role="dialog" aria-modal="true">' +
        '  <div class="modal-head">' +
        '    <h3 id="modal-title">상세 정보</h3>' +
        '    <button type="button" class="modal-close" id="modal-close" aria-label="닫기">✕</button>' +
        '  </div>' +
        '  <div class="modal-body" id="modal-body"></div>' +
        '</div>';
      document.body.appendChild(bd);
      bd.addEventListener('click', function (e) { if (e.target === bd) bd.classList.remove('open'); });
      document.getElementById('modal-close').addEventListener('click', function () { bd.classList.remove('open'); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') bd.classList.remove('open'); });
    }
    return bd;
  }

  function openGameModal(slug) {
    const g = DATA.games.find(function (x) { return x.slug === slug; });
    if (!g) return;
    const bd = ensureModal();
    document.getElementById('modal-title').textContent = g.title;
    const shots = (g.screenshots || []).map(function (s) {
      return '<img src="' + esc(s) + '" alt="' + esc(g.title) + ' 스크린샷">';
    }).join('');
    document.getElementById('modal-body').innerHTML =
      '<div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">' +
      '  <img class="game-icon" style="width:64px;height:64px;" src="' + esc(g.icon) + '" alt="">' +
      '  <div>' +
      '    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">' +
      '      <span class="badge badge-green">' + esc(g.category) + '</span>' +
      '      <span class="badge badge-gold">' + esc(g.ageRating) + '</span>' +
      '      <span class="fmt">원스토어 PID ' + esc(g.pid) + '</span>' +
      '    </div>' +
      '    <div style="font-size:0.9rem;color:var(--ink-2);">판매자: ' + esc(g.seller) + ' · 업데이트: ' + esc(g.updatedAt) + '</div>' +
      '  </div>' +
      '</div>' +
      '<p class="modal-pre">' + esc(g.description) + '</p>' +
      '<div style="margin-top:18px;"><a class="btn btn-primary" href="' + esc(g.playUrl) + '" target="_blank" rel="noopener noreferrer">지금 바로 플레이 ▶</a></div>' +
      (shots ? '<div class="shot-grid">' + shots + '</div>' : '');
    bd.classList.add('open');
  }

  function bindCardClicks() {
    document.addEventListener('click', function (e) {
      const gameTrigger = e.target.closest('[data-game-slug]');
      if (gameTrigger) {
        openGameModal(gameTrigger.getAttribute('data-game-slug'));
      }
    });
  }

  function initHero() {
    const gmCount = document.getElementById('stat-games');
    if (gmCount) gmCount.textContent = DATA.games.length + '종';
    const mini = document.getElementById('hero-mini-games');
    if (mini) {
      const picks = DATA.games.filter(function (g) { return g.featured; }).slice(0, 3);
      mini.innerHTML = picks.map(function (g) {
        return '<a class="hero-mini-item" href="' + esc(g.playUrl) + '" target="_blank" rel="noopener noreferrer">' +
          '<img src="' + esc(g.icon) + '" alt="">' +
          '<div><strong>' + esc(g.title) + '</strong><span>' + esc(g.category) + ' · 바로 플레이 ↗</span></div>' +
          '</a>';
      }).join('');
    }
  }

  function initGamesPage() {
    const grid = document.getElementById('games-grid');
    if (!grid) return;
    const chips = Array.from(document.querySelectorAll('[data-game-filter]'));
    const countEl = document.getElementById('game-count');
    let filter = 'all';

    function render() {
      const list = DATA.games.filter(function (g) {
        return filter === 'all' || g.category === filter;
      });
      if (countEl) countEl.textContent = '총 ' + list.length + '종';
      grid.innerHTML = list.map(gameCardHTML).join('');
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        chips.forEach(function (x) { x.classList.remove('active'); });
        c.classList.add('active');
        filter = c.getAttribute('data-game-filter');
        render();
      });
    });
    render();
  }

  renderHeaderFooter();
  bindCardClicks();
  initHero();
  initGamesPage();
})();
