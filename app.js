(() => {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const prefersReduced =
    params.get('reducedMotion') === '1' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const allAlbumPhotos = Array.isArray(window.ALBUM_PHOTOS) ? window.ALBUM_PHOTOS : [];
  const supplementalPhotos = Array.isArray(window.SUPPLEMENTAL_PHOTOS) ? window.SUPPLEMENTAL_PHOTOS : [];
  const ALL_SVG_OVERLAYS = [
    ...(Array.isArray(window.SVG_OVERLAYS) ? window.SVG_OVERLAYS : []),
    ...(Array.isArray(window.SVG_OVERLAYS_EXTRA_A) ? window.SVG_OVERLAYS_EXTRA_A : []),
    ...(Array.isArray(window.SVG_OVERLAYS_EXTRA_B) ? window.SVG_OVERLAYS_EXTRA_B : []),
    ...(Array.isArray(window.SVG_OVERLAYS_EXTRA_C) ? window.SVG_OVERLAYS_EXTRA_C : []),
    ...(Array.isArray(window.SVG_OVERLAYS_EXTRA_D) ? window.SVG_OVERLAYS_EXTRA_D : [])
  ];
  const SVG_TRIVIA_MAP = window.SVG_TRIVIA || {};
  const chaptersData = Array.isArray(window.TIMELINE_CHAPTERS) ? window.TIMELINE_CHAPTERS : [];

  // Cute idle animation classes mapped to ALL SVG stamps
  const SPIN_IDS = new Set(['svg-amoeba', 'svg-dilla-donut', 'svg-pavement-crooked', 'svg-wikipedia', 'svg-numero-group', 'svg-electrical-audio']);
  const SWAY_IDS = new Set(['svg-pacifica-kite', 'svg-pacifica-wave', 'svg-austin-bats', 'svg-charlie-brown-tree', 'svg-redwoods', 'svg-arboretum', 'svg-karl-fog', 'svg-j-church']);
  const FLOAT_IDS = new Set(['svg-klein', 'svg-euler-identity', 'svg-mobius-stoll', 'svg-contact', 'svg-griffith', 'svg-turrell', 'svg-stars', 'svg-ai-for-math', 'svg-knuth-tex', 'svg-momath', 'svg-fibonacci', 'svg-torus-knot', 'svg-konigsberg', 'svg-godel', 'svg-taxicab-1729']);
  const PULSE_IDS = new Set(['svg-mpc-hiphop', 'svg-madvillain-mask', 'svg-pupper', 'svg-sheriff-dog', 'svg-sterngrove', 'svg-valkyries', 'svg-warriors', 'svg-zep', 'svg-bernal-tower', 'svg-sf-sutro', 'svg-wowee-zowee', 'svg-brighten-corners', 'svg-csh-twin-fantasy', 'svg-tribe-low-end', 'svg-wutang-36', 'svg-outkast-aquemini', 'svg-quasimoto']);
  const FALLBACK_ANIMS = ['anim-float', 'anim-sway', 'anim-pulse'];

  function getStampAnimClass(id, index = 0) {
    if (SPIN_IDS.has(id)) return 'anim-spin';
    if (SWAY_IDS.has(id)) return 'anim-sway';
    if (FLOAT_IDS.has(id)) return 'anim-float';
    if (PULSE_IDS.has(id)) return 'anim-pulse';
    return FALLBACK_ANIMS[index % FALLBACK_ANIMS.length];
  }

  // Stamp Passport, Cutout Toys, Riddles & Secret I.O.U. state (localStorage)
  const PASSPORT_KEY = 'andrew2026_stamps';
  const CUTOUTS_KEY = 'andrew2026_cutouts';
  const RIDDLES_KEY = 'andrew2026_riddles';
  const JCARD_KEY = 'andrew2026_jcard';
  const IOU_SEEN_KEY = 'andrew2026_iou_seen';
  const TOTAL_CUTOUTS = 17;

  function loadStoredFlag(key) {
    try {
      return localStorage.getItem(key) === '1';
    } catch (_) {
      return false;
    }
  }

  function saveStoredFlag(key) {
    try {
      localStorage.setItem(key, '1');
    } catch (_) {}
  }

  function loadStoredSet(key) {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(saved)) return new Set(saved);
    } catch (_) {}
    return new Set();
  }

  function saveStoredSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (_) {}
  }

  let discoveredStamps = loadStoredSet(PASSPORT_KEY);
  let discoveredCutouts = loadStoredSet(CUTOUTS_KEY);
  let solvedRiddles = loadStoredSet(RIDDLES_KEY);
  let jcardOpened = loadStoredFlag(JCARD_KEY);
  let iouSeen = loadStoredFlag(IOU_SEEN_KEY);
  let grandmasterCelebrated = discoveredStamps.size >= ALL_SVG_OVERLAYS.length && ALL_SVG_OVERLAYS.length > 0;

  function getTotalRiddles() {
    let n = 0;
    ALL_SVG_OVERLAYS.forEach((o) => {
      const d = SVG_TRIVIA_MAP[o.id];
      if (d && d.puzzle && d.puzzle.q) n++;
    });
    return n || 25;
  }

  function getPassportRank(count) {
    const total = ALL_SVG_OVERLAYS.length || 100;
    if (count >= total) return '2026 Grandmaster';
    if (count >= Math.round(total * 0.8)) return 'Coast-to-Coast Archivist';
    if (count >= Math.round(total * 0.55)) return 'Topology Fellow';
    if (count >= Math.round(total * 0.3)) return 'Amoeba Crate Digger';
    if (count >= 10) return 'Precita Park Regular';
    return 'First Date at Mission Rock';
  }

  function savePassport() {
    saveStoredSet(PASSPORT_KEY, discoveredStamps);
  }

  function syncPassportBadge() {
    const btn = document.getElementById('hdr-passport-btn');
    if (btn) {
      btn.textContent = `\u2605 ${discoveredStamps.size} / ${ALL_SVG_OVERLAYS.length}`;
    }
  }

  function spawnGoldenConfetti() {
    if (prefersReduced) return;
    const vw = window.innerWidth || 1280;
    const glyphs = ['\u2605', '\u2726', '\u266B', '\u221E', '\u03C0', '\u2666'];
    const colors = ['#F6D27A', '#FAF6EE', '#FF785A', '#F0C4B8'];
    for (let i = 0; i < 42; i++) {
      const el = document.createElement('span');
      el.className = 'cutout-particle';
      el.textContent = glyphs[i % glyphs.length];
      el.style.left = `${Math.round(Math.random() * vw)}px`;
      el.style.top = `${Math.round(-20 - Math.random() * 80)}px`;
      el.style.fontSize = `${(1 + Math.random() * 0.9).toFixed(2)}rem`;
      el.style.color = colors[i % colors.length];
      el.style.setProperty('--px', `${Math.round((Math.random() - 0.5) * 180)}px`);
      el.style.setProperty('--py', `${Math.round((window.innerHeight || 800) * 0.85 + Math.random() * 140)}px`);
      el.style.setProperty('--prot', `${Math.round((Math.random() - 0.5) * 360)}deg`);
      el.style.setProperty('--pdur', `${(1.8 + Math.random() * 1.4).toFixed(2)}s`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3300);
    }
  }

  // Joyful Math & Music Glyph Confetti Burst
  const BURST_GLYPHS = ['\u03C0', '\u2200', '\u266B', '\u2605', '\u221E', '\u2666', '\u222B', '\u2203', '\u22A2', '\u266A'];
  function spawnGlyphBurst(x, y, count = 12, mathOnly = false) {
    if (prefersReduced) return;
    const pool = mathOnly ? ['\u220E', '\u03C0', '\u2200', '\u2203', '\u221E', '\u222B', '\u2211'] : BURST_GLYPHS;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'glyph-burst';
      el.textContent = pool[i % pool.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 42 + Math.random() * 54;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--gx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
      el.style.setProperty('--gy', `${(Math.sin(angle) * dist - 18).toFixed(1)}px`);
      el.style.setProperty('--gr', `${Math.round((Math.random() - 0.5) * 70)}deg`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 900);
    }
  }

  // Zero-dependency Web Audio API Synthesizer for Micro-Toys (MPC Beatpad & Indie Chords)
  let sharedAudioCtx = null;
  function getAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!sharedAudioCtx) sharedAudioCtx = new Ctx();
    if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume().catch(() => {});
    return sharedAudioCtx;
  }

  function playMpcPad(kind) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (kind === 'kick') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.18);
      g.gain.setValueAtTime(0.6, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (kind === 'snare' || kind === 'hat') {
      const dur = kind === 'snare' ? 0.16 : 0.06;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = kind === 'snare' ? 'bandpass' : 'highpass';
      filt.frequency.value = kind === 'snare' ? 1600 : 6500;
      const g = ctx.createGain();
      g.gain.setValueAtTime(kind === 'snare' ? 0.42 : 0.25, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(filt).connect(g).connect(ctx.destination);
      src.start(now);
    } else {
      // Warm Rhodes / lo-fi Maj7 stab
      [261.63, 329.63, 392.0, 493.88].forEach((freq) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.09, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.connect(g).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.46);
      });
    }
  }

  function playIndieChord() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Dreamy Pavement / indie Dmaj9 arpeggio
    [293.66, 369.99, 440.0, 554.37, 659.25].forEach((freq, i) => {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.11, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.74);
    });
  }

  function playBubblePop() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.075);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  function playHarpArpeggio() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [329.63, 415.3, 493.88, 622.25, 659.25, 830.61].forEach((freq, i) => {
      const t = now + i * 0.06;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.1, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.88);
    });
  }

  function playOperaChord() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [220.0, 277.18, 329.63, 440.0, 554.37].forEach((freq) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.065, now + 0.22);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.45);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.48);
    });
  }

  function playCarHorn() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.16].forEach((offset) => {
      [415.3, 523.25].forEach((freq) => {
        const t = now + offset;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = freq;
        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.value = 1200;
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.065, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
        osc.connect(filt).connect(g).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.12);
      });
    });
  }

  function playPavementChord() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Slanted lo-fi CGDGBE Pavement tuning strum
    [130.81, 196.0, 293.66, 392.0, 493.88, 659.25].forEach((freq, i) => {
      const t = now + i * 0.032;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = freq * (1 + (Math.random() - 0.5) * 0.008);
      const filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 1850;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
      osc.connect(filt).connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.82);
    });
  }

  function playStampSound(isNewlyDiscovered, leveledUp) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (isNewlyDiscovered) {
      // Tactile soft rubber-stamp thump
      const thump = ctx.createOscillator();
      const tg = ctx.createGain();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(125, now);
      thump.frequency.exponentialRampToValueAtTime(46, now + 0.09);
      tg.gain.setValueAtTime(0.24, now);
      tg.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      thump.connect(tg).connect(ctx.destination);
      thump.start(now);
      thump.stop(now + 0.12);

      // Warm ascending celesta/bell major-9th sparkle arpeggio (C5 -> E5 -> G5 -> B5 -> D6)
      [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((freq, i) => {
        const t = now + 0.045 + i * 0.052;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.14, t + 0.014);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.56);
        osc.connect(g).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.58);
      });

      if (leveledUp) {
        // Extra warm celebratory rank-up fanfare shimmer
        [1318.51, 1567.98, 2093.0].forEach((freq, i) => {
          const t = now + 0.34 + i * 0.075;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          g.gain.setValueAtTime(0.001, t);
          g.gain.linearRampToValueAtTime(0.11, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
          osc.connect(g).connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.84);
        });
      }
    } else {
      // Cozy soft single marimba chime (G5)
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 783.99;
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.12, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  }

  const FEATURED_DATES = {
    'assets/featured/wedding-gaze.jpg': 'August 9, 2026',
    'assets/featured/wedding-couch.jpg': 'August 9, 2026',
    'assets/featured/pacifica-kite.jpg': 'August 1, 2026',
    'assets/featured/redwoods.jpg': 'December 2026',
    'assets/featured/telescope.jpg': 'December 2026',
    'assets/featured/kolache-rothko.jpg': 'November 2026',
    'assets/featured/bucees.jpg': 'November 2026',
    'assets/featured/pavement-tx.jpg': 'November 2026',
    'assets/featured/stern-grove-tickets.jpg': 'June 28, 2026',
    'assets/featured/byobw-dinos.jpg': 'April 5, 2026',
    'assets/featured/valkyries-mural.jpg': 'September 2026',
    'assets/featured/rocky-horror.jpg': 'October 2026',
    'assets/featured/andrew-couch.jpg': 'December 2025'
  };

  // Omit the 4 featured files that already exist at higher native res in ALBUM_PHOTOS
  const DUPLICATE_FEATURED_SRCS = new Set([
    'assets/featured/andrew-couch.jpg',
    'assets/featured/byobw-dinos.jpg',
    'assets/featured/rocky-horror.jpg',
    'assets/featured/telescope.jpg'
  ]);

  const FEATURED_ARCHIVE_PHOTOS = Object.keys(FEATURED_DATES)
    .filter((src) => !DUPLICATE_FEATURED_SRCS.has(src))
    .map((src) => ({
      src,
      l: FEATURED_DATES[src]
    }));

  function formatDateOnly(val) {
    const s = String(val || '').trim();
    if (!s) return '';
    return /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{4})/i.test(s) ? s : '';
  }

  const TOTAL_MEDIA = allAlbumPhotos.length + FEATURED_ARCHIVE_PHOTOS.length;
  const masterLightboxList = [];

  // All 14 Clickable & Playful Nano Banana 3 Transparent RGBA Collage Cutouts
  const CHAPTER_CUTOUTS = {
    'dec-2025': [
      { id: 'cutout-klein', src: 'assets/cutouts/cutout-klein.webp', fullSrc: 'assets/supplemental/klein-bottle.jpg', title: 'Klein Bottle', date: 'December 2025', toast: "Zero volume, one side, infinite love (Cliff Stoll's workshop in 2027)", mapId: 'oakland-mosswood', pos: 'mr', width: 'clamp(110px, 11vw, 175px)', tilt: '4deg', speed: '1.28' }
    ],
    'sf-spring': [
      { id: 'cutout-byobw', src: 'assets/cutouts/cutout-byobw.webp', fullSrc: 'assets/featured/byobw-dinos.jpg', title: 'Bring Your Own Big Wheel', date: 'April 5, 2026', toast: 'BYOBW \u00B7 Dinosaur Bubble Defense', mapId: 'byobw-vermont', pos: 'mr', width: 'clamp(150px, 15.5vw, 240px)', tilt: '-3.5deg', speed: '1.30' },
      { id: 'cutout-dog', src: 'assets/cutouts/cutout-dog.webp', albumIdx: 40, title: 'Jax', date: 'April 25, 2026', toast: 'Jax \u00B7 3 Legs, 10/10 Goodest Boy', mapId: 'precita-park', pos: 'bl', width: 'clamp(130px, 13.5vw, 210px)', tilt: '4deg', speed: '1.26' }
    ],
    'summer-concerts': [
      { id: 'cutout-tickets', src: 'assets/cutouts/cutout-tickets.webp', fullSrc: 'assets/featured/stern-grove-tickets.jpg', title: 'Stern Grove Tickets', date: 'June 28, 2026', toast: 'Admit Two \u00B7 Japanese Breakfast at Stern Grove', mapId: 'stern-grove', pos: 'tr', width: 'clamp(150px, 15vw, 235px)', tilt: '5deg', speed: '1.28' }
    ],
    'pacifica-kite': [
      { id: 'cutout-kite', src: 'assets/cutouts/cutout-kite.webp', fullSrc: 'assets/featured/pacifica-kite.jpg', title: 'Pacifica Kite', date: 'August 1, 2026', toast: 'Pacifica Wind \u00B7 Aug 1', mapId: 'pacifica-kite', pos: 'mr', width: 'clamp(120px, 12.5vw, 195px)', tilt: '-2.5deg', speed: '1.34' }
    ],
    'chicago-wedding': [
      { id: 'cutout-wedding', src: 'assets/cutouts/cutout-wedding.webp', fullSrc: 'assets/featured/wedding-gaze.jpg', title: "Carmen & Danny's Wedding", date: 'August 9, 2026', toast: "Carmen & Danny's Wedding \u00B7 Chicago", mapId: 'chicago', pos: 'br', width: 'clamp(150px, 15vw, 230px)', tilt: '3deg', speed: '1.30' }
    ],
    'chase-center': [
      { id: 'cutout-valkyries', src: 'assets/cutouts/cutout-valkyries.webp', fullSrc: 'assets/featured/valkyries-mural.jpg', title: 'Golden State Valkyries', date: 'September 2026', toast: 'Golden State Valkyries \u00B7 Chase Center', mapId: 'chase-center', pos: 'ml', width: 'clamp(130px, 13.5vw, 210px)', tilt: '-3deg', speed: '1.30' }
    ],
    'nyc-trip': [
      { id: 'cutout-chandelier', src: 'assets/cutouts/cutout-chandelier.webp', albumIdx: 212, title: 'Met Opera Chandelier', date: 'October 2026', toast: 'Lincoln in the Bardo \u00B7 Metropolitan Opera', mapId: 'nyc-met-opera', pos: 'tr', width: 'clamp(150px, 16vw, 245px)', tilt: '-2deg', speed: '1.32' },
      { id: 'cutout-biscoff', src: 'assets/cutouts/cutout-biscoff.webp', fullSrc: 'assets/cutouts/cutout-biscoff.webp', title: 'Lotus Biscoff', date: 'October 2026', toast: 'Lotus Biscoff \u00B7 Official 2026 Flight Snack', mapId: 'nyc-momath', pos: 'tl', width: 'clamp(145px, 15vw, 230px)', tilt: '-4deg', speed: '1.30' }
    ],
    'sf-november': [
      { id: 'cutout-pineapple', src: 'assets/cutouts/cutout-pineapple.webp', fullSrc: 'assets/cutouts/cutout-pineapple.webp', title: 'Pineapple \u00B7 Tepache', date: 'November 2026', toast: 'Grocery-Store Pineapple \u00B7 Homemade Tepache', mapId: 'precita-park', pos: 'tr', width: 'clamp(135px, 14vw, 220px)', tilt: '-5deg', speed: '1.30' },
      { id: 'cutout-aloe', src: 'assets/cutouts/cutout-aloe.webp', fullSrc: 'assets/cutouts/cutout-aloe.webp', title: 'Grocery-Store Aloe Leaf', date: 'November 2026', toast: 'Giant Grocery-Store Aloe Leaf', mapId: 'precita-park', pos: 'bl', width: 'clamp(145px, 15vw, 235px)', tilt: '6deg', speed: '1.28' }
    ],
    'texas-christmas': [
      { id: 'cutout-skyspace', src: 'assets/cutouts/cutout-skyspace.webp', albumIdx: 404, title: 'Turrell Skyspace', date: 'November 2026', toast: 'James Turrell Twilight Epiphany Skyspace', mapId: 'houston-rice-pavement', pos: 'tr', width: 'clamp(165px, 17vw, 265px)', tilt: '2deg', speed: '1.26' },
      { id: 'cutout-kolache', src: 'assets/cutouts/cutout-kolache.webp', fullSrc: 'assets/featured/kolache-rothko.jpg', title: 'Rothko Chapel Kolache', date: 'November 2026', toast: 'Vegan Kolache Outside the Rothko Chapel', mapId: 'houston-rothko', pos: 'ml', width: 'clamp(140px, 14vw, 220px)', tilt: '-4deg', speed: '1.30' },
      { id: 'cutout-bucees', src: 'assets/cutouts/cutout-bucees.webp', fullSrc: 'assets/featured/bucees.jpg', title: "Buc-ee's", date: 'November 2026', toast: "Buc-ee's \u00B7 Essential Texas Pit Stop", mapId: 'bucees-tx', pos: 'bl', width: 'clamp(170px, 17.5vw, 270px)', tilt: '3deg', speed: '1.32' },
      { id: 'cutout-pavement', src: 'assets/cutouts/cutout-pavement.webp', fullSrc: 'assets/featured/pavement-tx.jpg', title: 'Pavement Houston', date: 'November 2026', toast: 'Pavement \u00B7 Houston & Mosswood Meltdown', mapId: 'houston-rice-pavement', pos: 'br', width: 'clamp(175px, 18vw, 280px)', tilt: '-2.5deg', speed: '1.36' }
    ],
    'slo-coast': [
      { id: 'cutout-morro', src: 'assets/cutouts/cutout-morro.webp', albumIdx: 329, title: 'Morro Rock', date: 'December 2026', toast: 'Morro Rock \u00B7 Highway 1', mapId: 'morro-rock', pos: 'ml', width: 'clamp(170px, 17.5vw, 275px)', tilt: '-1.5deg', speed: '1.26' },
      { id: 'cutout-telescope', src: 'assets/cutouts/cutout-telescope.webp', fullSrc: 'assets/featured/telescope.jpg', title: 'Griffith Telescope', date: 'December 2026', toast: 'Griffith Observatory \u00B7 Los Angeles', mapId: 'griffith-la', pos: 'br', width: 'clamp(140px, 14.5vw, 225px)', tilt: '3.5deg', speed: '1.32' }
    ]
  };

  function formatDuration(sec) {
    const s = Math.max(0, Math.round(Number(sec) || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function makeVideoBadge(photo) {
    if (!photo || !photo.v) return null;
    const badge = document.createElement('span');
    badge.className = 'video-badge';
    badge.textContent = photo.dur ? `\u25B6 ${formatDuration(photo.dur)}` : '\u25B6';
    return badge;
  }

  function syncDynamicCounts() {
    const hdrBtn = document.getElementById('hdr-all-photos');
    if (hdrBtn) hdrBtn.textContent = `All ${TOTAL_MEDIA}`;
    const modalTitle = document.getElementById('gallery-dialog-title');
    if (modalTitle) modalTitle.textContent = `All ${TOTAL_MEDIA}`;
    const totalStamps = ALL_SVG_OVERLAYS.length || 100;
    const gmKicker = document.getElementById('passport-grandmaster-kicker');
    if (gmKicker) gmKicker.textContent = `\u2605 ${totalStamps} / ${totalStamps} Grandmaster Unlocked \u2605`;
    const iouStamp = document.getElementById('iou-stamp');
    if (iouStamp) iouStamp.textContent = `SECRET UNLOCKED \u00B7 ${totalStamps} / ${totalStamps} STAMPS + BOOTLEG J-CARD`;
  }

  // Smooth jump from any cutout or SVG emblem straight to its pin on the interactive map
  function jumpToMapPin(mapId) {
    if (lightboxDialog && lightboxDialog.open) {
      lightboxDialog.close();
    }
    const mapSection = document.getElementById('map-section');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
    if (mapId && typeof window.focusMapLocation === 'function') {
      setTimeout(() => {
        window.focusMapLocation(mapId);
      }, prefersReduced ? 50 : 420);
    }
  }

  // =========================================================================
  // 1. Darkroom Lightbox (Photos + Playable Album Videos)
  // =========================================================================

  const lightboxDialog = document.getElementById('lightbox-dialog');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxDate = document.getElementById('lightbox-date');
  const lightboxIndex = document.getElementById('lightbox-index');
  const lightboxMapBtn = document.getElementById('lightbox-map-btn');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxClose = document.getElementById('lightbox-close');
  const galleryDialog = document.getElementById('gallery-dialog');

  let lightboxList = [];
  let lightboxPos = 0;
  let lightboxMode = 'gallery';
  let activeLightboxMapId = null;

  if (lightboxMapBtn) {
    lightboxMapBtn.addEventListener('click', () => {
      if (activeLightboxMapId) jumpToMapPin(activeLightboxMapId);
    });
  }

  function setLightboxMapLink(mapId) {
    activeLightboxMapId = mapId || null;
    if (lightboxMapBtn) {
      lightboxMapBtn.classList.toggle('is-hidden', !activeLightboxMapId);
    }
  }

  function stopLightboxVideo() {
    if (!lightboxVideo) return;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.removeAttribute('poster');
    lightboxVideo.load();
    lightboxVideo.classList.add('is-hidden');
  }

  function syncBodyModalLock() {
    const tDlg = document.getElementById('trivia-popover');
    const pDlg = document.getElementById('passport-dialog');
    const cDlg = document.getElementById('cassette-dialog');
    const iDlg = document.getElementById('iou-dialog');
    const anyOpen =
      (galleryDialog && galleryDialog.open) ||
      (lightboxDialog && lightboxDialog.open) ||
      (tDlg && tDlg.open) ||
      (pDlg && pDlg.open) ||
      (cDlg && cDlg.open) ||
      (iDlg && iDlg.open);
    document.body.classList.toggle('modal-open', Boolean(anyOpen));
  }

  function showLightboxSlide(pos) {
    if (!lightboxList.length) return;
    lightboxMode = 'gallery';
    lightboxPos = (pos + lightboxList.length) % lightboxList.length;
    const item = lightboxList[lightboxPos];
    const labelText = formatDateOnly(item.l);

    if (item.v && lightboxVideo) {
      lightboxImg.classList.add('is-hidden');
      lightboxVideo.classList.remove('is-hidden');
      lightboxVideo.poster = `${item.u}=w1200`;
      lightboxVideo.onerror = () => {
        if (lightboxVideo.src && lightboxVideo.src.endsWith('=m22')) {
          lightboxVideo.onerror = null;
          lightboxVideo.src = `${item.u}=m18`;
          lightboxVideo.play().catch(() => {});
        }
      };
      lightboxVideo.src = `${item.u}=m22`;
      lightboxVideo.play().catch(() => {});
    } else {
      stopLightboxVideo();
      lightboxImg.classList.remove('is-hidden');
      lightboxImg.src = item.src ? item.src : `${item.u}=w2000`;
      lightboxImg.alt = labelText;
    }

    lightboxDate.textContent = labelText;
    lightboxIndex.textContent = `${lightboxPos + 1} / ${lightboxList.length}`;
    setLightboxMapLink(null);
    if (lightboxPrev) lightboxPrev.classList.toggle('is-hidden', lightboxList.length < 2);
    if (lightboxNext) lightboxNext.classList.toggle('is-hidden', lightboxList.length < 2);
  }

  function openLightboxList(list, startIdx) {
    if (!lightboxDialog || !list.length) return;
    lightboxList = list;
    showLightboxSlide(startIdx || 0);
    if (!lightboxDialog.open) {
      lightboxDialog.showModal();
      syncBodyModalLock();
    }
  }

  window.openFeaturedLightbox = function openFeaturedLightbox(src, caption, mapId) {
    if (!lightboxDialog || !src) return;
    lightboxMode = 'featured';
    stopLightboxVideo();
    const dateText = formatDateOnly(caption);
    lightboxImg.classList.remove('is-hidden');
    lightboxImg.src = src;
    lightboxImg.alt = dateText;
    lightboxDate.textContent = dateText;
    lightboxIndex.textContent = '';
    setLightboxMapLink(mapId || null);
    if (lightboxPrev) lightboxPrev.classList.add('is-hidden');
    if (lightboxNext) lightboxNext.classList.add('is-hidden');
    if (!lightboxDialog.open) {
      lightboxDialog.showModal();
      syncBodyModalLock();
    }
  };

  function openCutoutLightbox(cutout) {
    if (!cutout) return;
    let src = cutout.fullSrc;
    let dateText = cutout.date || '';
    if (!src && typeof cutout.albumIdx === 'number') {
      const p = allAlbumPhotos.find((x) => x.i === cutout.albumIdx) || allAlbumPhotos[cutout.albumIdx];
      if (p && p.u) {
        src = `${p.u}=w2000`;
        if (!dateText && p.l) dateText = p.l;
      }
    }
    if (!src) src = cutout.src;
    window.openFeaturedLightbox(src, dateText, cutout.mapId || null);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      if (lightboxMode === 'gallery') showLightboxSlide(lightboxPos - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      if (lightboxMode === 'gallery') showLightboxSlide(lightboxPos + 1);
    });
  }
  if (lightboxClose) lightboxClose.addEventListener('click', () => lightboxDialog.close());
  if (lightboxDialog) {
    lightboxDialog.addEventListener('click', (e) => {
      if (e.target === lightboxDialog || e.target.classList.contains('lightbox__stage')) {
        lightboxDialog.close();
      }
    });
    lightboxDialog.addEventListener('close', () => {
      stopLightboxVideo();
      syncBodyModalLock();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (!lightboxDialog || !lightboxDialog.open || lightboxMode !== 'gallery') return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showLightboxSlide(lightboxPos - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showLightboxSlide(lightboxPos + 1);
    }
  });

  // =========================================================================
  // 2. Mathematically Exact 100vw Full-Bleed Justified Editorial Row Tapestry
  // =========================================================================

  const tapestryRoot = document.getElementById('collage-tapestry');
  const ROW_GAP = 4;

  // Exact natural aspect ratios (w / h) for featured & supplemental photos
  const KNOWN_AR = {
    'assets/featured/bucees.jpg': 600 / 450,
    'assets/supplemental/mission-rock.jpg': 1600 / 1067,
    'assets/supplemental/la-mar.jpg': 1200 / 800,
    'assets/supplemental/charlies-cafe.jpg': 1280 / 960,
    'assets/supplemental/klein-bottle.jpg': 1335 / 1600,
    'assets/supplemental/prelinger-library.jpg': 960 / 720,
    'assets/supplemental/bird-and-beckett.jpg': 1280 / 960,
    'assets/supplemental/computer-history-museum.jpg': 1600 / 1067,
    'assets/supplemental/waco-mammoth.jpg': 1200 / 1600,
    'assets/supplemental/four-star-theatre.jpg': 1024 / 685,
    'assets/supplemental/amoeba-music.jpg': 1600 / 1066,
    'assets/supplemental/madonna-inn.jpg': 1500 / 994,
    'assets/supplemental/cloud-gate.jpg': 1600 / 1067
  };

  function getItemAspectRatio(item) {
    let ar = 1.333;
    if (item.w && item.h) {
      ar = item.w / item.h;
    } else if (item.src) {
      ar = KNOWN_AR[item.src] || (450 / 600);
    }
    return Math.max(0.54, Math.min(2.15, ar));
  }

  function getChapterAlbumPool(ch) {
    const excluded = Array.isArray(ch.excludeAlbumIndices) ? new Set(ch.excludeAlbumIndices) : null;
    const filterExcluded = (arr) => (excluded ? arr.filter((p) => !excluded.has(p.i)) : arr);
    if (Array.isArray(ch.dateRange) && ch.dateRange.length === 2) {
      const [start, end] = ch.dateRange;
      const exact = filterExcluded(allAlbumPhotos.filter((p) => p.d && p.d >= start && p.d <= end));
      if (exact.length > 0) return exact;
    }
    if (Array.isArray(ch.albumMonths) && ch.albumMonths.length) {
      const byMonth = filterExcluded(allAlbumPhotos.filter((p) => ch.albumMonths.includes(p.m)));
      if (byMonth.length > 0) return byMonth;
    }
    return filterExcluded(allAlbumPhotos);
  }

  // Shared IntersectionObserver for smoothly autoplaying all 48 embedded album videos muted inline
  const videoObserver =
    !prefersReduced && typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const vid = entry.target;
              if (entry.isIntersecting) {
                if (!vid.src && vid.dataset.videoSrc) {
                  vid.src = vid.dataset.videoSrc;
                }
                const playPromise = vid.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                  playPromise.catch(() => {});
                }
              } else if (!vid.paused) {
                vid.pause();
              }
            });
          },
          { rootMargin: '250px 0px', threshold: 0.05 }
        )
      : null;

  function makeJustifiedTile(tileSpec, isLeadRow) {
    const { item, masterIdx, ar, chipText } = tileSpec;
    const btn = document.createElement('div');
    btn.setAttribute('role', 'button');
    btn.tabIndex = 0;
    btn.className = 'mosaic-tile';
    btn.style.flex = `${ar.toFixed(4)} 1 0%`;
    const label = item.l || '';
    btn.setAttribute('aria-label', label || 'Open photograph');
    btn.addEventListener('click', () => openLightboxList(masterLightboxList, masterIdx));
    btn.addEventListener('keydown', (e) => {
      if (e.target === btn && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openLightboxList(masterLightboxList, masterIdx);
      }
    });

    const img = document.createElement('img');
    img.loading = 'lazy';
    if (!item.src) {
      img.referrerPolicy = 'no-referrer';
      const w = isLeadRow ? 1200 : 900;
      img.src = `${item.u}=w${w}`;
    } else {
      img.src = item.src;
    }
    img.alt = label;
    btn.appendChild(img);

    // Inline muted autoplaying video for all 48 album videos (falls back silently to crisp poster img)
    if (item.v && item.u && videoObserver) {
      const vid = document.createElement('video');
      vid.className = 'tile-video';
      vid.muted = true;
      vid.loop = true;
      vid.playsInline = true;
      vid.preload = 'none';
      vid.poster = `${item.u}=w900`;
      vid.dataset.videoSrc = `${item.u}=m18`;
      vid.setAttribute('aria-hidden', 'true');
      vid.addEventListener('playing', () => vid.classList.add('is-ready'), { once: true });
      vid.addEventListener('error', () => {
        videoObserver.unobserve(vid);
        vid.remove();
      });
      btn.appendChild(vid);
      videoObserver.observe(vid);
    }

    if (chipText) {
      const chip = document.createElement('span');
      chip.className = 'chapter-chip';
      chip.textContent = chipText;
      btn.appendChild(chip);
    }

    const vBadge = makeVideoBadge(item);
    if (vBadge) btn.appendChild(vBadge);

    return btn;
  }

  // Partition a chapter's items into edge-to-edge full-width rows at true natural aspect ratios
  function partitionJustifiedRows(tiles, containerWidth) {
    if (!tiles.length) return [];
    const isMobile = containerWidth < 640;
    const isTablet = containerWidth >= 640 && containerWidth < 960;
    const leadTargetH = isMobile ? 250 : isTablet ? 340 : 450;
    const bodyCycle = isMobile ? [200, 225] : isTablet ? [245, 285] : [300, 355, 285];

    const rows = [];
    let cursor = 0;
    let rowIndex = 0;

    while (cursor < tiles.length) {
      const targetH = rowIndex === 0 ? leadTargetH : bodyCycle[(rowIndex - 1) % bodyCycle.length];
      const row = [];
      let arSum = 0;

      while (cursor < tiles.length) {
        const next = tiles[cursor];
        const nextSum = arSum + next.ar;
        const wIfAdded = nextSum * targetH + ROW_GAP * row.length;

        if (row.length === 0) {
          row.push(next);
          arSum = nextSum;
          cursor++;
          continue;
        }

        const currH = (containerWidth - ROW_GAP * (row.length - 1)) / arSum;
        const nextH = (containerWidth - ROW_GAP * row.length) / nextSum;

        if (wIfAdded < containerWidth) {
          row.push(next);
          arSum = nextSum;
          cursor++;
        } else {
          // Pick whichever stops closer to targetH
          if (Math.abs(nextH - targetH) < Math.abs(currH - targetH)) {
            row.push(next);
            arSum = nextSum;
            cursor++;
          }
          break;
        }
      }

      rows.push({ items: row, arSum, targetH });
      rowIndex++;
    }

    // Balance final 2 rows if trailing row would otherwise balloon too tall
    if (rows.length >= 2) {
      const last = rows[rows.length - 1];
      const lastRawH = (containerWidth - ROW_GAP * (last.items.length - 1)) / last.arSum;
      if (lastRawH > last.targetH * 1.38) {
        const prev = rows[rows.length - 2];
        const combined = prev.items.concat(last.items);
        const totalAr = prev.arSum + last.arSum;
        const halfAr = totalAr / 2;
        let splitIdx = 1;
        let bestDiff = Infinity;
        let acc = 0;
        for (let i = 0; i < combined.length - 1; i++) {
          acc += combined[i].ar;
          const diff = Math.abs(acc - halfAr);
          if (diff < bestDiff) {
            bestDiff = diff;
            splitIdx = i + 1;
          }
        }
        const firstHalf = combined.slice(0, splitIdx);
        const secondHalf = combined.slice(splitIdx);
        const sumA = firstHalf.reduce((s, t) => s + t.ar, 0);
        const sumB = secondHalf.reduce((s, t) => s + t.ar, 0);
        rows[rows.length - 2] = { items: firstHalf, arSum: sumA, targetH: prev.targetH };
        rows[rows.length - 1] = { items: secondHalf, arSum: sumB, targetH: last.targetH };
      }
    }

    return rows.map((r) => {
      const rawH = (containerWidth - ROW_GAP * (r.items.length - 1)) / r.arSum;
      const maxH = isMobile ? 380 : 560;
      const minH = isMobile ? 140 : 190;
      const height = Math.max(minH, Math.min(maxH, Math.round(rawH)));
      return { items: r.items, height };
    });
  }

  const chapterBandSpecs = [];

  function mountBandRows(spec, containerWidth) {
    const { bandEl, tiles, cutouts, stamps } = spec;
    const rows = partitionJustifiedRows(tiles, containerWidth);
    const frag = document.createDocumentFragment();
    const allMountedTiles = [];

    rows.forEach((row, rIdx) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'justified-row';
      rowEl.style.height = `${row.height}px`;
      row.items.forEach((t) => {
        const el = makeJustifiedTile(t, rIdx === 0);
        rowEl.appendChild(el);
        allMountedTiles.push({ el, hasChip: Boolean(t.chipText), isVideo: Boolean(t.item && t.item.v) });
      });
      frag.appendChild(rowEl);
    });

    // Distribute all bespoke SVG screenprint/foil emblems evenly from top to bottom of each chapter (max 1 per tile)
    if (Array.isArray(stamps) && stamps.length > 0 && allMountedTiles.length > 0) {
      const total = allMountedTiles.length;
      const stride = Math.max(1, Math.floor(total / (stamps.length + 1)));
      const usedTileIndices = new Set();
      stamps.forEach((ov, sIdx) => {
        let targetIdx = sIdx === 0 ? 0 : Math.min(total - 1, sIdx * stride);
        while (usedTileIndices.has(targetIdx) && targetIdx < total - 1) {
          targetIdx++;
        }
        if (usedTileIndices.has(targetIdx)) {
          targetIdx = 0;
          while (usedTileIndices.has(targetIdx) && targetIdx < total - 1) targetIdx++;
        }
        if (usedTileIndices.has(targetIdx)) return;
        usedTileIndices.add(targetIdx);

        const slot = allMountedTiles[targetIdx];
        let corner = ov.corner || 'tr';
        if (slot.hasChip && corner === 'bl') corner = 'tr';
        if (slot.isVideo && corner === 'br') corner = sIdx % 2 === 0 ? 'tr' : 'tl';

        const stampBtn = document.createElement('button');
        stampBtn.type = 'button';
        const animCls = getStampAnimClass(ov.id, sIdx);
        const discCls = discoveredStamps.has(ov.id) ? ' is-discovered' : '';
        stampBtn.className = `svg-stamp svg-stamp--${ov.tone || 'light'} svg-stamp--${corner} ${animCls}${discCls}`;
        stampBtn.dataset.stampId = ov.id;
        stampBtn.style.setProperty('--stamp-rot', `${ov.rotate || 0}deg`);
        stampBtn.style.setProperty('--stamp-delay', `${((sIdx * 0.41) % 3.4).toFixed(2)}s`);
        stampBtn.setAttribute('aria-label', `${ov.label}: open trivia`);
        stampBtn.innerHTML = `${ov.svg}<span class="svg-stamp__tip">${ov.label}</span>`;
        stampBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const rect = stampBtn.getBoundingClientRect();
          spawnGlyphBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12);
          openTriviaCard(ov, true);
        });
        slot.el.appendChild(stampBtn);
      });
    }

    cutouts.forEach((c) => {
      const holder = document.createElement('button');
      holder.type = 'button';
      holder.className = `collage-cutout cut-${c.pos}${discoveredCutouts.has(c.id) ? ' is-found' : ''}`;
      holder.dataset.cutoutId = c.id;
      holder.style.width = c.width;
      holder.style.setProperty('--cut-tilt', c.tilt || '0deg');
      holder.dataset.parallaxSpeed = c.speed || '1.30';
      holder.setAttribute('aria-label', `${c.title || 'Open memory'}: play interactive toy`);
      holder.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerCutoutToy(c, holder);
      });

      const cImg = document.createElement('img');
      cImg.src = c.src;
      cImg.alt = c.title || '';
      cImg.loading = 'lazy';
      cImg.onerror = () => holder.remove();
      holder.appendChild(cImg);

      if (c.title) {
        const tag = document.createElement('span');
        tag.className = 'cutout-tag';
        tag.textContent = c.title;
        holder.appendChild(tag);
      }

      frag.appendChild(holder);
    });

    bandEl.innerHTML = '';
    bandEl.appendChild(frag);
  }

  let lastLayoutWidth = 0;

  function layoutAllBands(force = false) {
    const w = Math.max(320, document.documentElement.clientWidth || window.innerWidth || 1280);
    if (!force && Math.abs(w - lastLayoutWidth) < 24) return;
    lastLayoutWidth = w;
    chapterBandSpecs.forEach((spec) => mountBandRows(spec, w));
    parallaxEls = Array.from(document.querySelectorAll('[data-parallax-speed]'));
    updateParallax();
  }

  function renderCollageTapestry() {
    if (!tapestryRoot || !chaptersData.length) return;
    masterLightboxList.length = 0;
    chapterBandSpecs.length = 0;
    const frag = document.createDocumentFragment();

    chaptersData.forEach((ch) => {
      const pool = getChapterAlbumPool(ch);
      const featured = Array.isArray(ch.featuredPhotos) ? ch.featuredPhotos : [];
      const supp = supplementalPhotos.filter((s) => s.chapterId === ch.id);
      const usedAlbumIds = new Set();
      const tiles = [];

      const band = document.createElement('section');
      band.id = ch.id;
      band.className = 'collage-band';
      band.setAttribute('aria-label', ch.title);

      const shortDate = (ch.dateLabel || '').replace(/, 2026$/, '').replace(/ 2026$/, '');
      const chipLabel = `${ch.location} \u00B7 ${shortDate}`;

      // 1. Lead Hero Photo
      let heroPhoto =
        typeof ch.heroPhotoIndex === 'number'
          ? pool.find((p) => p.i === ch.heroPhotoIndex) || allAlbumPhotos[ch.heroPhotoIndex]
          : null;
      if (!heroPhoto && pool.length) {
        heroPhoto = pool.find((p) => p.w >= p.h) || pool[0];
      }

      if (heroPhoto) {
        usedAlbumIds.add(heroPhoto.i);
        const mIdx = masterLightboxList.length;
        masterLightboxList.push(heroPhoto);
        tiles.push({ item: heroPhoto, masterIdx: mIdx, ar: getItemAspectRatio(heroPhoto), chipText: chipLabel });
      }

      // 2. Featured Untouched Originals (right alongside lead hero at exact 3:4 / 4:3 natural aspect!)
      featured.forEach((f) => {
        const mIdx = masterLightboxList.length;
        const entry = { src: f.src, l: FEATURED_DATES[f.src] || ch.dateLabel || '' };
        masterLightboxList.push(entry);
        tiles.push({ item: entry, masterIdx: mIdx, ar: getItemAspectRatio(entry), chipText: '' });
      });

      // 3. Curated Hero Picks
      const pickIds = Array.isArray(ch.heroPicks) ? ch.heroPicks : [];
      pickIds.forEach((pid) => {
        if (usedAlbumIds.has(pid)) return;
        const p = pool.find((item) => item.i === pid);
        if (!p) return;
        usedAlbumIds.add(p.i);
        const mIdx = masterLightboxList.length;
        masterLightboxList.push(p);
        tiles.push({ item: p, masterIdx: mIdx, ar: getItemAspectRatio(p), chipText: '' });
      });

      // 4. All Remaining Album Photos & Playable Videos in exact chronological order
      pool.forEach((p) => {
        if (usedAlbumIds.has(p.i)) return;
        usedAlbumIds.add(p.i);
        const mIdx = masterLightboxList.length;
        masterLightboxList.push(p);
        tiles.push({ item: p, masterIdx: mIdx, ar: getItemAspectRatio(p), chipText: '' });
      });

      // 5. Supplemental Location Plates
      supp.forEach((loc) => {
        const mIdx = masterLightboxList.length;
        const entry = { src: loc.src, l: ch.dateLabel || '', w: loc.w, h: loc.h };
        masterLightboxList.push(entry);
        tiles.push({ item: entry, masterIdx: mIdx, ar: getItemAspectRatio(entry), chipText: '' });
      });

      chapterBandSpecs.push({
        bandEl: band,
        tiles,
        cutouts: CHAPTER_CUTOUTS[ch.id] || [],
        stamps: ALL_SVG_OVERLAYS.filter((s) => s.chapterId === ch.id)
      });
      frag.appendChild(band);
    });

    tapestryRoot.innerHTML = '';
    tapestryRoot.appendChild(frag);

    // Mount wide scenic photo into closing triptych left panel
    const closingWide = document.getElementById('closing-wide-img');
    const scenic = allAlbumPhotos.find((p) => p.i === 307 || p.i === 404) || allAlbumPhotos.find((p) => p.w > p.h);
    if (closingWide && scenic) {
      closingWide.src = `${scenic.u}=w1600`;
    }

    layoutAllBands(true);
  }

  // =========================================================================
  // 3. 100vw Edge-to-Edge Interactive Map
  // =========================================================================

  const mapRegionsEl = document.getElementById('map-regions');

  function selectMapRegion(regionKey) {
    const key = regionKey || 'all';
    if (mapRegionsEl) {
      mapRegionsEl.querySelectorAll('.map-tab').forEach((tab) => {
        const sel = tab.dataset.region === key;
        tab.classList.toggle('is-selected', sel);
        tab.setAttribute('aria-selected', sel ? 'true' : 'false');
      });
    }
    if (typeof window.focusMapRegion === 'function') {
      window.focusMapRegion(key);
    }
  }

  function initInlineMapSection() {
    const regions = window.MAP_REGIONS || {};
    const labels = {
      all: 'All',
      bay: 'Bay Area',
      coast: 'Coast',
      texas: 'Texas',
      east: 'Chicago & NYC'
    };
    if (mapRegionsEl) {
      const frag = document.createDocumentFragment();
      ['all', 'bay', 'coast', 'texas', 'east'].forEach((key) => {
        if (!regions[key]) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'map-tab' + (key === 'all' ? ' is-selected' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', key === 'all' ? 'true' : 'false');
        btn.dataset.region = key;
        btn.textContent = labels[key];
        btn.addEventListener('click', () => selectMapRegion(key));
        frag.appendChild(btn);
      });
      mapRegionsEl.innerHTML = '';
      mapRegionsEl.appendChild(frag);
    }

    if (typeof window.initRelationshipMap === 'function') {
      window.initRelationshipMap('inline-map-canvas', {
        initialRegion: 'all',
        scrollWheelZoom: false
      });
    }
  }

  // =========================================================================
  // 4. Full Archive Modal (All 423+ Photos & Playable Videos)
  // =========================================================================

  const MONTH_NAMES = {
    '01': 'Jan', '02': 'Feb', '03': 'Mar', '04': 'Apr',
    '05': 'May', '06': 'Jun', '07': 'Jul', '08': 'Aug',
    '09': 'Sep', '10': 'Oct', '11': 'Nov', '12': 'Dec'
  };

  let galleryInitialized = false;
  let activeMonth = 'all';
  let filteredPhotos = [];
  const galleryFiltersEl = document.getElementById('gallery-filters');
  const galleryGridEl = document.getElementById('gallery-grid');

  function initGalleryModal() {
    if (galleryInitialized || !galleryFiltersEl || !galleryGridEl) return;

    const monthCounts = new Map();
    allAlbumPhotos.forEach((p) => {
      const m = p.m || '';
      monthCounts.set(m, (monthCounts.get(m) || 0) + 1);
    });
    const months = Array.from(monthCounts.keys()).sort();
    const videoCount = allAlbumPhotos.filter((p) => p.v).length;

    const frag = document.createDocumentFragment();
    const makeTab = (key, label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab-btn' + (key === activeMonth ? ' is-selected' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', key === activeMonth ? 'true' : 'false');
      btn.dataset.month = key;
      btn.textContent = label;
      btn.addEventListener('click', () => {
        activeMonth = key;
        galleryFiltersEl.querySelectorAll('.tab-btn').forEach((t) => {
          const sel = t.dataset.month === key;
          t.classList.toggle('is-selected', sel);
          t.setAttribute('aria-selected', sel ? 'true' : 'false');
        });
        renderGalleryPhotos();
      });
      return btn;
    };

    frag.appendChild(makeTab('all', `All (${allAlbumPhotos.length})`));
    if (videoCount > 0) frag.appendChild(makeTab('videos', `Videos (${videoCount})`));
    frag.appendChild(makeTab('featured', `Featured (${FEATURED_ARCHIVE_PHOTOS.length})`));
    months.forEach((m) => {
      const mm = m.split('-')[1] || m;
      frag.appendChild(makeTab(m, `${MONTH_NAMES[mm] || m} (${monthCounts.get(m)})`));
    });
    galleryFiltersEl.innerHTML = '';
    galleryFiltersEl.appendChild(frag);
    renderGalleryPhotos();
    galleryInitialized = true;
  }

  function renderGalleryPhotos() {
    filteredPhotos =
      activeMonth === 'featured'
        ? FEATURED_ARCHIVE_PHOTOS
        : activeMonth === 'videos'
          ? allAlbumPhotos.filter((p) => p.v)
          : activeMonth === 'all'
            ? allAlbumPhotos
            : allAlbumPhotos.filter((p) => p.m === activeMonth);

    const frag = document.createDocumentFragment();
    filteredPhotos.forEach((photo, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'archive-item';
      btn.setAttribute('aria-label', photo.l || 'Open photograph');
      btn.addEventListener('click', () => openLightboxList(filteredPhotos, idx));

      const img = document.createElement('img');
      img.referrerPolicy = 'no-referrer';
      img.loading = 'lazy';
      img.src = photo.src ? photo.src : `${photo.u}=w600`;
      img.alt = photo.l || '';
      btn.appendChild(img);

      const vBadge = makeVideoBadge(photo);
      if (vBadge) btn.appendChild(vBadge);
      frag.appendChild(btn);
    });
    galleryGridEl.innerHTML = '';
    galleryGridEl.appendChild(frag);
  }

  document.querySelectorAll('[data-open-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!galleryDialog || galleryDialog.open) return;
      initGalleryModal();
      galleryDialog.showModal();
      syncBodyModalLock();
    });
  });

  if (galleryDialog) {
    galleryDialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => galleryDialog.close());
    });
    galleryDialog.addEventListener('click', (e) => {
      if (e.target === galleryDialog) galleryDialog.close();
    });
    galleryDialog.addEventListener('close', syncBodyModalLock);
  }

  // =========================================================================
  // 5. Silky 2.5D Parallax Engine for all 14 Floating Collage Cutouts
  // =========================================================================

  const bernalHeroEl = document.getElementById('bernal-hero');
  const bernalHeroImg = document.getElementById('bernal-hero-img');
  const bernalScrollBtn = document.getElementById('bernal-scroll-btn');

  if (bernalScrollBtn) {
    bernalScrollBtn.addEventListener('click', () => {
      const target = document.getElementById('collage-tapestry');
      if (target) target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  let parallaxEls = [];
  let rafScheduled = false;

  function updateParallax() {
    rafScheduled = false;
    if (prefersReduced) return;
    const vh = window.innerHeight || 800;
    const viewCenter = vh * 0.5;

    if (bernalHeroEl && bernalHeroImg) {
      const hRect = bernalHeroEl.getBoundingClientRect();
      if (hRect.bottom > -40 && hRect.top < vh + 40) {
        const shift = Math.max(-64, Math.min(64, -hRect.top * 0.2));
        bernalHeroImg.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
      }
    }

    for (let i = 0; i < parallaxEls.length; i++) {
      const el = parallaxEls[i];
      const speed = parseFloat(el.dataset.parallaxSpeed || '1.3');
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -300 || rect.top > vh + 300) continue;
      const elCenter = rect.top + rect.height * 0.5;
      const delta = elCenter - viewCenter;
      const offset = Math.max(-56, Math.min(56, delta * (1 - speed) * 0.24));
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    }
  }

  function scheduleParallax() {
    if (!rafScheduled) {
      rafScheduled = true;
      requestAnimationFrame(updateParallax);
    }
  }

  let resizeRaf = null;
  window.addEventListener('scroll', scheduleParallax, { passive: true });
  window.addEventListener('resize', () => {
    if (resizeRaf === null) {
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = null;
        layoutAllBands(false);
      });
    }
  });

  // Optional: paste a public Spotify playlist ID here to render a live inline embed automatically
  const PUBLIC_SPOTIFY_PLAYLIST_ID = '';

  // Shared soundtrack deck controller hooks (used by both #spotify-dock and #cassette-dialog)
  let deckPlayIndex = () => {};
  let deckTogglePlay = () => {};

  // Persistent Floating Soundtrack Dock (Open Live Pavement / CSH Tracks + Spotify Blend Link)
  function initSpotifyDock() {
    const dock = document.getElementById('spotify-dock');
    const audio = document.getElementById('bg-soundtrack');
    const playBtn = document.getElementById('soundtrack-play-btn');
    const playIcon = document.getElementById('soundtrack-play-icon');
    const playText = document.getElementById('soundtrack-play-text');
    const prevBtn = document.getElementById('soundtrack-prev-btn');
    const nextBtn = document.getElementById('soundtrack-next-btn');
    const titleEl = document.getElementById('soundtrack-track-title');
    const artistEl = document.getElementById('soundtrack-track-artist');
    const countEl = document.getElementById('soundtrack-track-count');
    const minBtn = document.getElementById('spotify-min-btn');
    const restoreBtn = document.getElementById('spotify-restore-btn');
    const hdrBtn = document.getElementById('hdr-playlist-btn');
    const embedSlot = document.getElementById('spotify-embed-slot');
    const jcardShellBtn = document.getElementById('jcard-shell-btn');
    const jcardShellStatus = document.getElementById('jcard-shell-status');
    if (!dock) return;

    const tracks =
      Array.isArray(window.SOUNDTRACK_TRACKS) && window.SOUNDTRACK_TRACKS.length > 0
        ? window.SOUNDTRACK_TRACKS
        : [{ id: 'lyria-score', title: '2026 Instrumental Score', artist: 'Andrew & Paige', src: 'assets/soundtrack.m4a' }];
    let trackIdx = 0;

    if (PUBLIC_SPOTIFY_PLAYLIST_ID && embedSlot) {
      const iframe = document.createElement('iframe');
      iframe.src = `https://open.spotify.com/embed/playlist/${encodeURIComponent(PUBLIC_SPOTIFY_PLAYLIST_ID)}?utm_source=generator&theme=0`;
      iframe.width = '344';
      iframe.height = '80';
      iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.loading = 'lazy';
      iframe.title = 'Andrew and Paige 2026 Spotify Playlist';
      embedSlot.appendChild(iframe);
    }

    const syncPlayUI = () => {
      const playing = audio && !audio.paused;
      dock.classList.toggle('is-playing', Boolean(playing));
      if (playIcon) playIcon.textContent = playing ? '\u275A\u275A' : '\u25B6';
      if (playText) playText.textContent = playing ? 'Pause' : 'Play';
      if (playBtn) playBtn.setAttribute('aria-label', playing ? 'Pause soundtrack' : 'Play soundtrack');
      if (jcardShellBtn) jcardShellBtn.classList.toggle('is-spinning', Boolean(playing));
      if (jcardShellStatus) {
        const cur = tracks[trackIdx];
        jcardShellStatus.textContent = playing
          ? `\u275A\u275A Spinning: ${cur ? cur.artist : 'Tape Deck'}`
          : '\u25B6 Tap Cassette to Spin Deck';
      }
    };

    const loadTrack = (idx, autoPlay) => {
      trackIdx = (idx + tracks.length) % tracks.length;
      const t = tracks[trackIdx];
      if (titleEl) titleEl.textContent = t.title || '2026 Soundtrack';
      if (artistEl) artistEl.textContent = t.source ? `${t.artist || ''} \u00B7 ${t.source}` : (t.artist || '');
      if (countEl) countEl.textContent = `${trackIdx + 1} / ${tracks.length}`;
      if (audio && t.src) {
        const wasPlaying = !audio.paused;
        audio.src = t.src;
        audio.loop = tracks.length === 1;
        if (autoPlay || wasPlaying) {
          audio.play().catch(() => {});
        }
      }
      syncPlayUI();
    };

    let userPaused = false;
    let unlockBound = false;
    const UNLOCK_EVENTS = ['pointerdown', 'click', 'keydown', 'touchstart'];

    const removeUnlockListeners = () => {
      if (unlockBound) {
        UNLOCK_EVENTS.forEach((ev) => window.removeEventListener(ev, handleFirstInteraction, true));
        unlockBound = false;
      }
      if (playBtn) playBtn.classList.remove('needs-unlock');
    };

    const handleFirstInteraction = (e) => {
      if (userPaused || !audio || !audio.paused) {
        removeUnlockListeners();
        return;
      }
      if (playBtn && e && e.target && playBtn.contains(e.target)) {
        return;
      }
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => removeUnlockListeners()).catch(() => {});
      }
    };

    const bindUnlockListeners = () => {
      if (unlockBound || userPaused) return;
      unlockBound = true;
      if (playBtn) playBtn.classList.add('needs-unlock');
      UNLOCK_EVENTS.forEach((ev) => window.addEventListener(ev, handleFirstInteraction, true));
    };

    const tryAutoplay = () => {
      if (!audio || userPaused || prefersReduced) return;
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => removeUnlockListeners()).catch(() => bindUnlockListeners());
      }
    };

    deckPlayIndex = (idx) => {
      userPaused = false;
      removeUnlockListeners();
      dock.classList.remove('is-minimized');
      loadTrack(idx, true);
    };

    deckTogglePlay = () => {
      if (!audio) return;
      if (audio.paused) {
        userPaused = false;
        removeUnlockListeners();
        audio.play().catch(() => {});
      } else {
        userPaused = true;
        removeUnlockListeners();
        audio.pause();
      }
    };

    if (audio) {
      loadTrack(0, false);
      audio.addEventListener('play', () => {
        removeUnlockListeners();
        syncPlayUI();
      });
      audio.addEventListener('pause', syncPlayUI);
      audio.addEventListener('ended', () => {
        if (tracks.length > 1) loadTrack(trackIdx + 1, true);
      });
      tryAutoplay();
    }

    if (playBtn && audio) {
      playBtn.addEventListener('click', () => {
        deckTogglePlay();
      });
    }
    if (prevBtn) prevBtn.addEventListener('click', () => { userPaused = false; removeUnlockListeners(); loadTrack(trackIdx - 1, true); });
    if (nextBtn) nextBtn.addEventListener('click', () => { userPaused = false; removeUnlockListeners(); loadTrack(trackIdx + 1, true); });

    const setMinimized = (minimized) => {
      dock.classList.toggle('is-minimized', minimized);
      if (hdrBtn) hdrBtn.setAttribute('aria-expanded', minimized ? 'false' : 'true');
    };

    if (minBtn) minBtn.addEventListener('click', () => setMinimized(true));
    if (restoreBtn) restoreBtn.addEventListener('click', () => setMinimized(false));
    if (hdrBtn) {
      hdrBtn.addEventListener('click', () => {
        setMinimized(!dock.classList.contains('is-minimized'));
      });
    }
  }

  // =========================================================================
  // 5a. 14 Bespoke Playful Interactive Cutout Toys + Bottom-Left Toast
  // =========================================================================

  const cutoutToastEl = document.getElementById('cutout-toast');
  const cutoutToastText = document.getElementById('cutout-toast-text');
  const cutoutToastPhoto = document.getElementById('cutout-toast-photo');
  const cutoutToastMap = document.getElementById('cutout-toast-map');
  const cutoutToastClose = document.getElementById('cutout-toast-close');
  let activeToastCutout = null;
  let toastDismissTimer = null;

  function hideCutoutToast() {
    if (toastDismissTimer) {
      clearTimeout(toastDismissTimer);
      toastDismissTimer = null;
    }
    if (cutoutToastEl) cutoutToastEl.hidden = true;
  }

  function showCutoutToast(cutout) {
    if (!cutoutToastEl || !cutout) return;
    activeToastCutout = cutout;
    if (cutoutToastText) cutoutToastText.textContent = cutout.toast || cutout.title || '';
    if (cutoutToastMap) cutoutToastMap.hidden = !cutout.mapId;
    cutoutToastEl.hidden = false;
    if (toastDismissTimer) clearTimeout(toastDismissTimer);
    toastDismissTimer = setTimeout(hideCutoutToast, 4800);
  }

  if (cutoutToastPhoto) {
    cutoutToastPhoto.addEventListener('click', () => {
      const c = activeToastCutout;
      hideCutoutToast();
      if (c) openCutoutLightbox(c);
    });
  }
  if (cutoutToastMap) {
    cutoutToastMap.addEventListener('click', () => {
      const c = activeToastCutout;
      hideCutoutToast();
      if (c && c.mapId) jumpToMapPin(c.mapId);
    });
  }
  if (cutoutToastClose) cutoutToastClose.addEventListener('click', hideCutoutToast);

  function triggerAnimClass(el, cls, ms) {
    if (!el || prefersReduced) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), ms);
  }

  function spawnParticles(cx, cy, opts) {
    if (prefersReduced) return;
    const {
      glyphs,
      colors,
      count = 14,
      spreadX = 110,
      minY = -120,
      maxY = -40,
      sizeMin = 0.85,
      sizeMax = 1.4,
      durMs = 1350
    } = opts;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'cutout-particle';
      el.textContent = glyphs[i % glyphs.length];
      el.style.left = `${Math.round(cx + (Math.random() - 0.5) * 44)}px`;
      el.style.top = `${Math.round(cy + (Math.random() - 0.5) * 32)}px`;
      el.style.color = colors[i % colors.length];
      el.style.fontSize = `${(sizeMin + Math.random() * (sizeMax - sizeMin)).toFixed(2)}rem`;
      el.style.setProperty('--px', `${Math.round((Math.random() - 0.5) * spreadX * 2)}px`);
      el.style.setProperty('--py', `${Math.round(minY + Math.random() * (maxY - minY))}px`);
      el.style.setProperty('--prot', `${Math.round((Math.random() - 0.5) * 140)}deg`);
      el.style.setProperty('--pdur', `${((durMs + Math.random() * 350) / 1000).toFixed(2)}s`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), durMs + 420);
    }
  }

  function spawnSoapBubbles(cx, cy) {
    if (prefersReduced) return;
    for (let i = 0; i < 22; i++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cutout-bubble';
      b.setAttribute('aria-label', 'Pop soap bubble');
      const sz = 18 + Math.round(Math.random() * 28);
      b.style.width = `${sz}px`;
      b.style.height = `${sz}px`;
      b.style.left = `${Math.round(cx + (Math.random() - 0.5) * 180)}px`;
      b.style.top = `${Math.round(cy + (Math.random() - 0.5) * 50)}px`;
      b.style.setProperty('--bx', `${Math.round((Math.random() - 0.5) * 160)}px`);
      b.style.setProperty('--by', `${Math.round(-220 - Math.random() * 260)}px`);
      const dur = 2.6 + Math.random() * 1.8;
      b.style.setProperty('--bdur', `${dur.toFixed(2)}s`);
      b.addEventListener('click', (ev) => {
        ev.stopPropagation();
        playBubblePop();
        b.classList.add('is-popped');
        setTimeout(() => b.remove(), 220);
      });
      document.body.appendChild(b);
      setTimeout(() => b.remove(), Math.round(dur * 1000) + 120);
    }
  }

  function triggerCutoutToy(cutout, holderEl) {
    if (!cutout || !holderEl) return;
    if (cutout.id) {
      discoveredCutouts.add(cutout.id);
      saveStoredSet(CUTOUTS_KEY, discoveredCutouts);
      holderEl.classList.add('is-found');
    }

    const rect = holderEl.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.45;

    switch (cutout.id) {
      case 'cutout-klein':
        triggerAnimClass(holderEl, 'cutout-anim-klein', 1300);
        playIndieChord();
        spawnParticles(cx, cy, {
          glyphs: ['\u03C7=0', '\u221E', '\u222E', '\u2202'],
          colors: ['#F6D27A', '#FAF6EE', '#FF785A'],
          count: 14,
          spreadX: 110,
          minY: -120,
          maxY: 40
        });
        break;
      case 'cutout-byobw':
        spawnSoapBubbles(cx, cy);
        playBubblePop();
        break;
      case 'cutout-kite':
        triggerAnimClass(holderEl, 'cutout-anim-kite', 1550);
        spawnParticles(cx, cy, {
          glyphs: ['\u2726', '\u223F', '\u2727', '\u223C'],
          colors: ['#FAF6EE', '#DCEEFF', '#F6D27A'],
          count: 14,
          spreadX: 130,
          minY: -140,
          maxY: -20
        });
        break;
      case 'cutout-tickets':
        triggerAnimClass(holderEl, 'cutout-anim-tickets', 950);
        playIndieChord();
        spawnParticles(cx, cy, {
          glyphs: ['\u25B2', '\u25C6', '\u266A', '\u25B3'],
          colors: ['#C39BFF', '#9B6BFF', '#F6D27A', '#FAF6EE'],
          count: 16,
          spreadX: 120,
          minY: -130,
          maxY: 20
        });
        break;
      case 'cutout-dog':
        triggerAnimClass(holderEl, 'cutout-anim-dog', 1100);
        spawnParticles(cx, cy - 10, {
          glyphs: ['\u2605', '\u2606', '\u2726'],
          colors: ['#F6D27A', '#FFD97D', '#FAF6EE'],
          count: 14,
          spreadX: 100,
          minY: -125,
          maxY: -15
        });
        break;
      case 'cutout-wedding':
        playHarpArpeggio();
        spawnParticles(cx, cy, {
          glyphs: ['\u2726', '\u2727', '\u2729', '\u2022'],
          colors: ['#F4B8A8', '#F6D27A', '#F9DCE0', '#FAF6EE'],
          count: 20,
          spreadX: 140,
          minY: -140,
          maxY: 60,
          durMs: 1700
        });
        break;
      case 'cutout-valkyries':
        if (!prefersReduced) {
          const ball = document.createElement('div');
          ball.className = 'cutout-bball';
          ball.style.left = `${Math.round(cx - 50)}px`;
          ball.style.top = `${Math.round(cy - 10)}px`;
          ball.innerHTML =
            '<svg viewBox="0 0 36 36" width="34" height="34"><circle cx="18" cy="18" r="16" fill="#E67332" stroke="#181A1D" stroke-width="2"/><path d="M2 18h32M18 2v32M7 7c6 6 6 16 0 22M29 7c-6 6-6 16 0 22" fill="none" stroke="#181A1D" stroke-width="1.6"/></svg>';
          document.body.appendChild(ball);
          setTimeout(() => ball.remove(), 1200);
          spawnParticles(cx + 85, cy - 30, {
            glyphs: ['\u2726', '\u2605'],
            colors: ['#B89BFF', '#F6D27A'],
            count: 8,
            spreadX: 55,
            minY: -70,
            maxY: 10
          });
        }
        break;
      case 'cutout-chandelier':
        triggerAnimClass(holderEl, 'cutout-anim-chandelier', 1800);
        playOperaChord();
        spawnParticles(cx, cy - 20, {
          glyphs: ['\u2726', '\u2734', '\u2727', '\u2605'],
          colors: ['#F6D27A', '#FFF2C2', '#FAF6EE'],
          count: 16,
          spreadX: 120,
          minY: -140,
          maxY: 20,
          durMs: 1600
        });
        break;
      case 'cutout-skyspace':
        triggerAnimClass(holderEl, 'cutout-anim-skyspace', 3250);
        playOperaChord();
        break;
      case 'cutout-kolache':
        triggerAnimClass(holderEl, 'cutout-anim-kolache', 1550);
        if (!prefersReduced) {
          for (let i = 0; i < 8; i++) {
            const puff = document.createElement('span');
            puff.className = 'cutout-steam';
            puff.style.left = `${Math.round(cx + (Math.random() - 0.5) * 60)}px`;
            puff.style.top = `${Math.round(cy - 18)}px`;
            puff.style.setProperty('--sx1', `${Math.round((Math.random() - 0.5) * 34)}px`);
            puff.style.setProperty('--sx2', `${Math.round((Math.random() - 0.5) * 56)}px`);
            puff.style.animationDelay = `${(i * 0.14).toFixed(2)}s`;
            document.body.appendChild(puff);
            setTimeout(() => puff.remove(), 2200);
          }
        }
        break;
      case 'cutout-bucees':
        triggerAnimClass(holderEl, 'cutout-anim-bucees', 1000);
        playCarHorn();
        break;
      case 'cutout-pavement':
        triggerAnimClass(holderEl, 'cutout-anim-pavement', 2150);
        playPavementChord();
        break;
      case 'cutout-morro':
        if (!prefersReduced) {
          const mist = document.createElement('span');
          mist.className = 'cutout-mist';
          mist.style.left = `${Math.round(cx - 120)}px`;
          mist.style.top = `${Math.round(cy - 24)}px`;
          document.body.appendChild(mist);
          setTimeout(() => mist.remove(), 2200);
          spawnParticles(cx, cy - 36, {
            glyphs: ['\u2227', '\u2322'],
            colors: ['#181A1D', '#F6D27A'],
            count: 7,
            spreadX: 130,
            minY: -90,
            maxY: -25,
            durMs: 1800
          });
        }
        break;
      case 'cutout-telescope':
        spawnParticles(cx, cy - 16, {
          glyphs: ['\u2726', '\u2605', '\u2644', '\u2727', '\u22C6'],
          colors: ['#F6D27A', '#FAF6EE', '#A8C8FF', '#F4B8A8'],
          count: 18,
          spreadX: 135,
          minY: -140,
          maxY: 60,
          durMs: 1650
        });
        break;
      case 'cutout-pineapple':
        triggerAnimClass(holderEl, 'cutout-anim-pineapple', 1200);
        playIndieChord();
        spawnParticles(cx, cy - 12, {
          glyphs: ['\u25CB', '\u25E6', '\u2726', '\u00B0'],
          colors: ['#F6D27A', '#FFD97D', '#FFF0C2', '#FAF6EE'],
          count: 18,
          spreadX: 110,
          minY: -155,
          maxY: -35,
          durMs: 1550
        });
        break;
      case 'cutout-aloe':
        triggerAnimClass(holderEl, 'cutout-anim-aloe', 1550);
        spawnParticles(cx, cy, {
          glyphs: ['\u2726', '\u2727', '\u2736', '\u2022'],
          colors: ['#96E6A1', '#68C785', '#D9F7BE', '#FAF6EE'],
          count: 16,
          spreadX: 120,
          minY: -130,
          maxY: 25,
          durMs: 1500
        });
        break;
      case 'cutout-biscoff':
        triggerAnimClass(holderEl, 'cutout-anim-biscoff', 1000);
        playBubblePop();
        spawnParticles(cx, cy - 10, {
          glyphs: ['\u2726', '\u2605', '\u25C6', '\u2727'],
          colors: ['#E89B54', '#F6D27A', '#DF6B55', '#FAF6EE'],
          count: 16,
          spreadX: 115,
          minY: -130,
          maxY: 20,
          durMs: 1450
        });
        break;
      default:
        break;
    }

    showCutoutToast(cutout);
  }

  // =========================================================================
  // 5b. Interactive Obscure-Trivia Popover Card & Stamp Passport
  // =========================================================================

  const triviaDialog = document.getElementById('trivia-popover');
  const triviaSvgEl = document.getElementById('trivia-svg');
  const triviaTagEl = document.getElementById('trivia-tag');
  const triviaNumEl = document.getElementById('trivia-num');
  const triviaTitleEl = document.getElementById('trivia-title');
  const triviaFactEl = document.getElementById('trivia-fact');
  const triviaPuzzleEl = document.getElementById('trivia-puzzle');
  const triviaPuzzleQ = document.getElementById('trivia-puzzle-q');
  const triviaPuzzleBtn = document.getElementById('trivia-puzzle-btn');
  const triviaPuzzleA = document.getElementById('trivia-puzzle-a');
  const triviaToyEl = document.getElementById('trivia-toy');
  const triviaPassportBtn = document.getElementById('trivia-passport-btn');
  const triviaNextBtn = document.getElementById('trivia-next-btn');
  const triviaCloseBtn = document.getElementById('trivia-close-btn');
  const triviaCloseX = document.getElementById('trivia-close-x');

  let currentTriviaOverlay = null;

  function openTriviaCard(ov, triggerSound = false) {
    if (!triviaDialog || !ov) return;
    currentTriviaOverlay = ov;

    const wasFound = discoveredStamps.has(ov.id);
    const prevRank = getPassportRank(discoveredStamps.size);
    discoveredStamps.add(ov.id);
    const newRank = getPassportRank(discoveredStamps.size);
    const leveledUp = !wasFound && newRank !== prevRank;

    savePassport();
    syncPassportBadge();
    if (triggerSound) {
      playStampSound(!wasFound, leveledUp);
    }
    document.querySelectorAll(`[data-stamp-id="${ov.id}"]`).forEach((el) => el.classList.add('is-discovered'));
    if (!grandmasterCelebrated && ALL_SVG_OVERLAYS.length > 0 && discoveredStamps.size >= ALL_SVG_OVERLAYS.length) {
      grandmasterCelebrated = true;
      spawnGoldenConfetti();
    }
    checkIouEasterEgg();

    if (triviaPassportBtn) {
      triviaPassportBtn.textContent = `Open Field Passport (\u2605 ${discoveredStamps.size} / ${ALL_SVG_OVERLAYS.length}) \u2197`;
    }

    const idx = ALL_SVG_OVERLAYS.findIndex((x) => x.id === ov.id);
    const data = SVG_TRIVIA_MAP[ov.id] || {
      tag: 'MEMORY',
      title: ov.label,
      fact: 'Tap See on Map to jump straight to this spot from 2026.'
    };

    if (triviaSvgEl) triviaSvgEl.innerHTML = ov.svg || '';
    if (triviaTagEl) triviaTagEl.textContent = data.tag || 'TRIVIA';
    if (triviaNumEl) triviaNumEl.textContent = `STAMP #${idx + 1} OF ${ALL_SVG_OVERLAYS.length}`;
    if (triviaTitleEl) triviaTitleEl.textContent = data.title || ov.label;
    if (triviaFactEl) triviaFactEl.textContent = data.fact || '';

    // Interactive Riddle
    if (triviaPuzzleEl && triviaPuzzleQ && triviaPuzzleA && triviaPuzzleBtn) {
      if (data.puzzle && data.puzzle.q) {
        triviaPuzzleEl.classList.remove('is-hidden');
        triviaPuzzleQ.textContent = data.puzzle.q;
        triviaPuzzleA.textContent = data.puzzle.a || '';
        triviaPuzzleA.classList.add('is-hidden');
        triviaPuzzleBtn.textContent = 'Reveal Answer';
      } else {
        triviaPuzzleEl.classList.add('is-hidden');
      }
    }

    // Interactive Micro-Toy (beatpad, vinyl, math-spark)
    if (triviaToyEl) {
      triviaToyEl.innerHTML = '';
      if (data.toy === 'beatpad') {
        triviaToyEl.classList.remove('is-hidden');
        triviaToyEl.innerHTML = '<p class="trivia-toy__label">MPC-3000 Micro-Beatpad</p><div class="mpc-grid"></div>';
        const grid = triviaToyEl.querySelector('.mpc-grid');
        [
          { k: 'kick', label: 'KICK' },
          { k: 'snare', label: 'SNARE' },
          { k: 'hat', label: 'HAT' },
          { k: 'chord', label: 'CHORD' }
        ].forEach((p) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'mpc-pad';
          b.textContent = p.label;
          b.addEventListener('click', () => {
            playMpcPad(p.k);
            b.classList.add('is-hit');
            setTimeout(() => b.classList.remove('is-hit'), 130);
          });
          grid.appendChild(b);
        });
      } else {
        triviaToyEl.classList.add('is-hidden');
      }
    }

    if (!triviaDialog.open) {
      triviaDialog.showModal();
      syncBodyModalLock();
    }
  }

  function openRandomTrivia() {
    if (!ALL_SVG_OVERLAYS.length) return;
    const unfound = ALL_SVG_OVERLAYS.filter((o) => !discoveredStamps.has(o.id));
    const pool = unfound.length > 0 ? unfound : ALL_SVG_OVERLAYS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openTriviaCard(pick, true);
  }

  if (triviaPuzzleBtn && triviaPuzzleA) {
    triviaPuzzleBtn.addEventListener('click', () => {
      const hidden = triviaPuzzleA.classList.toggle('is-hidden');
      triviaPuzzleBtn.textContent = hidden ? 'Reveal Answer' : 'Hide Answer';
      if (!hidden && currentTriviaOverlay && currentTriviaOverlay.id) {
        solvedRiddles.add(currentTriviaOverlay.id);
        saveStoredSet(RIDDLES_KEY, solvedRiddles);
      }
    });
  }
  if (triviaPassportBtn) {
    triviaPassportBtn.addEventListener('click', () => {
      const collectedId = currentTriviaOverlay && currentTriviaOverlay.id;
      if (triviaDialog && triviaDialog.open) triviaDialog.close();
      openPassportModal(collectedId || null);
    });
  }
  if (triviaNextBtn) triviaNextBtn.addEventListener('click', openRandomTrivia);
  if (triviaCloseBtn) triviaCloseBtn.addEventListener('click', () => triviaDialog.close());
  if (triviaCloseX) triviaCloseX.addEventListener('click', () => triviaDialog.close());
  if (triviaDialog) {
    triviaDialog.addEventListener('click', (e) => {
      if (e.target === triviaDialog) triviaDialog.close();
    });
    triviaDialog.addEventListener('close', syncBodyModalLock);
  }

  // =========================================================================
  // 5c. Full Collectible Field Passport Modal (#passport-dialog)
  // =========================================================================

  const passportDialog = document.getElementById('passport-dialog');
  const passportRankName = document.getElementById('passport-rank-name');
  const passportProgressBar = document.getElementById('passport-progressbar');
  const passportProgressFill = document.getElementById('passport-progress-fill');
  const passportProgressLabel = document.getElementById('passport-progress-label');
  const passportStatStamps = document.getElementById('passport-stat-stamps');
  const passportStatCutouts = document.getElementById('passport-stat-cutouts');
  const passportStatRiddles = document.getElementById('passport-stat-riddles');
  const passportStatJcard = document.getElementById('passport-stat-jcard');
  const passportIouBtn = document.getElementById('passport-iou-btn');
  const passportGrandmaster = document.getElementById('passport-grandmaster-note');
  const passportCategoriesEl = document.getElementById('passport-categories');
  const passportGridEl = document.getElementById('passport-grid');
  const passportSurpriseBtn = document.getElementById('passport-surprise-btn');
  const passportCloseBtn = document.getElementById('passport-close-btn');
  let activePassportCategory = 'ALL';

  function getStampTag(ov) {
    const d = SVG_TRIVIA_MAP[ov.id];
    return (d && d.tag) ? d.tag : 'MEMORY';
  }

  function renderPassportModal() {
    const totalStamps = ALL_SVG_OVERLAYS.length || 80;
    const foundCount = discoveredStamps.size;
    const totalRiddles = getTotalRiddles();
    const pct = Math.min(100, Math.round((foundCount / totalStamps) * 100));

    if (passportRankName) passportRankName.textContent = getPassportRank(foundCount);
    if (passportProgressBar) {
      passportProgressBar.setAttribute('aria-valuemax', String(totalStamps));
      passportProgressBar.setAttribute('aria-valuenow', String(foundCount));
    }
    if (passportProgressFill) passportProgressFill.style.width = `${pct}%`;
    if (passportProgressLabel) passportProgressLabel.textContent = `${foundCount} / ${totalStamps} stamps (${pct}%)`;
    if (passportStatStamps) passportStatStamps.textContent = `${foundCount} / ${totalStamps}`;
    if (passportStatCutouts) passportStatCutouts.textContent = `${discoveredCutouts.size} / ${TOTAL_CUTOUTS}`;
    if (passportStatRiddles) passportStatRiddles.textContent = `${solvedRiddles.size} / ${totalRiddles}`;
    if (passportStatJcard) passportStatJcard.textContent = jcardOpened ? '\u2713 Unfolded' : 'Locked';
    const iouUnlocked = totalStamps > 0 && foundCount >= totalStamps && jcardOpened;
    if (passportIouBtn) passportIouBtn.classList.toggle('is-hidden', !iouUnlocked);
    if (passportGrandmaster) {
      passportGrandmaster.classList.toggle('is-hidden', foundCount < totalStamps);
    }

    // Build category progress pills
    const catMap = new Map();
    ALL_SVG_OVERLAYS.forEach((ov) => {
      const tag = getStampTag(ov);
      const entry = catMap.get(tag) || { found: 0, total: 0 };
      entry.total++;
      if (discoveredStamps.has(ov.id)) entry.found++;
      catMap.set(tag, entry);
    });

    if (passportCategoriesEl) {
      const catFrag = document.createDocumentFragment();
      const makeCatPill = (key, label) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'passport-cat-pill' + (activePassportCategory === key ? ' is-selected' : '');
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', activePassportCategory === key ? 'true' : 'false');
        b.textContent = label;
        b.addEventListener('click', () => {
          activePassportCategory = key;
          renderPassportModal();
        });
        return b;
      };
      catFrag.appendChild(makeCatPill('ALL', `All (${foundCount}/${totalStamps})`));
      Array.from(catMap.entries())
        .sort((a, b) => b[1].total - a[1].total || a[0].localeCompare(b[0]))
        .forEach(([tag, stats]) => {
          catFrag.appendChild(makeCatPill(tag, `${tag} (${stats.found}/${stats.total})`));
        });
      passportCategoriesEl.innerHTML = '';
      passportCategoriesEl.appendChild(catFrag);
    }

    // Build 80-slot visual collectible stamp grid
    if (passportGridEl) {
      const gridFrag = document.createDocumentFragment();
      const list =
        activePassportCategory === 'ALL'
          ? ALL_SVG_OVERLAYS
          : ALL_SVG_OVERLAYS.filter((ov) => getStampTag(ov) === activePassportCategory);

      list.forEach((ov, idx) => {
        const isFound = discoveredStamps.has(ov.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.passportSlotId = ov.id;
        btn.className = `passport-slot ${isFound ? 'passport-slot--found' : 'passport-slot--unfound'}`;
        if (isFound) {
          btn.setAttribute('aria-label', `${ov.label}: open trivia card`);
          btn.innerHTML = `<span class="passport-slot__emblem" aria-hidden="true">${ov.svg}</span><span class="passport-slot__name">${ov.label}</span>`;
          btn.addEventListener('click', () => {
            if (passportDialog && passportDialog.open) passportDialog.close();
            openTriviaCard(ov, true);
          });
        } else {
          const ch = chaptersData.find((c) => c.id === ov.chapterId);
          const hint = ch ? ch.location : `Slot #${idx + 1}`;
          btn.setAttribute('aria-label', `Undiscovered stamp in ${hint}: jump to chapter`);
          btn.innerHTML = `<span class="passport-slot__emblem" aria-hidden="true">?</span><span class="passport-slot__name">??? &middot; ${hint}</span>`;
          btn.addEventListener('click', () => {
            if (passportDialog && passportDialog.open) passportDialog.close();
            const targetStamp = document.querySelector(`[data-stamp-id="${ov.id}"]`);
            const targetBand = document.getElementById(ov.chapterId);
            const scrollTarget = targetStamp || targetBand;
            if (scrollTarget) {
              scrollTarget.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
            }
            if (targetStamp) {
              targetStamp.classList.remove('is-spotlight');
              void targetStamp.offsetWidth;
              targetStamp.classList.add('is-spotlight');
              setTimeout(() => targetStamp.classList.remove('is-spotlight'), 3600);
            }
          });
        }
        gridFrag.appendChild(btn);
      });
      passportGridEl.innerHTML = '';
      passportGridEl.appendChild(gridFrag);
    }
  }

  function openPassportModal(highlightStampId = null) {
    if (!passportDialog) return;
    if (highlightStampId) activePassportCategory = 'ALL';
    renderPassportModal();
    if (!passportDialog.open) {
      passportDialog.showModal();
      syncBodyModalLock();
    }
    if (highlightStampId && passportGridEl) {
      requestAnimationFrame(() => {
        const slot = passportGridEl.querySelector(`[data-passport-slot-id="${highlightStampId}"]`);
        if (slot) {
          slot.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
          slot.classList.remove('is-just-collected');
          void slot.offsetWidth;
          slot.classList.add('is-just-collected');
          setTimeout(() => slot.classList.remove('is-just-collected'), 2500);
        }
      });
    }
  }

  if (passportIouBtn) {
    passportIouBtn.addEventListener('click', () => {
      if (passportDialog && passportDialog.open) passportDialog.close();
      openIouVoucher(false);
    });
  }
  if (passportSurpriseBtn) {
    passportSurpriseBtn.addEventListener('click', () => {
      if (passportDialog && passportDialog.open) passportDialog.close();
      openRandomTrivia();
    });
  }
  if (passportCloseBtn) passportCloseBtn.addEventListener('click', () => passportDialog.close());
  if (passportDialog) {
    passportDialog.addEventListener('click', (e) => {
      if (e.target === passportDialog) passportDialog.close();
    });
    passportDialog.addEventListener('close', syncBodyModalLock);
  }

  const passportBtn = document.getElementById('hdr-passport-btn');
  if (passportBtn) {
    passportBtn.addEventListener('click', openPassportModal);
  }

  // =========================================================================
  // 5d. Physical Risograph Fold-Out Bootleg Cassette J-Card (#cassette-dialog)
  // =========================================================================

  function initCassetteJCard() {
    const dlg = document.getElementById('cassette-dialog');
    const openBtn = document.getElementById('jcard-open-btn');
    const closeBtn = document.getElementById('jcard-close-btn');
    const foldBtn = document.getElementById('jcard-fold-btn');
    const sheet = document.getElementById('jcard-sheet');
    const shellBtn = document.getElementById('jcard-shell-btn');
    const data = window.CASSETTE_DATA;
    if (!dlg || !openBtn) return;

    const makeTrackItem = (t) => {
      const li = document.createElement('li');
      li.className = 'jcard-track';

      const top = document.createElement('div');
      top.className = 'jcard-track__top';

      const num = document.createElement('span');
      num.className = 'jcard-track__num';
      num.textContent = t.num || '';

      const title = document.createElement('span');
      title.className = 'jcard-track__title';
      title.innerHTML = `<strong>${t.artist || ''}</strong> &middot; <em>${t.track || ''}</em>`;

      const venue = document.createElement('span');
      venue.className = 'jcard-track__venue';
      venue.textContent = t.venue || '';

      top.append(num, title, venue);
      li.appendChild(top);

      if (t.note) {
        const note = document.createElement('p');
        note.className = 'jcard-track__note';
        note.textContent = t.note;
        li.appendChild(note);
      }

      if (typeof t.soundtrackIndex === 'number') {
        const playPill = document.createElement('button');
        playPill.type = 'button';
        playPill.className = 'jcard-play-pill';
        playPill.textContent = '\u25B6 Play on Deck';
        playPill.addEventListener('click', () => deckPlayIndex(t.soundtrackIndex));
        li.appendChild(playPill);
      }

      return li;
    };

    if (data) {
      const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el && val) el.textContent = val;
      };
      setTxt('jcard-toolbar-cat', `${data.catalogNo || 'AP-026'} \u00B7 FOLD-OUT J-CARD INSERT`);
      setTxt('jcard-spec', data.tapeSpec);
      setTxt('jcard-title', data.title);
      setTxt('jcard-subtitle', data.subtitle);
      setTxt('jcard-spine-cat', data.catalogNo || 'AP-026');
      setTxt('jcard-spine-text', `${data.title || 'ANDREW + PAIGE 2026'} \u00B7 ${data.label || 'PRECITA PARK PRESS'}`);
      setTxt('jcard-credits', data.credits);

      const coverImg = document.getElementById('jcard-cover-img');
      if (coverImg && data.coverPhoto) coverImg.src = data.coverPhoto;

      const sideAEl = document.getElementById('jcard-side-a');
      if (sideAEl && Array.isArray(data.sideA)) {
        sideAEl.innerHTML = '';
        data.sideA.forEach((t) => sideAEl.appendChild(makeTrackItem(t)));
      }

      const sideBEl = document.getElementById('jcard-side-b');
      if (sideBEl && Array.isArray(data.sideB)) {
        sideBEl.innerHTML = '';
        data.sideB.forEach((t) => sideBEl.appendChild(makeTrackItem(t)));
      }

      const bonusEl = document.getElementById('jcard-bonus');
      if (bonusEl && data.bonusTrack) {
        bonusEl.innerHTML = '<p class="jcard-bonus__kicker">Hidden Bonus Cut</p>';
        const ul = document.createElement('ul');
        ul.className = 'jcard-tracklist';
        ul.appendChild(makeTrackItem(data.bonusTrack));
        bonusEl.appendChild(ul);
      }
    }

    openBtn.addEventListener('click', () => {
      jcardOpened = true;
      saveStoredFlag(JCARD_KEY);
      if (sheet) sheet.classList.remove('is-folded');
      if (foldBtn) foldBtn.textContent = 'Fold J-Card';
      if (!dlg.open) {
        dlg.showModal();
        syncBodyModalLock();
      }
      checkIouEasterEgg();
    });

    if (foldBtn && sheet) {
      foldBtn.addEventListener('click', () => {
        const folded = sheet.classList.toggle('is-folded');
        foldBtn.textContent = folded ? 'Unfold J-Card' : 'Fold J-Card';
      });
    }

    if (shellBtn) {
      shellBtn.addEventListener('click', () => deckTogglePlay());
    }

    if (closeBtn) closeBtn.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close();
    });
    dlg.addEventListener('close', () => {
      syncBodyModalLock();
      checkIouEasterEgg();
    });
  }

  // =========================================================================
  // 5e. Secret Cliff Stoll Klein Bottle I.O.U. Easter Egg (#iou-dialog)
  // =========================================================================

  const iouDialog = document.getElementById('iou-dialog');
  const iouCloseBtn = document.getElementById('iou-close-btn');

  function openIouVoucher(celebrate = true) {
    if (!iouDialog) return;
    if (!iouDialog.open) {
      iouDialog.showModal();
      syncBodyModalLock();
    }
    if (celebrate) {
      spawnGoldenConfetti();
      playStampSound(true, true);
    }
  }

  function checkIouEasterEgg() {
    if (iouSeen) return;
    const total = ALL_SVG_OVERLAYS.length;
    if (total > 0 && discoveredStamps.size >= total && jcardOpened) {
      iouSeen = true;
      saveStoredFlag(IOU_SEEN_KEY);
      openIouVoucher(true);
    }
  }

  if (iouCloseBtn) iouCloseBtn.addEventListener('click', () => iouDialog.close());
  if (iouDialog) {
    iouDialog.addEventListener('click', (e) => {
      if (e.target === iouDialog) iouDialog.close();
    });
    iouDialog.addEventListener('close', syncBodyModalLock);
  }

  // Photorealistic Nano Banana 3 Traveling Cloud ("it's been a really rad year")
  function initWelcomeCloud() {
    const cloud = document.getElementById('welcome-cloud');
    if (!cloud) return;

    let dismissed = false;
    const dissolveCloud = () => {
      if (dismissed) return;
      dismissed = true;
      const audio = document.getElementById('bg-soundtrack');
      if (audio && audio.paused) {
        deckTogglePlay();
      }
      cloud.classList.add('is-drifting-away');
      setTimeout(() => cloud.remove(), prefersReduced ? 50 : 760);
    };

    cloud.addEventListener('click', dissolveCloud);
  }

  // Boot
  syncDynamicCounts();
  syncPassportBadge();
  initSpotifyDock();
  initWelcomeCloud();
  initCassetteJCard();
  renderCollageTapestry();
  initInlineMapSection();

  if (params.get('preview-iou') === '1') {
    openIouVoucher(true);
  }
})();
