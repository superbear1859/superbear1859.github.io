/* ============================================================================
 * superbear1859 — Arcade & Comics Landing Page Logic
 * Loads games.json + live /weird-guy-comics/volumes.json with offline fallback.
 * ============================================================================ */
(function () {
  'use strict';

  const COMICS_BASE_URL = 'https://superbear1859.github.io/weird-guy-comics/';
  const LATEST_ISSUES_COUNT = 4;

  // Embedded fallback so the page still renders cleanly if opened offline or via file://
  const FALLBACK_GAMES = [
    {
      id: 'chompers',
      title: 'My Chompers Are Ready!',
      description: 'Chomp chocolates through neon mazes as The Weird Guy, grab Big Chocolates for Water Power, splash chasing Lava Buckets, and defeat King Lava Bucket!',
      url: 'https://superbear1859.github.io/chompers/',
      genre: 'Arcade',
      category: 'arcade',
      tags: ['Arcade', 'Weird Guy', 'Touch & Keyboard'],
      thumb: 'assets/thumbs/chompers.jpg',
      thumbAlt: 'Gameplay screenshot of My Chompers Are Ready',
      cta: 'Play Chompers'
    },
    {
      id: 'eight-one-nine-two',
      title: '8192 — Slide & Merge',
      description: 'Push past 2048 all the way to the 8192 tile across unlockable 4×4 to 10×10 grids, backed by Undo, Smash, and Swap power-ups.',
      url: 'https://superbear1859.github.io/eight-one-nine-two/',
      genre: 'Puzzle',
      category: 'puzzle',
      tags: ['Puzzle', '4×4–10×10 Grids', 'Touch & Keyboard'],
      thumb: 'assets/thumbs/eight-one-nine-two.jpg',
      thumbAlt: 'Gameplay screenshot of 8192 Slide & Merge Puzzle',
      cta: 'Play 8192'
    },
    {
      id: 'flappy-creeper',
      title: 'Flappy Creeper: Dimensions',
      description: 'Flap your Creeper across 15 handcrafted levels spanning the Overworld, Nether, and The End without going BOOM!',
      url: 'https://superbear1859.github.io/flappy-creeper/',
      genre: 'Arcade',
      category: 'arcade',
      tags: ['Arcade', '3 Dimensions', 'Touch & Keyboard'],
      thumb: 'assets/thumbs/flappy-creeper.jpg',
      thumbAlt: 'Gameplay screenshot of Flappy Creeper Dimensions',
      cta: 'Play Flappy Creeper'
    },
    {
      id: 'hollow-knight-v0',
      title: 'Hollow Knight: Hallownest Chronicles',
      description: 'Explore a 12-biome interconnected Metroidvania world featuring nail combat, pogo jumps, dash abilities, and bench checkpoints.',
      url: 'https://superbear1859.github.io/hollow-knight-v0/',
      genre: 'Action',
      category: 'action',
      tags: ['Action', '12 Biomes', 'Keyboard'],
      thumb: 'assets/thumbs/hollow-knight-v0.jpg',
      thumbAlt: 'Gameplay screenshot of Hollow Knight Hallownest Chronicles',
      cta: 'Play Hollow Knight'
    },
    {
      id: 'orbit-run',
      title: 'Orbit Run: Shadow Void',
      description: 'Sprint around a circular planet, leap over spinning spike hazards, unlock special-ability runners, and outrun the Shadow Void.',
      url: 'https://superbear1859.github.io/orbit-run/',
      genre: 'Action',
      category: 'action',
      tags: ['Action', 'Circular Platformer', 'Touch & Keyboard'],
      thumb: 'assets/thumbs/orbit-run.jpg',
      thumbAlt: 'Gameplay screenshot of Orbit Run Shadow Void',
      cta: 'Play Orbit Run'
    },
    {
      id: 'rivian-transformer',
      title: 'Rivian Transformer',
      description: 'Drive a Rivian R1S through 40 handcrafted 2.5D levels, blast drones and mech tanks, and unlock 40 vehicle transformations from Aero Glider to Heavy Tank.',
      url: 'https://superbear1859.github.io/rivian-transformer/',
      genre: 'Action',
      category: 'action',
      tags: ['2.5D Platformer', '40 Levels & Forms', 'Touch & Keyboard'],
      thumb: 'assets/thumbs/rivian-transformer.jpg',
      thumbAlt: '3D gameplay screenshot of Rivian Transformer 2.5D Platformer',
      cta: 'Play Rivian Transformer'
    },
    {
      id: 'robots-vs-aliens',
      title: 'Robots vs Aliens',
      description: 'Collect energy cells and deploy specialized robot defenders across lanes to stop incoming waves of alien invaders.',
      url: 'https://superbear1859.github.io/robots-vs-aliens/',
      genre: 'Tower Defense',
      category: 'action',
      tags: ['Tower Defense', 'Robot Loadouts', 'Touch & Mouse'],
      thumb: 'assets/thumbs/robots-vs-aliens.jpg',
      thumbAlt: 'Gameplay screenshot of Robots vs Aliens',
      cta: 'Play Robots vs Aliens',
      featured: true,
      featuredOrder: 2
    },
    {
      id: 'typing-minigames',
      title: 'NEON GRID // Typing Arcade',
      description: 'Four retro-futuristic typing games in one — switch highway lanes, blast space words, drift neon tracks, and defend an orbital core.',
      url: 'https://superbear1859.github.io/typing-minigames/',
      genre: 'Arcade',
      category: 'arcade',
      tags: ['Arcade', '4 Minigames', 'Keyboard'],
      thumb: 'assets/thumbs/typing-minigames.jpg',
      thumbAlt: 'Screenshot of NEON GRID Cyberpunk Typing Arcade',
      cta: 'Play NEON GRID'
    },
    {
      id: 'weird-guy-boxing',
      title: 'Weird Guy Boxing',
      description: 'Battle 16 hydraulic boxing bots across 3 arena circuits—master 8 attacks, swap heads, and pop rival heads in 1P Arcade, 2P Local, or Online Multiplayer!',
      url: 'https://superbear1859.github.io/weird-guy-boxing/',
      genre: 'Boxing',
      category: 'arcade',
      tags: ['Online Multiplayer', '16 Hydraulic Bots', 'Touch & Keyboard'],
      thumb: 'assets/thumbs/weird-guy-boxing.jpg',
      thumbAlt: 'Gameplay screenshot of Weird Guy Boxing',
      cta: 'Play Weird Guy Boxing',
      featured: true,
      featuredOrder: 1
    }
  ];

  const FALLBACK_COMICS = {
    series: {
      title: 'The Weird Guy',
      author: 'superbear1859',
      tagline: 'Hand-drawn animated comics with cartoon sound effects.'
    },
    volumes: [
      { id: '01', number: 1, title: 'The Weird Guy', edition: 'Original Notebook Edition', duration: '0:56', path: 'volumes/01/', badgeColor: '#FACC15' },
      { id: '02', number: 2, title: 'We Are in a Book!', edition: 'Big, Blank Edition', duration: '0:59', path: 'volumes/02/', badgeColor: '#38BDF8' },
      { id: '03', number: 3, title: "It's a Bird, No, It's a Plane, No, It's the Weird Guy!", edition: 'Notebook Edition', duration: '0:54', path: 'volumes/03/', badgeColor: '#FB923C' },
      { id: '04', number: 4, title: "Don't Try New Things", edition: 'Big, Blank Edition!', duration: '0:56', path: 'volumes/04/', badgeColor: '#4ADE80' },
      { id: '05', number: 5, title: 'Poop is Yummy!!!', edition: 'Blank Edition!', duration: '0:58', path: 'volumes/05/', badgeColor: '#F472B6' },
      { id: '06', number: 6, title: "I Don't Know What to Name the Title So Let's Just Not Name It or We Could Name It Something Very Weird...", edition: 'Blank Edition', duration: '0:59', path: 'volumes/06/', badgeColor: '#A78BFA' },
      { id: '07', number: 7, title: 'Folding Chairs Are Weird Too!', edition: 'Blank Edition!!!', duration: '0:58', path: 'volumes/07/', badgeColor: '#2DD4BF' },
      { id: '08', number: 8, title: 'I Once Saw a Poop and Found a Guy Who Said: I Once Saw a Poop and Found a Guy Who Said: I Once Found a Poop and a Guy...', edition: 'Blank Edition!!!', duration: '0:58', path: 'volumes/08/', badgeColor: '#FDE047' },
      { id: '09', number: 9, title: 'Poop!!!', edition: 'Blank Edition!!!', duration: '0:58', path: 'volumes/09/', badgeColor: '#FB7185' },
      { id: '10', number: 10, title: "Let's Time Travel!!!", edition: 'Blank Edition!!!', duration: '0:59', path: 'volumes/10/', badgeColor: '#22D3EE' },
      { id: '11', number: 11, title: 'Is He Dead in the Future??', edition: 'Blank Edition!!!', duration: '1:01', path: 'volumes/11/', badgeColor: '#818CF8' },
      { id: '12', number: 12, title: "Let's Blast to the Past!!!", edition: 'Blank Edition!!!', duration: '1:00', path: 'volumes/12/', badgeColor: '#A3E635' },
      { id: '13', number: 13, title: 'Will He Poop???!!!', edition: 'Blank Edition!!!', duration: '1:01', path: 'volumes/13/', badgeColor: '#F59E0B' }
    ]
  };

  let allGames = [];
  let activeCategory = 'all';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderGameCard(game, options) {
    const isSpotlight = Boolean(options && options.spotlight);
    const tagsHtml = (game.tags || [])
      .map(tag => `<span class="tag-pill">${esc(tag)}</span>`)
      .join('');
    const featuredBadgeHtml = game.featured
      ? `<span class="card-featured-badge${isSpotlight ? '' : ' card-featured-badge--subtle'}"><span aria-hidden="true">&#9733;</span> Featured</span>`
      : '';
    const fetchPriorityAttr = isSpotlight ? ' fetchpriority="high"' : '';

    return `
      <article class="game-card${isSpotlight ? ' game-card--featured' : ''}" data-category="${esc(game.category)}">
        <a class="card-media" href="${esc(game.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(game.title)} — ${esc(game.cta || 'Play Now')}">
          <img
            src="${esc(game.thumb)}"
            alt="${esc(game.thumbAlt || game.title)}"
            decoding="async"${fetchPriorityAttr}
            width="1280"
            height="720"
          />
          ${featuredBadgeHtml}
          <span class="card-genre-badge">${esc(game.genre)}</span>
        </a>
        <div class="card-body">
          <h3 class="card-title">${esc(game.title)}</h3>
          <p class="card-desc">${esc(game.description)}</p>
          <div class="card-tags">${tagsHtml}</div>
          <a class="play-btn" href="${esc(game.url)}" target="_blank" rel="noopener noreferrer">
            <span>${esc(game.cta || 'Play Now')}</span>
            <span class="play-btn-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </a>
        </div>
      </article>
    `;
  }

  function renderFeaturedGames() {
    const section = document.getElementById('featured');
    const grid = document.getElementById('featuredGrid');
    if (!section || !grid) return;

    const featured = allGames
      .filter(g => Boolean(g.featured))
      .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999));

    if (!featured.length) {
      section.hidden = true;
      grid.innerHTML = '';
      return;
    }

    section.hidden = false;
    grid.innerHTML = featured.map(game => renderGameCard(game, { spotlight: true })).join('');
  }

  function renderGames(category) {
    const grid = document.getElementById('gamesGrid');
    if (!grid) return;

    const list = category === 'all'
      ? allGames
      : allGames.filter(g => g.category === category);

    grid.innerHTML = list.map(game => renderGameCard(game, { spotlight: false })).join('');
  }

  function setupFilters() {
    const bar = document.getElementById('genreFilterBar');
    if (!bar) return;

    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-chip');
      if (!btn) return;
      const cat = btn.getAttribute('data-filter') || 'all';
      if (cat === activeCategory) return;

      activeCategory = cat;
      bar.querySelectorAll('.filter-chip').forEach(chip => {
        const isCurrent = chip === btn;
        chip.classList.toggle('is-active', isCurrent);
        chip.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });
      renderGames(activeCategory);
    });
  }

  function renderComics(data) {
    const series = (data && data.series) || FALLBACK_COMICS.series;
    const volumes = (data && Array.isArray(data.volumes) && data.volumes.length > 0)
      ? data.volumes
      : FALLBACK_COMICS.volumes;

    const total = volumes.length;

    const countHeader = document.getElementById('comicsCount');
    if (countHeader) countHeader.textContent = String(total);

    const countBadge = document.getElementById('comicsVolumeCount');
    if (countBadge) {
      countBadge.textContent = `${total} Animated ${total === 1 ? 'Volume' : 'Volumes'}`;
    }

    const seriesTagline = document.getElementById('comicsTagline');
    if (seriesTagline && series.tagline) {
      seriesTagline.textContent =
        `${series.tagline} Watch every panel animate with synthesized Web Audio SFX, or print your own fold-and-staple booklets and thumb-flipbooks.`;
    }

    // Update "Start at Vol. #1" / "Watch Latest" button
    const latestVol = volumes[volumes.length - 1];
    const latestBtn = document.getElementById('comicsLatestBtn');
    if (latestBtn && latestVol) {
      latestBtn.href = `${COMICS_BASE_URL}${latestVol.path}`;
      latestBtn.textContent = `Watch Latest: Vol. #${latestVol.number}`;
    }

    // Render newest 4 issues in reverse chronological order (newest first)
    const latestGrid = document.getElementById('latestIssuesGrid');
    if (latestGrid) {
      const recent = volumes.slice(-LATEST_ISSUES_COUNT).reverse();
      latestGrid.innerHTML = recent.map(vol => {
        const href = `${COMICS_BASE_URL}${vol.path}`;
        const badgeBg = vol.badgeColor || '#FACC15';
        return `
          <a class="issue-card" href="${esc(href)}" target="_blank" rel="noopener noreferrer" title="Watch Volume #${esc(vol.number)}: ${esc(vol.title)}">
            <div class="issue-head">
              <span class="issue-num" style="background: ${esc(badgeBg)};">Vol. #${esc(vol.number)}</span>
              <span class="issue-duration">${esc(vol.duration || '')}</span>
            </div>
            <h4 class="issue-title">${esc(vol.title)}</h4>
            <p class="issue-edition">${esc(vol.edition || 'Animated Comic')}</p>
          </a>
        `;
      }).join('');
    }
  }

  function loadGames() {
    fetch('games.json', { cache: 'no-cache' })
      .then(res => {
        if (!res.ok) throw new Error('Failed to load games.json');
        return res.json();
      })
      .then(data => {
        allGames = Array.isArray(data.games) && data.games.length ? data.games : FALLBACK_GAMES;
        const countEl = document.getElementById('gamesCount');
        if (countEl) countEl.textContent = String(allGames.length);
        renderFeaturedGames();
        renderGames(activeCategory);
      })
      .catch(() => {
        allGames = FALLBACK_GAMES;
        const countEl = document.getElementById('gamesCount');
        if (countEl) countEl.textContent = String(allGames.length);
        renderFeaturedGames();
        renderGames(activeCategory);
      });
  }

  function loadComics() {
    const isProdHost = window.location.hostname === 'superbear1859.github.io';
    const baseUrl = isProdHost
      ? '/weird-guy-comics/volumes.json'
      : `${COMICS_BASE_URL}volumes.json`;
    const volumesUrl = `${baseUrl}?t=${Date.now()}`;

    fetch(volumesUrl, { cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error('volumes.json unavailable');
        return res.json();
      })
      .then(renderComics)
      .catch(() => renderComics(FALLBACK_COMICS));
  }

  setupFilters();
  loadGames();
  loadComics();
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) loadComics();
  });
})();
