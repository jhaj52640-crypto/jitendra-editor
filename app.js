/* ==========================================================================
   EDITING WITH JEETU — Interactive Screening Room Engine
   Zero external dependencies | Pure ES6+ | Real H.264 Masters
   ========================================================================== */

(() => {
  'use strict';

  const EMAIL = 'jhaj52640@gmail.com';

  // 100% visually verified, zero-watermark, H.264 (avc1) curated portfolio cuts
  const CUTS = [
    {
      id: 'vishvarupa-vfx',
      index: 0,
      file: 'Random 3.mp4',
      posterTime: 2.5,
      featuredWide: true,
      title: 'Vishvarupa — Cosmic VFX Cut',
      category: 'vfx',
      categoryLabel: 'VFX & Motion',
      format: '16:9 Cinema',
      resolution: '1920 × 1080',
      duration: '12s',
      timecode: '00:00:12:00',
      badge: 'Featured Widescreen',
      hot: true,
      description:
        'Deep-space galaxy compositing fused with mythological silhouette storytelling — layered starfield motion overlays, radiant solar halo glow, and glowing eye VFX framed in widescreen 1080p letterbox.',
      tags: ['Compositing', 'Galaxy Overlay', 'Glow VFX', 'Widescreen'],
    },
    {
      id: 'bog-recap',
      index: 1,
      file: 'event 2.mp4',
      posterTime: 11.2,
      title: 'BOG Beats — Festival Recap',
      category: 'events',
      categoryLabel: 'Events & Promos',
      format: '9:16 Vertical',
      resolution: '1080 × 1920',
      duration: '27s',
      timecode: '00:00:27:00',
      badge: 'Flagship Recap',
      hot: true,
      description:
        'High-energy festival recap featuring 4-quadrant split-screen montages, magenta and cyan concert haze, mirror-disco performer reveals, and beat-locked crowd transitions.',
      tags: ['Split-Screen', 'Concert Grade', 'Beat-Sync'],
    },
    {
      id: 'sua-sajan',
      index: 2,
      file: 'Cinematic.mp4',
      posterTime: 8.2,
      title: 'SUA × Sajan — Campus Film',
      category: 'campus',
      categoryLabel: 'Campus & Brand',
      format: '9:16 Vertical',
      resolution: '1080 × 1920',
      duration: '17s',
      timecode: '00:00:17:00',
      badge: 'Golden Hour',
      hot: false,
      description:
        'Warm golden-hour aerial campus film at Sharda University Agra — brushed metallic title treatment, dynamic push-in architecture shots, and radial zoom-blur whip transitions.',
      tags: ['Aerial Reveal', 'Warm Grade', 'Zoom Blur'],
    },
    {
      id: 'bog-cold-spark',
      index: 3,
      file: 'event 4.mp4',
      posterTime: 10.5,
      title: 'BOG Beats — Cold Spark Night',
      category: 'events',
      categoryLabel: 'Events & Promos',
      format: '9:16 Vertical',
      resolution: '1080 × 1920',
      duration: '17s',
      timecode: '00:00:17:00',
      badge: 'Event Hype',
      hot: false,
      description:
        'Three-panel animated hype opener slamming into magenta concert crowds, live camera viewfinder UI overlays, and explosive cold-spark pyrotechnic drops.',
      tags: ['3-Panel Intro', 'Viewfinder UI', 'SFX Drop'],
    },
    {
      id: 'bog-poster-drop',
      index: 4,
      file: 'event 7.mp4',
      posterTime: 8.5,
      title: 'BOG Beats — Poster Drop Promo',
      category: 'events',
      categoryLabel: 'Events & Promos',
      format: '9:16 Vertical',
      resolution: '1080 × 1920',
      duration: '21s',
      timecode: '00:00:21:00',
      badge: 'Launch Promo',
      hot: false,
      description:
        'Red neon kinetic hook ("You Not Ready") whipping into an animated cursor-click reveal and street poster slap for a full-day festival drop.',
      tags: ['Neon Hook', 'Motion Blur', 'Poster Reveal'],
    },
    {
      id: 'bog-teaser',
      index: 5,
      file: 'event 3.mp4',
      posterTime: 12.2,
      title: 'BOG Beats — Teaser Countdown',
      category: 'events',
      categoryLabel: 'Events & Promos',
      format: '9:16 Vertical',
      resolution: '1080 × 1920',
      duration: '14s',
      timecode: '00:00:14:00',
      badge: 'Teaser Cut',
      hot: false,
      description:
        'Razor-sharp hype teaser built on bold outlined/solid kinetic typography, tension-building dips to black, aerial crowd flashes, and a punchy "Coming Soon" impact outro.',
      tags: ['Kinetic Type', 'Flash Cuts', 'Tension Pacing'],
    },
    {
      id: 'colour-hunt',
      index: 6,
      file: 'Random 1.mp4',
      posterTime: 4.5,
      title: 'Colour Hunt — Campus Reel',
      category: 'campus',
      categoryLabel: 'Campus & Brand',
      format: '9:16 Vertical',
      resolution: '1080 × 1920',
      duration: '19s',
      timecode: '00:00:19:00',
      badge: 'Lifestyle Edit',
      hot: false,
      description:
        'Playful Sharda University Agra lifestyle reel featuring custom brush typography, color-coded 4-split montages (Blue, Pink, Black, Green), cross-dissolves, and cutout sticker pops.',
      tags: ['Color Montage', 'Cutouts', 'Brush Type'],
    },
    {
      id: 'slowly-realising',
      index: 7,
      file: 'cinematic 2.mp4',
      posterTime: 5.0,
      title: 'Slowly Realising — Night Poetry',
      category: 'lyric',
      categoryLabel: 'Lyric & Story',
      format: '9:16 Vertical',
      resolution: '1080 × 1920',
      duration: '16s',
      timecode: '00:00:16:00',
      badge: 'Moody Film',
      hot: false,
      description:
        'Red vertical film-burn streak opener melting into rain-slicked night streetlamp foliage, soft atmospheric halation, and understated lowercase lyric pacing.',
      tags: ['Film Burn', 'Halation', 'Lyric Mood'],
    },
    {
      id: 'tu-bhi-kabhi',
      index: 8,
      file: 'cinematic 5.mp4',
      posterTime: 5.5,
      title: 'Tu Bhi Kabhi — Sketch Lyric',
      category: 'lyric',
      categoryLabel: 'Lyric & Story',
      format: '9:16 Vertical',
      resolution: '1080 × 1920',
      duration: '13s',
      timecode: '00:00:13:00',
      badge: 'Analog Lyric',
      hot: false,
      description:
        'Warm crimson dusk hook transitioning into textured charcoal sketch lyric storytelling with analog film scratches and bilingual Hindi/English typographic hierarchy.',
      tags: ['Film Scratch', 'Bilingual Type', 'Story Cut'],
    },
  ];

  const HERO_REELS = [
    { cutIndex: 1, cat: 'Events & Promos', title: 'BOG Beats — Festival Recap', tc: '00:27 · 9:16' },
    { cutIndex: 2, cat: 'Campus & Brand', title: 'SUA × Sajan — Campus Film', tc: '00:17 · 9:16' },
    { cutIndex: 3, cat: 'Events & Promos', title: 'BOG Beats — Cold Spark Night', tc: '00:17 · 9:16' },
  ];

  const encodeFile = (name) => encodeURI(name);

  // ---------- Toast ----------
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2600);
  }

  // ---------- Preloader Slate Clap ----------
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloaderCount');
  const preloaderBar = document.getElementById('preloaderBar');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function finishPreloader() {
    preloader.classList.add('is-done');
    document.body.classList.add('is-ready');
  }

  if (prefersReduced) {
    finishPreloader();
  } else {
    let pct = 0;
    const step = () => {
      pct = Math.min(100, pct + Math.floor(Math.random() * 14) + 11);
      preloaderCount.textContent = String(pct).padStart(2, '0');
      preloaderBar.style.width = `${pct}%`;
      if (pct < 100) {
        setTimeout(step, 52);
      } else {
        setTimeout(finishPreloader, 180);
      }
    };
    setTimeout(step, 120);
    setTimeout(finishPreloader, 1600); // hard safety ceiling
  }

  // ---------- Custom Magnetic Cursor (desktop pointer only) ----------
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches && !prefersReduced;
  if (hasFinePointer) {
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    const label = document.getElementById('cursorLabel');
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;

    document.addEventListener('pointermove', (e) => {
      document.body.classList.add('has-custom-cursor');
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    });

    document.addEventListener('pointerleave', () => {
      document.body.classList.remove('has-custom-cursor');
    });

    const animateRing = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(animateRing);
    };
    animateRing();

    document.addEventListener('pointerover', (e) => {
      const target = e.target.closest('[data-cursor]');
      const link = e.target.closest('a, button');
      if (target) {
        label.textContent = target.dataset.cursor;
        ring.classList.add('is-active');
        ring.classList.remove('is-link');
      } else if (link) {
        ring.classList.remove('is-active');
        ring.classList.add('is-link');
      } else {
        ring.classList.remove('is-active', 'is-link');
      }
    });
  }

  // ---------- Navbar & Mobile Menu ----------
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  navToggle.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });

  mobileMenu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  // ---------- Scroll Reveal Observer ----------
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  // ---------- Hero Reel Switcher ----------
  const heroTabs = document.querySelectorAll('[data-hero-tab]');
  const heroVids = document.querySelectorAll('[data-hero-vid]');
  const heroBgs = document.querySelectorAll('[data-hero-bg]');
  const heroCatEl = document.getElementById('heroMonitorCat');
  const heroTitleEl = document.getElementById('heroMonitorTitle');
  const heroTCEl = document.getElementById('heroMonitorTC');
  let activeHero = 0;
  let heroTimer = null;

  function setHero(idx) {
    activeHero = idx;
    const info = HERO_REELS[idx];
    heroCatEl.textContent = info.cat;
    heroTitleEl.textContent = info.title;
    heroTCEl.textContent = info.tc;

    heroTabs.forEach((t, i) => {
      const on = i === idx;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });

    heroVids.forEach((v, i) => {
      const on = i === idx;
      v.classList.toggle('is-active', on);
      if (on) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });

    heroBgs.forEach((v, i) => {
      const on = i === idx;
      v.classList.toggle('is-active', on);
      if (on) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });

    clearInterval(heroTimer);
    if (!prefersReduced) {
      heroTimer = setInterval(() => setHero((activeHero + 1) % HERO_REELS.length), 8000);
    }
  }

  heroTabs.forEach((tab) => {
    tab.addEventListener('click', () => setHero(Number(tab.dataset.heroTab)));
  });

  document.getElementById('heroMonitorPlay').addEventListener('click', (e) => {
    e.stopPropagation();
    openTheater(HERO_REELS[activeHero].cutIndex);
  });

  document.getElementById('heroMonitorFrame').addEventListener('click', () => {
    openTheater(HERO_REELS[activeHero].cutIndex);
  });

  document.getElementById('watchShowreelBtn').addEventListener('click', () => {
    openTheater(HERO_REELS[activeHero].cutIndex);
  });

  setHero(0);

  // ---------- Render 8 Vertical Poster Cards ----------
  const workGrid = document.getElementById('workGrid');
  const verticalCuts = CUTS.filter((c) => !c.featuredWide);

  workGrid.innerHTML = verticalCuts
    .map(
      (cut, i) => `
      <article class="reel-card reveal" data-category="${cut.category}" data-index="${cut.index}" tabindex="0" role="button" aria-label="Watch ${cut.title}" data-cursor="WATCH" style="transition-delay:${(i % 4) * 55}ms">
        <div class="reel-media">
          <video src="${encodeFile(cut.file)}#t=${cut.posterTime}" data-src="${encodeFile(cut.file)}" muted loop playsinline preload="metadata"></video>
          <div class="reel-media-overlay" aria-hidden="true"></div>
          <div class="reel-top-hud">
            <span class="reel-badge ${cut.hot ? 'is-hot' : ''}">${cut.hot ? '&#9733; ' : ''}${cut.badge}</span>
            <span class="reel-badge">${String(cut.index + 1).padStart(2, '0')}</span>
          </div>
          <div class="reel-play-center" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.5L20 12L6 19.5V4.5Z"/></svg>
          </div>
          <span class="reel-preview-status"><i></i><span>Preview</span></span>
          <span class="reel-timecode">${cut.timecode}</span>
        </div>
        <div class="reel-body">
          <div class="reel-meta-line">
            <span>${cut.categoryLabel}</span>
            <span>${cut.duration}</span>
          </div>
          <h3 class="reel-title">${cut.title}</h3>
          <p class="reel-desc">${cut.description}</p>
          <div class="reel-tags">
            ${cut.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `
    )
    .join('');

  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

  // ---------- Hover Video Preview + Theater Trigger ----------
  const featuredWide = document.getElementById('featuredWide');

  function bindPreviewCard(card) {
    const vid = card.querySelector('video');
    const statusTxt = card.querySelector('.reel-preview-status span');
    const cutIndex = Number(card.dataset.index);

    const startPreview = () => {
      card.classList.add('is-playing');
      if (statusTxt) statusTxt.textContent = 'Playing';
      if (vid) vid.play().catch(() => {});
    };

    const stopPreview = () => {
      card.classList.remove('is-playing');
      if (statusTxt) statusTxt.textContent = card.id === 'featuredWide' ? 'Hover Preview' : 'Preview';
      if (vid) vid.pause();
    };

    card.addEventListener('pointerenter', startPreview);
    card.addEventListener('pointerleave', stopPreview);
    card.addEventListener('focus', startPreview);
    card.addEventListener('blur', stopPreview);

    card.addEventListener('click', () => openTheater(cutIndex));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openTheater(cutIndex);
      }
    });
  }

  bindPreviewCard(featuredWide);
  workGrid.querySelectorAll('.reel-card').forEach(bindPreviewCard);

  // ---------- Category Filtering ----------
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const filterCount = document.getElementById('filterCount');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });

      let visible = 0;
      const wideMatch = cat === 'all' || featuredWide.dataset.category === cat;
      featuredWide.classList.toggle('is-hidden', !wideMatch);
      if (wideMatch) visible++;

      workGrid.querySelectorAll('.reel-card').forEach((card) => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
          visible++;
        }
      });

      filterCount.textContent = `Showing ${String(visible).padStart(2, '0')} / 09 cuts`;
    });
  });

  // ---------- Color Grade Lab (Synced Before/After Split) ----------
  const compareRange = document.getElementById('compareRange');
  const compareBeforeLayer = document.getElementById('compareBeforeLayer');
  const compareDivider = document.getElementById('compareDivider');
  const compareVidBefore = document.getElementById('compareVideoBefore');
  const compareVidAfter = document.getElementById('compareVideoAfter');
  const gradeLook = document.getElementById('gradeLook');
  const gradeTemp = document.getElementById('gradeTemp');
  const gradeContrast = document.getElementById('gradeContrast');

  function updateCompare(val) {
    compareBeforeLayer.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
    compareDivider.style.left = `${val}%`;
  }

  compareRange.addEventListener('input', (e) => updateCompare(Number(e.target.value)));
  updateCompare(50);

  // Keep dual videos time-locked for seamless split comparison
  setInterval(() => {
    if (Math.abs(compareVidBefore.currentTime - compareVidAfter.currentTime) > 0.14) {
      compareVidBefore.currentTime = compareVidAfter.currentTime;
    }
  }, 600);

  document.querySelectorAll('[data-grade-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-grade-src]').forEach((b) => b.classList.toggle('is-active', b === btn));
      const src = btn.dataset.gradeSrc;
      compareVidAfter.src = src;
      compareVidBefore.src = src;
      compareVidAfter.play().catch(() => {});
      compareVidBefore.play().catch(() => {});
      gradeLook.textContent = btn.dataset.gradeLook;
      gradeTemp.textContent = btn.dataset.gradeTemp;
      gradeContrast.textContent = btn.dataset.gradeContrast;
    });
  });

  // ---------- Fullscreen Cinema Theater Modal ----------
  const theater = document.getElementById('theater');
  const theaterVideo = document.getElementById('theaterVideo');
  const theaterTitle = document.getElementById('theaterTitle');
  const theaterHeading = document.getElementById('theaterHeading');
  const theaterCounter = document.getElementById('theaterCounter');
  const theaterCat = document.getElementById('theaterCat');
  const theaterDesc = document.getElementById('theaterDesc');
  const theaterTags = document.getElementById('theaterTags');
  const specFormat = document.getElementById('specFormat');
  const specRes = document.getElementById('specRes');
  const specDur = document.getElementById('specDur');
  const ctrlPlay = document.getElementById('ctrlPlay');
  const ctrlScrub = document.getElementById('ctrlScrub');
  const ctrlCurrent = document.getElementById('ctrlCurrent');
  const ctrlDuration = document.getElementById('ctrlDuration');
  const ctrlMute = document.getElementById('ctrlMute');
  const ctrlSpeed = document.getElementById('ctrlSpeed');
  const ctrlFullscreen = document.getElementById('ctrlFullscreen');

  const PLAY_SVG = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5L13 8L4 13.5V2.5Z"/></svg>';
  const PAUSE_SVG = '<svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><rect x="3.5" y="2.5" width="3" height="11" rx="0.6"/><rect x="9.5" y="2.5" width="3" height="11" rx="0.6"/></svg>';
  const VOL_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
  const MUTE_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';

  const SPEEDS = [0.5, 1, 1.25, 1.5];
  let speedIdx = 1;
  let currentCutIdx = 0;

  function fmtTime(sec) {
    if (!Number.isFinite(sec)) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function loadCut(idx) {
    currentCutIdx = (idx + CUTS.length) % CUTS.length;
    const cut = CUTS[currentCutIdx];
    theaterCounter.textContent = `${String(currentCutIdx + 1).padStart(2, '0')} / ${String(CUTS.length).padStart(2, '0')}`;
    theaterTitle.textContent = cut.title;
    theaterHeading.textContent = cut.title;
    theaterCat.textContent = cut.categoryLabel;
    theaterDesc.textContent = cut.description;
    specFormat.textContent = cut.format;
    specRes.textContent = cut.resolution;
    specDur.textContent = cut.duration;
    theaterTags.innerHTML = cut.tags.map((t) => `<span class="tag">${t}</span>`).join('');

    theaterVideo.src = encodeFile(cut.file);
    theaterVideo.playbackRate = SPEEDS[speedIdx];
    theaterVideo.muted = false;
    ctrlMute.innerHTML = VOL_SVG;
    ctrlScrub.value = 0;
    ctrlCurrent.textContent = '00:00';
    ctrlDuration.textContent = cut.duration;

    theaterVideo.play().then(() => {
      ctrlPlay.innerHTML = PAUSE_SVG;
    }).catch(() => {
      // Autoplay with audio may be blocked; fallback to muted preview so frames still run
      theaterVideo.muted = true;
      ctrlMute.innerHTML = MUTE_SVG;
      theaterVideo.play().then(() => {
        ctrlPlay.innerHTML = PAUSE_SVG;
        showToast('Muted for autoplay — tap speaker for audio');
      }).catch(() => {
        ctrlPlay.innerHTML = PLAY_SVG;
      });
    });
  }

  function openTheater(idx) {
    document.body.classList.add('modal-open');
    theater.classList.add('is-open');
    theater.setAttribute('aria-hidden', 'false');
    // Pause background hero streams to free decoder resources
    heroVids.forEach((v) => v.pause());
    heroBgs.forEach((v) => v.pause());
    loadCut(idx);
  }

  function closeTheater() {
    theater.classList.remove('is-open');
    theater.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    theaterVideo.pause();
    theaterVideo.removeAttribute('src');
    theaterVideo.load();
    setHero(activeHero);
  }

  document.getElementById('theaterClose').addEventListener('click', closeTheater);
  document.getElementById('theaterPrev').addEventListener('click', () => loadCut(currentCutIdx - 1));
  document.getElementById('theaterNext').addEventListener('click', () => loadCut(currentCutIdx + 1));

  ctrlPlay.addEventListener('click', () => {
    if (theaterVideo.paused) {
      theaterVideo.play().catch(() => {});
      ctrlPlay.innerHTML = PAUSE_SVG;
    } else {
      theaterVideo.pause();
      ctrlPlay.innerHTML = PLAY_SVG;
    }
  });

  theaterVideo.addEventListener('click', () => ctrlPlay.click());

  theaterVideo.addEventListener('loadedmetadata', () => {
    ctrlDuration.textContent = fmtTime(theaterVideo.duration);
  });

  theaterVideo.addEventListener('timeupdate', () => {
    if (!theaterVideo.duration) return;
    ctrlScrub.value = String((theaterVideo.currentTime / theaterVideo.duration) * 100);
    ctrlCurrent.textContent = fmtTime(theaterVideo.currentTime);
  });

  ctrlScrub.addEventListener('input', () => {
    if (!theaterVideo.duration) return;
    theaterVideo.currentTime = (Number(ctrlScrub.value) / 100) * theaterVideo.duration;
  });

  ctrlMute.addEventListener('click', () => {
    theaterVideo.muted = !theaterVideo.muted;
    ctrlMute.innerHTML = theaterVideo.muted ? MUTE_SVG : VOL_SVG;
  });

  ctrlSpeed.addEventListener('click', () => {
    speedIdx = (speedIdx + 1) % SPEEDS.length;
    theaterVideo.playbackRate = SPEEDS[speedIdx];
    ctrlSpeed.textContent = `${SPEEDS[speedIdx]}x`;
  });

  ctrlFullscreen.addEventListener('click', () => {
    if (theaterVideo.requestFullscreen) {
      theaterVideo.requestFullscreen().catch(() => {});
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!theater.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeTheater();
    else if (e.key === 'ArrowRight') loadCut(currentCutIdx + 1);
    else if (e.key === 'ArrowLeft') loadCut(currentCutIdx - 1);
    else if (e.key === ' ') { e.preventDefault(); ctrlPlay.click(); }
    else if (e.key.toLowerCase() === 'm') ctrlMute.click();
  });

  // ---------- Scroll-Linked NLE Timeline Dock ----------
  const nlePlayhead = document.getElementById('nlePlayhead');
  const nleTimecode = document.getElementById('nleTimecode');
  const nleSection = document.getElementById('nleSection');
  const nleTracks = document.getElementById('nleTracks');
  const sections = [...document.querySelectorAll('[data-section]')];

  function updateScrollTimeline() {
    const scrollY = window.scrollY;
    navbar.classList.toggle('is-scrolled', scrollY > 40);

    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, scrollY / max));
    nlePlayhead.style.left = `${pct * 100}%`;

    // Map scroll depth across a symbolic 00:02:30:00 @ 24fps reel timeline
    const totalFrames = Math.round(pct * 150 * 24);
    const f = totalFrames % 24;
    const totalSec = Math.floor(totalFrames / 24);
    const s = totalSec % 60;
    const m = Math.floor(totalSec / 60);
    nleTimecode.textContent = `00:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;

    let current = sections[0];
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.45) {
        current = sec;
      }
    }
    if (current) nleSection.textContent = current.dataset.section;
  }

  window.addEventListener('scroll', updateScrollTimeline, { passive: true });
  window.addEventListener('resize', updateScrollTimeline, { passive: true });
  updateScrollTimeline();

  nleTracks.addEventListener('click', (e) => {
    const rect = nleTracks.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: ratio * max, behavior: 'smooth' });
  });

  // ---------- Contact Inquiry Builder & Copy Email ----------
  let selectedType = 'Event Promo / Teaser';
  document.querySelectorAll('.inquiry-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.inquiry-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      selectedType = chip.dataset.type;
    });
  });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(`Copied: ${EMAIL}`);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = EMAIL;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
      showToast(`Copied: ${EMAIL}`);
    }
  }

  document.getElementById('copyEmailBtn').addEventListener('click', copyEmail);
  document.getElementById('emailDisplayBtn').addEventListener('click', copyEmail);

  document.getElementById('sendInquiryBtn').addEventListener('click', () => {
    const brief = document.getElementById('briefInput').value.trim();
    const subject = encodeURIComponent(`Editing Inquiry — ${selectedType}`);
    const body = encodeURIComponent(
      `Hi Jitendra,\n\nI saw your portfolio (Editing With Jeetu) and would love to discuss a ${selectedType}.\n\n` +
      (brief ? `Project notes: ${brief}\n\n` : '') +
      `Looking forward to connecting!\n`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    showToast('Opening your email app with project brief…');
  });
})();
