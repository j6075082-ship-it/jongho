(function () {
  const DATA = window.THESSEN_DATA;
  if (!DATA) return;

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderHeaderFooter() {
    const page = document.body.getAttribute('data-page') || 'home';
    const navItems = [
      { id: 'home', href: 'index.html', label: '홈' },
      { id: 'ebooks', href: 'ebooks.html', label: '전자책' },
      { id: 'games', href: 'games.html', label: '게임' },
      { id: 'about', href: 'about.html', label: '소개' },
      { id: 'news', href: 'news.html', label: '소식·업데이트' },
      { id: 'contact', href: 'contact.html', label: '문의' }
    ];

    const header = document.getElementById('site-header');
    if (header) {
      header.className = 'site-header';
      header.innerHTML =
        '<div class="container header-inner">' +
        '  <a class="brand" href="index.html">' +
        '    <span class="brand-mark">쎈</span>' +
        '    <span>' + esc(DATA.brand.name) + '</span>' +
        '  </a>' +
        '  <button class="menu-toggle" id="menu-toggle" aria-label="메뉴 열기" aria-expanded="false">☰</button>' +
        '  <nav class="gnb" id="gnb">' +
        navItems.map(function (n) {
          return '<a href="' + n.href + '"' + (n.id === page ? ' class="active"' : '') + '>' + n.label + '</a>';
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

  function coverHTML(book) {
    if (book.cover) {
      return '<img src="' + esc(book.cover) + '" alt="' + esc(book.title) + ' 표지" loading="lazy">';
    }
    return '<div class="book-cover-typo" style="background:linear-gradient(155deg,' + esc(book.coverBg) + ' 0%,#141A18 130%);">' +
      '<div class="typo-cat" style="color:' + esc(book.coverAccent) + ';">' + esc(book.category) + '</div>' +
      '<div class="typo-title">' + esc(book.title) + '</div>' +
      '<div class="typo-brand"><span>더쎈기획</span><span>' + esc(book.platform) + '</span></div>' +
      '</div>';
  }

  function bookCardHTML(book) {
    const badgeCls = book.platform === '크몽' ? 'badge-kmong' : 'badge-groble';
    return '<article class="book-card" data-book-id="' + esc(book.id) + '">' +
      '<div class="book-cover-wrap">' + coverHTML(book) + '</div>' +
      '<div class="book-body">' +
      '  <div class="meta-row">' +
      '    <span class="badge ' + badgeCls + '">' + esc(book.platform) + '</span>' +
      '    <span class="fmt">' + esc(book.format) + '</span>' +
      '  </div>' +
      '  <h3 class="book-title">' + esc(book.title) + '</h3>' +
      '  <p class="book-desc">' + esc(book.description) + '</p>' +
      '  <div class="card-actions">' +
      '    <a class="btn btn-primary btn-sm" style="flex:1;" href="' + esc(book.url) + '" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();">' + esc(book.platform) + '에서 보기</a>' +
      '  </div>' +
      '</div>' +
      '</article>';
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

  function openBookModal(bookId) {
    const book = DATA.ebooks.find(function (b) { return b.id === bookId; });
    if (!book) return;
    const bd = ensureModal();
    document.getElementById('modal-title').textContent = book.title;
    const badgeCls = book.platform === '크몽' ? 'badge-kmong' : 'badge-groble';
    document.getElementById('modal-body').innerHTML =
      '<div class="modal-grid">' +
      '  <div class="book-cover-wrap" style="border-radius:14px;border:1px solid var(--border);">' + coverHTML(book) + '</div>' +
      '  <div>' +
      '    <div class="meta-row" style="justify-content:flex-start;">' +
      '      <span class="badge ' + badgeCls + '">' + esc(book.platform) + '</span>' +
      '      <span class="badge badge-green">' + esc(book.category) + '</span>' +
      '      <span class="fmt">' + esc(book.format) + '</span>' +
      '    </div>' +
      '    <p style="font-size:0.96rem;color:var(--ink-2);line-height:1.7;margin:14px 0 22px;">' + esc(book.description) + '</p>' +
      '    <a class="btn btn-primary" href="' + esc(book.url) + '" target="_blank" rel="noopener noreferrer">' + esc(book.platform) + ' 구매 페이지 열기 ↗</a>' +
      '  </div>' +
      '</div>';
    bd.classList.add('open');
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
        return;
      }
      const bookCard = e.target.closest('[data-book-id]');
      if (bookCard) {
        openBookModal(bookCard.getAttribute('data-book-id'));
      }
    });
  }

  function initHome() {
    const ebCount = document.getElementById('stat-ebooks');
    const gmCount = document.getElementById('stat-games');
    const chCount = document.getElementById('stat-channels');
    if (ebCount) ebCount.textContent = DATA.ebooks.length + '권';
    if (gmCount) gmCount.textContent = DATA.games.length + '종';
    if (chCount) chCount.textContent = DATA.brand.channels.length + '개';

    const ebGrid = document.getElementById('home-ebooks');
    if (ebGrid) {
      const feat = DATA.ebooks.filter(function (b) { return b.featured; }).slice(0, 4);
      ebGrid.innerHTML = feat.map(bookCardHTML).join('');
    }
    const gmGrid = document.getElementById('home-games');
    if (gmGrid) {
      const featG = DATA.games.filter(function (g) { return g.featured; }).slice(0, 3);
      gmGrid.innerHTML = featG.map(gameCardHTML).join('');
    }
    const mini = document.getElementById('hero-mini-games');
    if (mini) {
      mini.innerHTML = DATA.games.slice(0, 3).map(function (g) {
        return '<a class="hero-mini-item" href="' + esc(g.playUrl) + '" target="_blank" rel="noopener noreferrer">' +
          '<img src="' + esc(g.icon) + '" alt="">' +
          '<div><strong>' + esc(g.title) + '</strong><span>' + esc(g.category) + ' · 바로 플레이 ↗</span></div>' +
          '</a>';
      }).join('');
    }
    const newsBox = document.getElementById('home-news');
    if (newsBox) {
      newsBox.innerHTML = DATA.news.slice(0, 3).map(newsItemHTML).join('');
    }
    const chBox = document.getElementById('home-channels');
    if (chBox) {
      chBox.innerHTML = DATA.brand.channels.map(channelCardHTML).join('');
    }
  }

  function initEbooksPage() {
    const grid = document.getElementById('ebooks-grid');
    if (!grid) return;
    const chips = Array.from(document.querySelectorAll('[data-ebook-filter]'));
    const search = document.getElementById('ebook-search');
    const countEl = document.getElementById('ebook-count');
    let filter = 'all';

    function render() {
      const q = (search && search.value || '').trim().toLowerCase();
      const list = DATA.ebooks.filter(function (b) {
        const matchF = filter === 'all' || b.category === filter || b.platform === filter;
        const matchQ = !q || b.title.toLowerCase().includes(q) || b.description.toLowerCase().includes(q);
        return matchF && matchQ;
      });
      if (countEl) countEl.textContent = '총 ' + list.length + '권';
      grid.innerHTML = list.length ? list.map(bookCardHTML).join('') : '<div class="empty-state" style="grid-column:1/-1;">검색 조건에 맞는 전자책이 없습니다.</div>';
    }

    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        chips.forEach(function (x) { x.classList.remove('active'); });
        c.classList.add('active');
        filter = c.getAttribute('data-ebook-filter');
        render();
      });
    });
    if (search) search.addEventListener('input', render);
    render();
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

  function channelCardHTML(c) {
    return '<div class="channel-card">' +
      '<div>' +
      '  <div class="channel-handle">' + esc(c.handle) + '</div>' +
      '  <h3>' + esc(c.name) + '</h3>' +
      '  <p>' + esc(c.desc) + '</p>' +
      '</div>' +
      '<div><a class="btn btn-outline btn-sm" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">유튜브 채널 열기 ↗</a></div>' +
      '</div>';
  }

  function newsItemHTML(n) {
    const cls = n.category === '게임' ? 'badge-green' : (n.category === '전자책' ? 'badge-kmong' : 'badge-gold');
    return '<article class="news-item">' +
      '<div class="news-date">' + esc(n.date) + '</div>' +
      '<div>' +
      '  <span class="badge ' + cls + '">' + esc(n.category) + '</span>' +
      '  <h3>' + esc(n.title) + '</h3>' +
      '  <p>' + esc(n.summary) + '</p>' +
      '</div>' +
      '</article>';
  }

  function initAboutNewsContact() {
    const aboutCh = document.getElementById('about-channels');
    if (aboutCh) aboutCh.innerHTML = DATA.brand.channels.map(channelCardHTML).join('');

    const newsFull = document.getElementById('news-list');
    if (newsFull) newsFull.innerHTML = DATA.news.map(newsItemHTML).join('');

    const copyBtn = document.getElementById('copy-email');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(DATA.brand.email).then(function () {
          copyBtn.textContent = '복사 완료!';
          setTimeout(function () { copyBtn.textContent = '이메일 복사'; }, 1800);
        });
      });
    }
  }

  renderHeaderFooter();
  bindCardClicks();
  initHome();
  initEbooksPage();
  initGamesPage();
  initAboutNewsContact();
})();
