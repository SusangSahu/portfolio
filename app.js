(() => {
  'use strict';

  /* =========================================================================
     DATA: TESTIMONIALS, I18N & ROUTE CONTENT
     ========================================================================= */
  const TESTIMONIALS = [
    {
      quote: '“Nico doesn’t just think in terms of designs or isolated features. He understands the exact feeling a brand should convey and finds creative and technical solutions to bring that feeling to life digitally.”',
      name: 'Robin & Laura',
      company: 'Peryton Film',
      avatar: 'https://cdn.prod.website-files.com/6ae9a4a42edcb9dfb2348cb1/6b0c64ad94811c9d992f1835_6b0c64933e4266c4b6130c79_robin-und-laura-avatar-neu-192w.webp',
      route: '/projekte/peryton-film'
    },
    {
      quote: '“Nico knows how to not only visualize ideas perfectly, but also give them that special spark that makes them truly unique.”',
      name: 'Lena Büttner',
      company: 'LB Dermetics GmbH',
      avatar: 'https://cdn.prod.website-files.com/6ae9a4a42edcb9dfb2348cb1/6af1b13f8ca6c6147280947e_6af1b02f57794649a3044d15_lena-dermetics-192w.webp',
      route: '/projekte/lb-dermetics'
    },
    {
      quote: '“He took two full hours at our practice to get a true sense of our atmosphere and our vision on-site.”',
      name: 'Christina & Heiko Kulik',
      company: 'Zahnzentrum Kulik & Kulik',
      avatar: 'https://cdn.prod.website-files.com/6ae9a4a42edcb9dfb2348cb1/6af1b13f8ca6c61472809493_6af1b0b3c089a2cd9f211c95_christina-und-heiko-kulik-avatar-288w.webp',
      route: '/projekte/zahnzentrum-kulik'
    },
    {
      quote: '“Nicolai has a great eye for detail and implements many thoughtful touches that make the website feel genuinely custom rather than a standard template.”',
      name: 'Alexander & Anna',
      company: 'DronEye Drone Service',
      avatar: 'https://cdn.prod.website-files.com/6ae9a4a42edcb9dfb2348cb1/6af1b13f8ca6c61472809487_6af1b0b12cd34a9f5518d0ec_alexander-und-anna-avatar-192w.webp',
      route: '/projekte/droneye'
    },
    {
      quote: '“Since I didn’t have a fixed picture of how the website should look at the start, I gave Nico full creative freedom. I couldn’t have imagined a better result!”',
      name: 'Thomas “Tommy” Böhme',
      company: 'Pro Basketball Player & Author',
      avatar: 'https://cdn.prod.website-files.com/6ae9a4a42edcb9dfb2348cb1/6af1b13f8ca6c614728094ad_6af1b0b58ca6c61472805794_thomas-tommy-boehme-avatar-231w.webp',
      route: '/projekte/barrierefrei-traeumen'
    },
    {
      quote: '“From initial concept to final result, we are thrilled by the reliable and creative execution. After multiple projects together, we can wholeheartedly recommend Nico and Laura :)”',
      name: 'Frank Voigt',
      company: 'Sons of Art GmbH',
      avatar: 'https://cdn.prod.website-files.com/6ae9a4a42edcb9dfb2348cb1/6af1b13f8ca6c6147280949c_6af1b0b42cd34a9f5518d28f_frank-voigt-avatar-192w.webp',
      route: '/projekte/sonsofart'
    }
  ];

  const I18N = {
    en: {
      menu: 'Menu',
      close: 'Close'
    }
  };

  let currentLang = 'en';
  let currentVoice = 0;

  /* =========================================================================
     HELPERS
     ========================================================================= */
  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (edge0, edge1, x) => {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  function sectionProgress(el) {
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return rect.top <= 0 ? 1 : 0;
    return clamp(-rect.top / scrollable, 0, 1);
  }

  /* =========================================================================
     AMBIENT EMERALD HAZE CANVASES
     ========================================================================= */
  function initHazeCanvas(canvasId, intensity = 1) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr * 0.5));
      canvas.height = Math.max(1, Math.floor(h * dpr * 0.5));
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const start = performance.now();
    function render(now) {
      const t = (now - start) * 0.00035;
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      const blobs = [
        { x: 0.35 + Math.sin(t) * 0.12, y: 0.65 + Math.cos(t * 0.8) * 0.1, r: 0.55, a: 0.15 * intensity },
        { x: 0.72 + Math.cos(t * 0.7) * 0.1, y: 0.38 + Math.sin(t * 0.9) * 0.12, r: 0.48, a: 0.11 * intensity }
      ];

      for (const b of blobs) {
        const cx = b.x * cw;
        const cy = b.y * ch;
        const rad = Math.max(cw, ch) * b.r;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, `rgba(92, 108, 138, ${b.a})`);
        g.addColorStop(0.5, `rgba(38, 46, 64, ${b.a * 0.48})`);
        g.addColorStop(1, 'rgba(11, 15, 16, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cw, ch);
      }
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  initHazeCanvas('ambient-haze', 1);
  initHazeCanvas('footer-haze', 1.5);

  /* =========================================================================
     DOM REFERENCES
     ========================================================================= */
  const ntLoader = document.getElementById('nt-loader');
  const ntLoaderNum = document.getElementById('nt-loader-num');
  const ntOdo = document.getElementById('nt-odo');
  const ntOdoH = document.getElementById('nt-odo-h');
  const ntOdoT = document.getElementById('nt-odo-t');
  const ntOdoU = document.getElementById('nt-odo-u');
  const header = document.getElementById('site-header');
  const headerBrand = document.querySelector('.header_brand');
  const logoCanvas = document.getElementById('logo3d');

  const heroSection = document.getElementById('hero');
  const reelSection = document.getElementById('reel');
  const claimSection = document.getElementById('claim');
  const casesSection = document.getElementById('cases');
  const wallSection = document.getElementById('wall');
  const servicesSection = document.getElementById('services');
  const jurySection = document.getElementById('awards');
  const footerSection = document.querySelector('.footer_component');

  const heroReelAnchor = document.getElementById('hero-reel-anchor');
  const reelVideoSlot = document.getElementById('reel-video-slot');
  const heroReelWrap = document.getElementById('hero-reel-wrap');
  const heroReelCard = document.getElementById('hero-reel-card');

  const homeCurtain = document.getElementById('home-curtain');
  const casesTrack = document.getElementById('cases-track');
  const wallTiles = [...document.querySelectorAll('.home-wall_tile')];
  const wallOutro = document.getElementById('wall-outro');
  const serviceCards = [...document.querySelectorAll('.home-services_card')];
  const juryBadges = [...document.querySelectorAll('.home-jury_badge:not(.is-dot)')];

  /* =========================================================================
     3D LOGO CHOREOGRAPHY STATE (CONTINUOUS SPRING + CURSOR + SCROLL PHYSICS)
     ========================================================================= */
  let loaderActive = Boolean(ntLoader);
  let loaderExiting = false;
  let loaderExitProgress = 0;
  let loaderExitStart = 0;
  let loaderStartTime = performance.now();
  let loaderPct = 0;
  let headerHover = false;
  let spinImpulse = 0;

  if (loaderActive) {
    document.documentElement.classList.add('nt-loading');
  }

  let mouseNormX = 0; // -1..1
  let mouseNormY = 0; // -1..1
  let smoothMouseX = 0;
  let smoothMouseY = 0;

  let lastScrollY = window.scrollY;
  let scrollVel = 0;

  const logoTarget = {
    x: 0,
    y: 0,
    scale: loaderActive ? 0.72 : 0.42,
    rotX: loaderActive ? 0.42 : 0,
    rotY: loaderActive ? -Math.PI : 0,
    rotZ: loaderActive ? -0.22 : 0,
    inkDark: 1,
    alpha: loaderActive ? 0 : 1,
    reveal: loaderActive ? -0.18 : 2.0,
    docked: false,
    blur: 0
  };

  const logoCur = {
    x: 0,
    y: 0,
    scale: loaderActive ? 0.72 : 0.42,
    rotX: loaderActive ? 0.42 : 0.08,
    rotY: loaderActive ? -Math.PI : -0.65,
    rotZ: loaderActive ? -0.22 : -0.15,
    inkDark: 1,
    alpha: loaderActive ? 0 : 1,
    reveal: loaderActive ? -0.18 : 2.0,
    blur: 0
  };

  function getHeaderDockPose() {
    if (!headerBrand) {
      return { x: -0.9, y: 0.88, scale: 0.048 };
    }
    const r = headerBrand.getBoundingClientRect();
    const vw = window.innerWidth || 1440;
    const vh = window.innerHeight || 900;
    const cx = r.left + r.width * 0.5;
    const cy = r.top + r.height * 0.5;
    return {
      x: (cx / vw) * 2 - 1,
      y: 1 - (cy / vh) * 2,
      scale: (r.height / vh) * 1.06
    };
  }

  if (headerBrand) {
    headerBrand.addEventListener('mouseenter', () => {
      headerHover = true;
    });
    headerBrand.addEventListener('mouseleave', () => {
      headerHover = false;
    });
    headerBrand.addEventListener('click', () => {
      spinImpulse += Math.PI * 2;
    });
  }

  /* =========================================================================
     STUDIO NAMMA HERO TEXT REVEAL (SUSANG SAHU -> BOTTOM PARAGRAPH)
     ========================================================================= */
  const heroTitleEl = document.getElementById('hh-title');
  const heroChars = [];
  const heroLines = [...document.querySelectorAll('#sa-hero-statement .sa-line')];

  if (heroTitleEl) {
    const words = heroTitleEl.textContent.trim().split(/\s+/);
    heroTitleEl.textContent = '';
    words.forEach((word, wi) => {
      const wordMask = document.createElement('span');
      wordMask.className = 'sa-word-mask';
      for (const ch of word) {
        const span = document.createElement('span');
        span.className = 'sa-char';
        span.textContent = ch;
        wordMask.appendChild(span);
        heroChars.push(span);
      }
      heroTitleEl.appendChild(wordMask);
      if (wi < words.length - 1) {
        heroTitleEl.appendChild(document.createTextNode(' '));
      }
    });
  }

  let heroRevealed = false;
  function triggerHeroReveal() {
    if (heroRevealed) return;
    heroRevealed = true;

    const easePower4 = 'cubic-bezier(0.16, 1, 0.3, 1)';
    const charStagger = 27;
    const charDuration = 1500;

    // 1. Animate "SUSANG SAHU" character-by-character from bottom
    heroChars.forEach((ch, idx) => {
      ch.animate(
        [
          { transform: 'translate3d(0, 150%, 0)' },
          { transform: 'translate3d(0, 0%, 0)' }
        ],
        {
          duration: charDuration,
          delay: idx * charStagger,
          easing: easePower4,
          fill: 'forwards'
        }
      );
    });

    // 2. Animate bottom paragraph line-by-line after "SUSANG SAHU" finishes appearing
    const paragraphStartDelay = Math.max(950, heroChars.length * charStagger + 700);
    heroLines.forEach((line, idx) => {
      line.animate(
        [
          { transform: 'translate3d(0, 150%, 0)' },
          { transform: 'translate3d(0, 0%, 0)' }
        ],
        {
          duration: 1100,
          delay: paragraphStartDelay + idx * 120,
          easing: easePower4,
          fill: 'forwards'
        }
      );
    });
  }

  /* =========================================================================
     LOADER: BIG 3D LOGO AT TOP + BOTTOM CINEMATIC ODOMETER COUNTER
     ========================================================================= */
  function runNtLoader() {
    if (!ntLoader || !ntLoaderNum || !ntOdoH || !ntOdoT || !ntOdoU) {
      loaderActive = false;
      document.documentElement.classList.remove('nt-loading');
      triggerHeroReveal();
      return;
    }

    const hTrack = ntOdoH.querySelector('.nt-odo-track');
    const tTrack = ntOdoT.querySelector('.nt-odo-track');
    const uTrack = ntOdoU.querySelector('.nt-odo-track');

    const REVEAL_MS = 1900;       // Phase 1: full-screen 3D forge & light-sweep reveal
    const HOLD_FULL_MS = 450;     // Phase 2: hold full-screen logo dead center
    const MOVE_UP_MS = 900;       // Phase 3: shrink to half-screen & glide to upper half
    const COUNT_DELAY = REVEAL_MS + HOLD_FULL_MS + MOVE_UP_MS; // Phase 4: start loading in lower half
    const DURATION = 2100;
    const HOLD_AT_100 = 320;
    const OUT_MS = 700;

    // Smooth quintic ease-in-out for a refined acceleration + silky lock into 100%
    const easeInOutQuint = (t) =>
      t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

    function startSequence() {
      loaderStartTime = performance.now();
      let countStarted = false;
      let countT0 = 0;
      let prevVal = 0;

      function tickCount(now) {
        const raw = clamp((now - countT0) / DURATION, 0, 1);
        const p = easeInOutQuint(raw);
        loaderPct = p;
        const val = p * 100;
        const intVal = Math.min(100, Math.round(val));
        const speed = clamp(Math.abs(val - prevVal) * 0.9, 0, 1);
        prevVal = val;

        ntLoader.setAttribute('aria-valuenow', String(intVal));

        // 1. Odometer reels (units rolls twice, tens rolls once, hundreds slides in at 90%)
        const uOffset = (val / 100) * 20;
        const tOffset = (val / 100) * 10;
        const hReady = val >= 90;
        ntOdoH.classList.toggle('is-visible', hReady);
        if (hTrack) hTrack.style.transform = `translate3d(0, ${hReady ? -1 : 0}em, 0)`;
        if (tTrack) tTrack.style.transform = `translate3d(0, ${-tOffset.toFixed(4)}em, 0)`;
        if (uTrack) uTrack.style.transform = `translate3d(0, ${-uOffset.toFixed(4)}em, 0)`;

        // 2. Subtle velocity-based scale + vertical motion blur feel on the counter
        if (ntOdo) {
          const blurPx = (speed * 2.2).toFixed(2);
          const sc = (1 + speed * 0.035).toFixed(3);
          ntOdo.style.transform = `scale(${sc})`;
          ntOdo.style.filter = speed > 0.12 ? `blur(${blurPx}px)` : 'none';
        }

        if (raw < 1) {
          requestAnimationFrame(tickCount);
        } else {
          // Crisp settle on 100%
          if (hTrack) hTrack.style.transform = 'translate3d(0, -1em, 0)';
          if (tTrack) tTrack.style.transform = 'translate3d(0, -10em, 0)';
          if (uTrack) uTrack.style.transform = 'translate3d(0, -20em, 0)';
          if (ntOdo) {
            ntOdo.style.transform = 'scale(1)';
            ntOdo.style.filter = 'none';
          }
          ntLoaderNum.classList.add('is-complete');

          setTimeout(() => {
            loaderExiting = true;
            loaderExitStart = performance.now();
            ntLoader.classList.add('is-out');
            document.documentElement.classList.remove('nt-loading');
            setTimeout(triggerHeroReveal, 160);

            setTimeout(() => {
              loaderActive = false;
              ntLoader.remove();
            }, OUT_MS + 180);
          }, HOLD_AT_100);
        }
      }

      // Wait until the full-screen logo reveal + shrink/move-to-upper-half finishes
      // before revealing the counter and starting the loading sequence in the lower half.
      function waitForLogoMove(now) {
        if (!countStarted && now - loaderStartTime >= COUNT_DELAY) {
          countStarted = true;
          countT0 = now;
          ntLoaderNum.classList.add('is-on');
          requestAnimationFrame(tickCount);
          return;
        }
        requestAnimationFrame(waitForLogoMove);
      }

      requestAnimationFrame(waitForLogoMove);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startSequence);
    } else {
      startSequence();
    }
  }

  runNtLoader();

  /* =========================================================================
     WEBGL EXTRUDED 3D W-BOLT RENDERER
     ========================================================================= */
  function initLogo3D() {
    if (!logoCanvas) return;
    const gl = logoCanvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) return;

    document.documentElement.classList.add('has-logo3d');

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      logoCanvas.width = Math.floor(window.innerWidth * dpr);
      logoCanvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, logoCanvas.width, logoCanvas.height);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const toN = (x, y) => [(x - 25.3) / 25.3, -(y - 25.3) / 25.3];
    const positions = [];
    const normals = [];
    const faceTypes = []; // 1 = front/back, 0 = extruded side wall

    function pushTri(a, b, c, nx, ny, nz, faceType) {
      positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
      faceTypes.push(faceType, faceType, faceType);
    }

    function extrudePolygon(pts2d, depth) {
      const hz = depth * 0.5;
      const area2 = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);

      let signedArea = 0;
      for (let i = 0; i < pts2d.length; i++) {
        const a = pts2d[i];
        const b = pts2d[(i + 1) % pts2d.length];
        signedArea += a[0] * b[1] - b[0] * a[1];
      }
      const poly = signedArea < 0 ? [...pts2d].reverse() : [...pts2d];

      const pointInTri = (p, a, b, c) =>
        area2(a, b, p) >= 0 && area2(b, c, p) >= 0 && area2(c, a, p) >= 0;

      const remaining = poly.map((_, i) => i);
      const tris = [];
      let guard = 0;
      while (remaining.length > 3 && guard++ < 500) {
        let earFound = false;
        for (let i = 0; i < remaining.length; i++) {
          const i0 = remaining[(i - 1 + remaining.length) % remaining.length];
          const i1 = remaining[i];
          const i2 = remaining[(i + 1) % remaining.length];
          const a = poly[i0], b = poly[i1], c = poly[i2];
          if (area2(a, b, c) <= 1e-6) continue;
          let contains = false;
          for (let j = 0; j < remaining.length; j++) {
            const k = remaining[j];
            if (k === i0 || k === i1 || k === i2) continue;
            if (pointInTri(poly[k], a, b, c)) {
              contains = true;
              break;
            }
          }
          if (!contains) {
            tris.push([a, b, c]);
            remaining.splice(i, 1);
            earFound = true;
            break;
          }
        }
        if (!earFound) break;
      }
      if (remaining.length === 3) {
        tris.push([poly[remaining[0]], poly[remaining[1]], poly[remaining[2]]]);
      }

      for (const [a, b, c] of tris) {
        pushTri([a[0], a[1], hz], [b[0], b[1], hz], [c[0], c[1], hz], 0, 0, 1, 1);
        pushTri([a[0], a[1], -hz], [c[0], c[1], -hz], [b[0], b[1], -hz], 0, 0, -1, 1);
      }

      for (let i = 0; i < poly.length; i++) {
        const p1 = poly[i];
        const p2 = poly[(i + 1) % poly.length];
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        const len = Math.hypot(dx, dy) || 1;
        const nx = dy / len;
        const ny = -dx / len;
        pushTri([p1[0], p1[1], hz], [p1[0], p1[1], -hz], [p2[0], p2[1], -hz], nx, ny, 0, 0);
        pushTri([p1[0], p1[1], hz], [p2[0], p2[1], -hz], [p2[0], p2[1], hz], nx, ny, 0, 0);
      }
    }

    // Left shard
    extrudePolygon([
      toN(18.57, 28.29),
      toN(15.33, 38.58),
      toN(7.28, 22.99),
      toN(10.54, 12.06)
    ], 0.22);

    // Main lightning W bolt
    extrudePolygon([
      toN(25.83, 12.11),
      toN(32.50, 25.70),
      toN(45.91, 6.05),
      toN(32.43, 41.88),
      toN(26.46, 30.50),
      toN(13.88, 50.10)
    ], 0.22);

    // Split ring arcs matching exact SVG gaps
    function extrudeArc(startDeg, endDeg, rIn, rOut, segs, depth) {
      const hz = depth * 0.5;
      for (let i = 0; i < segs; i++) {
        const a1 = (lerp(startDeg, endDeg, i / segs) * Math.PI) / 180;
        const a2 = (lerp(startDeg, endDeg, (i + 1) / segs) * Math.PI) / 180;
        const p1 = [Math.cos(a1) * rOut, Math.sin(a1) * rOut];
        const p2 = [Math.cos(a2) * rOut, Math.sin(a2) * rOut];
        const p3 = [Math.cos(a2) * rIn, Math.sin(a2) * rIn];
        const p4 = [Math.cos(a1) * rIn, Math.sin(a1) * rIn];

        pushTri([p1[0], p1[1], hz], [p4[0], p4[1], hz], [p3[0], p3[1], hz], 0, 0, 1, 1);
        pushTri([p1[0], p1[1], hz], [p3[0], p3[1], hz], [p2[0], p2[1], hz], 0, 0, 1, 1);

        pushTri([p1[0], p1[1], -hz], [p3[0], p3[1], -hz], [p4[0], p4[1], -hz], 0, 0, -1, 1);
        pushTri([p1[0], p1[1], -hz], [p2[0], p2[1], -hz], [p3[0], p3[1], -hz], 0, 0, -1, 1);

        const ox = Math.cos((a1 + a2) * 0.5);
        const oy = Math.sin((a1 + a2) * 0.5);
        pushTri([p1[0], p1[1], hz], [p2[0], p2[1], -hz], [p1[0], p1[1], -hz], ox, oy, 0, 0);
        pushTri([p1[0], p1[1], hz], [p2[0], p2[1], hz], [p2[0], p2[1], -hz], ox, oy, 0, 0);
        pushTri([p4[0], p4[1], hz], [p4[0], p4[1], -hz], [p3[0], p3[1], -hz], -ox, -oy, 0, 0);
        pushTri([p4[0], p4[1], hz], [p3[0], p3[1], -hz], [p3[0], p3[1], hz], -ox, -oy, 0, 0);
      }
    }

    extrudeArc(42, 236, 0.848, 0.902, 56, 0.22);
    extrudeArc(249, 385, 0.848, 0.902, 56, 0.22);

    const vsSrc = `
      attribute vec3 aPos;
      attribute vec3 aNorm;
      attribute float aFace;
      uniform vec2 uAspect;
      uniform vec2 uOffset;
      uniform float uScale;
      uniform vec3 uRot;
      varying vec3 vNorm;
      varying float vFace;
      varying vec2 vLocalPos;
      void main() {
        float cz = cos(uRot.z), sz = sin(uRot.z);
        vec3 p0 = vec3(aPos.x * cz - aPos.y * sz, aPos.x * sz + aPos.y * cz, aPos.z);
        vec3 n0 = vec3(aNorm.x * cz - aNorm.y * sz, aNorm.x * sz + aNorm.y * cz, aNorm.z);

        float cy = cos(uRot.y), sy = sin(uRot.y);
        vec3 p1 = vec3(p0.x * cy + p0.z * sy, p0.y, -p0.x * sy + p0.z * cy);
        vec3 n1 = vec3(n0.x * cy + n0.z * sy, n0.y, -n0.x * sy + n0.z * cy);

        float cx = cos(uRot.x), sx = sin(uRot.x);
        vec3 p2 = vec3(p1.x, p1.y * cx - p1.z * sx, p1.y * sx + p1.z * cx);
        vec3 n2 = vec3(n1.x, n1.y * cx - n1.z * sx, n1.y * sx + n1.z * cx);

        vNorm = normalize(n2);
        vFace = aFace;
        vLocalPos = aPos.xy;
        float persp = 1.0 / (1.0 - p2.z * 0.28);
        vec2 screenPos = p2.xy * uScale * persp * uAspect + uOffset;
        gl_Position = vec4(screenPos, p2.z * 0.2, 1.0);
      }
    `;

    const fsSrc = `
      precision mediump float;
      varying vec3 vNorm;
      varying float vFace;
      varying vec2 vLocalPos;
      uniform vec3 uLightDir;
      uniform float uInkDark;
      uniform float uHover;
      uniform float uAlpha;
      uniform float uReveal;
      void main() {
        // Diagonal light-sweep reveal across the local geometry
        float diag = (vLocalPos.x * 0.72 + vLocalPos.y * 0.68) * 0.55 + 0.5;
        float edgeAlpha = 1.0 - smoothstep(uReveal - 0.14, uReveal, diag);
        if (edgeAlpha < 0.01) discard;

        vec3 n = normalize(vNorm);
        vec3 l = normalize(uLightDir);
        vec3 rimDir = normalize(vec3(-l.x * 0.7, -l.y * 0.5, 0.55));
        float diff = max(dot(n, l), 0.0);
        float rim = max(dot(n, rimDir), 0.0);
        vec3 halfV = normalize(l + vec3(0.0, 0.0, 1.0));
        float spec = pow(max(dot(n, halfV), 0.0), 18.0);

        // Light ceramic off-white (#eef0eb) vs Dark slate (#232e30)
        vec3 lightBase = vFace > 0.5 ? vec3(0.84, 0.85, 0.82) : vec3(0.60, 0.62, 0.59);
        vec3 lightCol = lightBase + vec3(0.14) * diff + vec3(0.10, 0.14, 0.11) * rim * 0.35 + vec3(0.14) * spec;

        vec3 darkBase = vFace > 0.5 ? vec3(0.13, 0.17, 0.18) : vec3(0.06, 0.08, 0.09);
        vec3 darkCol = darkBase + vec3(0.12) * diff + vec3(0.10, 0.15, 0.12) * rim * 0.25 + vec3(0.10) * spec;

        vec3 col = mix(lightCol, darkCol, uInkDark);
        // Sculptural metallic sweep glint riding the reveal edge
        float sheenBand = smoothstep(0.19, 0.0, abs(diag - (uReveal - 0.07)));
        float sheenFade = 1.0 - smoothstep(1.02, 1.24, uReveal);
        col += vec3(0.76, 0.80, 0.86) * sheenBand * sheenFade * 0.85;
        // Subtle emerald rim sheen on header hover
        col += vec3(0.10, 0.45, 0.26) * uHover * rim * 0.65;
        gl_FragColor = vec4(clamp(col, 0.0, 1.0), clamp(uAlpha * edgeAlpha, 0.0, 1.0));
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const bindAttr = (name, data, size) => {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };

    bindAttr('aPos', positions, 3);
    bindAttr('aNorm', normals, 3);
    bindAttr('aFace', faceTypes, 1);

    const uAspect = gl.getUniformLocation(prog, 'uAspect');
    const uOffset = gl.getUniformLocation(prog, 'uOffset');
    const uScale = gl.getUniformLocation(prog, 'uScale');
    const uRot = gl.getUniformLocation(prog, 'uRot');
    const uLightDir = gl.getUniformLocation(prog, 'uLightDir');
    const uInkDark = gl.getUniformLocation(prog, 'uInkDark');
    const uHover = gl.getUniformLocation(prog, 'uHover');
    const uAlpha = gl.getUniformLocation(prog, 'uAlpha');
    const uReveal = gl.getUniformLocation(prog, 'uReveal');

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const vertCount = positions.length / 3;
    let hoverVal = 0;

    function frame(now) {
      // Smooth cursor & scroll velocity damping
      smoothMouseX = lerp(smoothMouseX, mouseNormX, 0.08);
      smoothMouseY = lerp(smoothMouseY, mouseNormY, 0.08);
      scrollVel *= 0.88;
      spinImpulse = lerp(spinImpulse, 0, 0.08);
      hoverVal = lerp(hoverVal, headerHover ? 1 : 0, 0.12);

      // Update Preloader exit progress (720ms smooth cubic flight from upper half to header dock)
      if (loaderActive && loaderExiting) {
        const t = clamp((now - loaderExitStart) / 720, 0, 1);
        loaderExitProgress = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      // Compute active target pose from scroll sections + preloader
      computeLogoTargetPose(now);

      // During the preloader reveal, shrink/ascent, and dock flight, follow the exact
      // eased curve directly (no double-damping lag or mushy wobble).
      const directLoaderDrive = loaderActive && window.scrollY < 40;
      if (directLoaderDrive) {
        logoCur.x = logoTarget.x;
        logoCur.y = logoTarget.y;
        logoCur.scale = logoTarget.scale;
        logoCur.rotX = logoTarget.rotX;
        logoCur.rotY = logoTarget.rotY;
        logoCur.rotZ = logoTarget.rotZ;
        logoCur.inkDark = logoTarget.inkDark;
        logoCur.alpha = logoTarget.alpha;
        logoCur.reveal = logoTarget.reveal;
        logoCur.blur = 0;
      } else {
        // Spring-smooth current pose toward target
        const follow = 0.11;
        logoCur.x = lerp(logoCur.x, logoTarget.x, follow);
        logoCur.y = lerp(logoCur.y, logoTarget.y, follow);
        logoCur.scale = lerp(logoCur.scale, logoTarget.scale, follow);
        logoCur.rotX = lerp(logoCur.rotX, logoTarget.rotX, 0.1);
        logoCur.rotY = lerp(logoCur.rotY, logoTarget.rotY, 0.1);
        logoCur.rotZ = lerp(logoCur.rotZ, logoTarget.rotZ, 0.1);
        logoCur.inkDark = lerp(logoCur.inkDark, logoTarget.inkDark, 0.14);
        logoCur.alpha = lerp(logoCur.alpha, logoTarget.alpha ?? 1, 0.18);
        logoCur.reveal = 2.0;
        logoCur.blur = lerp(logoCur.blur, logoTarget.blur, 0.12);
      }

      // Toggle header z-index class seamlessly when docked or preloading
      const isDockZ = logoTarget.docked || loaderActive;
      logoCanvas.classList.toggle('is-header-dock', isDockZ);
      logoCanvas.style.filter = logoCur.blur > 0.15 ? `blur(${logoCur.blur.toFixed(1)}px)` : 'none';

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      const aspect = logoCanvas.width / Math.max(1, logoCanvas.height);
      const elapsed = now - loaderStartTime;
      // Keep the full-screen reveal & ascent razor-clean; blend in living breath &
      // cursor tilt once the logo settles in the upper half during loading.
      const aliveMix = loaderActive
        ? clamp((elapsed - 3100) / 500, 0, 1) * (loaderExiting ? 1 - loaderExitProgress : 1)
        : 1;
      const idleBreathX = Math.sin(now * 0.0011) * 0.045 * aliveMix;
      const idleBreathY = Math.cos(now * 0.00085) * 0.065 * aliveMix;
      const cursorTiltScale = (logoTarget.docked ? 0.42 : 0.36) * aliveMix;

      gl.uniform2f(uAspect, 1 / aspect, 1);
      gl.uniform2f(uOffset, logoCur.x, logoCur.y);
      gl.uniform1f(uScale, logoCur.scale * (1 + hoverVal * 0.14));
      gl.uniform3f(
        uRot,
        logoCur.rotX + idleBreathX + smoothMouseY * cursorTiltScale + clamp(scrollVel * 0.0018, -0.25, 0.25),
        logoCur.rotY + idleBreathY + smoothMouseX * (cursorTiltScale * 1.25) + spinImpulse,
        logoCur.rotZ + clamp(scrollVel * 0.0012, -0.18, 0.18)
      );
      gl.uniform3f(uLightDir, -0.35 + smoothMouseX * 0.65, 0.55 - smoothMouseY * 0.55, 0.85);
      gl.uniform1f(uInkDark, logoCur.inkDark);
      gl.uniform1f(uHover, hoverVal);
      gl.uniform1f(uAlpha, logoCur.alpha);
      gl.uniform1f(uReveal, logoCur.reveal);

      gl.drawArrays(gl.TRIANGLES, 0, vertCount);
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* =========================================================================
     CHOREOGRAPHY MAP: ALL 8 LOGO POSES ACROSS THE PAGE
     ========================================================================= */
  let isLightHeaderGlobal = false;

  function computeLogoTargetPose(now) {
    const dock = getHeaderDockPose();
    const sy = window.scrollY;
    const vh = window.innerHeight || 900;
    const menuOpen = document.documentElement.classList.contains('menu-open');

    // Menu overlay open -> always cleanly docked in header in dark ink
    if (menuOpen) {
      logoTarget.x = dock.x;
      logoTarget.y = dock.y;
      logoTarget.scale = dock.scale;
      logoTarget.rotX = 0;
      logoTarget.rotY = 0;
      logoTarget.rotZ = 0;
      logoTarget.inkDark = 1;
      logoTarget.alpha = 1;
      logoTarget.reveal = 2.0;
      logoTarget.docked = true;
      logoTarget.blur = 0;
      return;
    }

    // Loader active: 4-phase choreography
    // 1) 0–1900ms: Full-screen 3D logo sweeps & turns dramatically into center screen
    // 2) 1900–2350ms: Brief hero hold at full screen
    // 3) 2350–3250ms: Shrinks to half-screen & rises smoothly into the upper half
    // 4) 3250ms+: Holds in upper half while odometer loads in lower half, then docks
    if (loaderActive && sy < 40) {
      const elapsed = Math.max(0, now - loaderStartTime);
      const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const easeInOutQuart = (t) =>
        t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
      const easeOutBackSoft = (t) => {
        const c1 = 0.9;
        const c3 = c1 + 1;
        return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
      };

      // Phase 1: Full-screen reveal (0 -> 1900ms)
      const pRevealRaw = clamp(elapsed / 1900, 0, 1);
      const pReveal = easeInOutCubic(pRevealRaw);
      const pTurn = easeOutExpo(pRevealRaw);
      const pPop = easeOutBackSoft(clamp(elapsed / 1500, 0, 1));
      const revealUniform = lerp(-0.18, 1.32, pReveal);
      const alphaT = easeOutCubic(clamp(elapsed / 420, 0, 1));

      // Phase 3: Shrink to half-screen & move to upper half (2350 -> 3250ms)
      const pMove = easeInOutQuart(clamp((elapsed - 2350) / 900, 0, 1));

      // Full-screen scale (~92% of viewport height) -> half-screen scale (~43% height)
      const fullScale = lerp(0.68, 0.96, pPop);
      const stageScale = lerp(fullScale, 0.46, pMove);
      const stageY = lerp(0.0, 0.28, pMove);
      // Dynamic forward pitch arc during ascent, leveling out cleanly on arrival
      const ascentTilt = Math.sin(pMove * Math.PI) * 0.22;
      const stageRotX = lerp(0.42, 0.0, pTurn) + ascentTilt;
      const stageRotY = lerp(-Math.PI, 0.0, pTurn);
      const stageRotZ = lerp(-0.22, 0.0, pTurn);

      const exitT = loaderExiting ? loaderExitProgress : 0;

      logoTarget.x = lerp(0, dock.x, exitT);
      logoTarget.y = lerp(stageY, dock.y, exitT);
      logoTarget.scale = lerp(stageScale, dock.scale, exitT);
      logoTarget.rotX = lerp(stageRotX, 0, exitT);
      logoTarget.rotY = lerp(stageRotY, 0, exitT);
      logoTarget.rotZ = lerp(stageRotZ, 0, exitT);
      logoTarget.inkDark = lerp(1, 0, exitT);
      logoTarget.alpha = loaderExiting ? 1 : alphaT;
      logoTarget.reveal = loaderExiting ? 2.0 : revealUniform;
      logoTarget.docked = true;
      logoTarget.blur = 0;
      return;
    }

    logoTarget.alpha = 1;
    logoTarget.reveal = 2.0;

    // Default: docked in top-left header
    let x = dock.x;
    let y = dock.y;
    let scale = dock.scale;
    let rotX = 0;
    let rotY = 0;
    let rotZ = 0;
    let inkDark = isLightHeaderGlobal ? 1 : 0;
    let docked = true;
    let blur = 0;

    const rRect = reelSection?.getBoundingClientRect();
    const cRect = claimSection?.getBoundingClientRect();
    const casesRect = casesSection?.getBoundingClientRect();
    const wRect = wallSection?.getBoundingClientRect();
    const sRect = servicesSection?.getBoundingClientRect();
    const jRect = jurySection?.getBoundingClientRect();
    const fRect = footerSection?.getBoundingClientRect();

    // Cursor magnetic offset when floating in stage
    const magX = smoothMouseX * 0.03;
    const magY = -smoothMouseY * 0.025;

    // 1. Showreel Stage: emerges behind/below the showreel video
    if (rRect && rRect.top < vh * 0.55 && cRect && cRect.top > vh * 0.45) {
      const tIn = smoothstep(vh * 0.55, vh * 0.05, rRect.top);
      x = lerp(dock.x, 0 + magX, tIn);
      y = lerp(dock.y, -0.22 + magY, tIn);
      scale = lerp(dock.scale, 0.46, tIn);
      rotY = lerp(0, 0.16, tIn);
      rotX = lerp(0, -0.06, tIn);
      docked = tIn < 0.25;
      blur = Math.sin(tIn * Math.PI) * 1.4;
    }

    // 2. Claim Stage ("home-claim"): sweeps to the right side facing headline
    if (cRect && cRect.top <= vh * 0.45 && casesRect && casesRect.top > vh * 0.45) {
      const tClaim = smoothstep(vh * 0.45, -vh * 0.1, cRect.top);
      const tCasesApproach = smoothstep(vh * 0.95, vh * 0.35, casesRect.top);
      x = lerp(0, 0.34, tClaim) + magX;
      y = lerp(-0.22, 0.02, tClaim) + magY;
      scale = lerp(0.46, 0.56, tClaim);
      rotY = lerp(0.16, -0.26, tClaim);
      rotX = lerp(-0.06, 0.04, tClaim);
      docked = false;
      blur = tCasesApproach * 1.8;

      if (tCasesApproach > 0.01) {
        x = lerp(x, dock.x, tCasesApproach);
        y = lerp(y, dock.y, tCasesApproach);
        scale = lerp(scale, dock.scale, tCasesApproach);
        rotY = lerp(rotY, 0, tCasesApproach);
        rotX = lerp(rotX, 0, tCasesApproach);
        if (tCasesApproach > 0.45) docked = true;
      }
    }

    // 3. Cases & Wall: docked in header; launches toward Services near end of Wall
    if (wRect && wRect.bottom < vh * 1.15 && sRect && sRect.top > vh * 0.2) {
      const wp = sectionProgress(wallSection);
      const tLaunch = smoothstep(0.84, 1.0, wp);
      if (tLaunch > 0.01) {
        x = lerp(dock.x, 0 + magX, tLaunch);
        y = lerp(dock.y, 0 + magY, tLaunch);
        scale = lerp(dock.scale, 0.52, tLaunch);
        rotY = lerp(0, 0.25, tLaunch);
        docked = tLaunch < 0.2;
      }
    }

    // 4. Services 3D Orbit: centered 3D centerpiece while 4 cards orbit around it
    if (sRect && sRect.top <= vh * 0.2 && sRect.bottom > vh * 0.15) {
      const sp = sectionProgress(servicesSection);
      x = 0 + magX;
      y = 0 + magY;
      scale = 0.52;
      rotY = (sp - 0.5) * 0.65;
      rotX = Math.sin(sp * Math.PI) * 0.08;
      docked = false;
    }

    // 5. Jury Awards ("home-jury") -> Testimonials ("home-voices") -> Footer Dock
    if (jRect && jRect.top <= vh * 0.45 && (!fRect || fRect.top > vh * 0.25)) {
      const jp = sectionProgress(jurySection);
      const tVoices = smoothstep(0.38, 0.54, jp);
      const tFooter = fRect ? smoothstep(vh * 0.9, vh * 0.3, fRect.top) : 0;

      // Phase A (Awards): huge centered 3D W-bolt
      // Phase B (Voices): slides smoothly left-center above "Unsere Kunden auch."
      x = lerp(0.02, -0.33, tVoices) + magX;
      y = lerp(0.06, 0.10, tVoices) + magY;
      scale = lerp(0.68, 0.52, tVoices);
      rotY = lerp(-0.14, 0.26, tVoices);
      rotX = lerp(0.04, 0.02, tVoices);
      docked = false;

      if (tFooter > 0.01) {
        x = lerp(x, dock.x, tFooter);
        y = lerp(y, dock.y, tFooter);
        scale = lerp(scale, dock.scale, tFooter);
        rotY = lerp(rotY, 0, tFooter);
        rotX = lerp(rotX, 0, tFooter);
        docked = tFooter > 0.68;
      }
    }

    logoTarget.x = x;
    logoTarget.y = y;
    logoTarget.scale = scale;
    logoTarget.rotX = rotX;
    logoTarget.rotY = rotY;
    logoTarget.rotZ = rotZ;
    logoTarget.inkDark = inkDark;
    logoTarget.docked = docked;
    logoTarget.blur = blur;
  }

  initLogo3D();

  /* =========================================================================
     INTERACTIVE MOUSE EFFECTS (MOBIUS PLAY CURSOR, JURY PARALLAX, CASE CURSOR)
     ========================================================================= */
  const caseCursor = document.getElementById('case-cursor');
  const mobiusVideoBox = document.getElementById('mobius-video-box');
  const mobiusPlayCursor = document.getElementById('mobius-play-cursor');
  const mobiusVideoModal = document.getElementById('mobius-video-modal');
  const mobiusModalVideo = document.getElementById('mobius-modal-video');
  let overCaseCard = false;
  let overMobiusBox = false;
  let targetPlayX = -999;
  let targetPlayY = -999;
  let curPlayX = -999;
  let curPlayY = -999;
  let curPlayScale = 0.6;
  let targetPlayScale = 0.6;

  function animatePlayCursor() {
    if (mobiusPlayCursor && (overMobiusBox || curPlayScale > 0.62)) {
      curPlayX = lerp(curPlayX, targetPlayX, 0.14);
      curPlayY = lerp(curPlayY, targetPlayY, 0.14);
      curPlayScale = lerp(curPlayScale, targetPlayScale, 0.18);
      mobiusPlayCursor.style.transform = `translate3d(${curPlayX.toFixed(2)}px, ${curPlayY.toFixed(2)}px, 0) translate(-50%, -50%) scale(${curPlayScale.toFixed(3)})`;
    }
    requestAnimationFrame(animatePlayCursor);
  }
  if (mobiusPlayCursor) requestAnimationFrame(animatePlayCursor);

  window.addEventListener('mousemove', (e) => {
    mouseNormX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    mouseNormY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;

    // Subtle parallax on Jury award badges
    juryBadges.forEach((badge, idx) => {
      const depth = ((idx % 3) + 1) * 8;
      badge.style.transform = `translate3d(${(mouseNormX * depth).toFixed(1)}px, ${(mouseNormY * depth).toFixed(1)}px, 0)`;
    });

    if (caseCursor && overCaseCard) {
      caseCursor.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0) scale(1)`;
    }

    if (overMobiusBox) {
      targetPlayX = e.clientX;
      targetPlayY = e.clientY;
    }
  }, { passive: true });

  if (mobiusVideoBox && mobiusPlayCursor) {
    mobiusVideoBox.addEventListener('mouseenter', (e) => {
      overMobiusBox = true;
      targetPlayX = e.clientX;
      targetPlayY = e.clientY;
      curPlayX = e.clientX;
      curPlayY = e.clientY;
      targetPlayScale = 1;
      mobiusPlayCursor.classList.add('is-visible');
    });
    mobiusVideoBox.addEventListener('mouseleave', () => {
      overMobiusBox = false;
      targetPlayScale = 0.6;
      mobiusPlayCursor.classList.remove('is-visible');
    });
    mobiusVideoBox.addEventListener('click', () => {
      if (!mobiusVideoModal) return;
      mobiusVideoModal.classList.add('is-open');
      mobiusVideoModal.setAttribute('aria-hidden', 'false');
      if (mobiusModalVideo) {
        mobiusModalVideo.currentTime = 0;
        mobiusModalVideo.play().catch(() => {});
      }
    });
  }

  function closeMobiusModal() {
    if (!mobiusVideoModal) return;
    mobiusVideoModal.classList.remove('is-open');
    mobiusVideoModal.setAttribute('aria-hidden', 'true');
    if (mobiusModalVideo) mobiusModalVideo.pause();
  }

  document.querySelectorAll('[data-close-reel-modal]').forEach((el) => {
    el.addEventListener('click', closeMobiusModal);
  });

  document.querySelectorAll('.home-cases_card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      overCaseCard = true;
      if (caseCursor) caseCursor.classList.add('is-visible');
    });
    card.addEventListener('mouseleave', () => {
      overCaseCard = false;
      if (caseCursor) caseCursor.classList.remove('is-visible');
    });
  });

  /* =========================================================================
     HEADER, MENU OVERLAY & LANGUAGE SWITCHER
     ========================================================================= */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menuOverlay = document.getElementById('menu-overlay');
  const menuLabel = document.querySelector('.header_menu-label');

  function setMenuOpen(open) {
    document.documentElement.classList.toggle('menu-open', open);
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
    if (menuOverlay) menuOverlay.setAttribute('aria-hidden', String(!open));
    if (menuLabel) {
      menuLabel.textContent = open ? I18N[currentLang].close : I18N[currentLang].menu;
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = document.documentElement.classList.contains('menu-open');
      setMenuOpen(!isOpen);
    });
  }

  document.querySelectorAll('.lang_btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (!I18N[lang]) return;
      currentLang = lang;
      document.documentElement.lang = lang;
      document.querySelectorAll('.lang_btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.lang === lang);
      });
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (I18N[lang][key] !== undefined) {
          el.innerHTML = I18N[lang][key];
        }
      });
      if (menuLabel) {
        const isOpen = document.documentElement.classList.contains('menu-open');
        menuLabel.textContent = isOpen ? I18N[lang].close : I18N[lang].menu;
      }
    });
  });

  /* =========================================================================
     SCROLL CHOREOGRAPHY (REEL FLIP, CASES WIPE/RAIL, WALL, SERVICES, JURY)
     ========================================================================= */
  let reelDockedInStage = false;

  const WALL_CURVES = [
    { x0: -48, y0: 42, x1: 42, y1: -44, r0: -14, r1: 8 },
    { x0: 46, y0: 40, x1: -44, y1: -38, r0: 12, r1: -10 },
    { x0: -52, y0: -34, x1: 48, y1: 34, r0: 10, r1: -12 },
    { x0: 50, y0: -32, x1: -48, y1: 38, r0: -12, r1: 14 },
    { x0: -32, y0: 54, x1: 28, y1: -50, r0: 8, r1: -8 },
    { x0: 32, y0: 50, x1: -28, y1: -48, r0: -10, r1: 10 },
    { x0: 54, y0: 12, x1: -54, y1: -16, r0: 9, r1: -11 },
    { x0: -54, y0: 10, x1: 54, y1: -14, r0: -9, r1: 11 }
  ];

  function updateOnScroll() {
    const sy = window.scrollY;
    scrollVel = clamp(sy - lastScrollY, -140, 140);
    lastScrollY = sy;

    const vh = window.innerHeight;
    const vw = window.innerWidth;

    // 1. Header past-hero state
    if (header && heroSection) {
      header.classList.toggle('is-past-hero', sy > heroSection.offsetHeight * 0.55);
    }

    // 2. Keep header dark ink over the white Mobius Playreel stage
    let isLightHeader = false;
    const reelStage = document.querySelector('.mobius-reel_stage');
    if (reelStage) {
      const rs = reelStage.getBoundingClientRect();
      if (rs.top <= 60 && rs.bottom >= 60) {
        isLightHeader = true;
      }
    }

    // 3. Cases Curtain Wipe-In (from right), Horizontal Rail, & Wipe-Out (to left)
    if (casesSection && homeCurtain && casesTrack) {
      const p = sectionProgress(casesSection);
      let curtainX = 0;
      if (p < 0.22) {
        curtainX = (1 - easeOutCubic(p / 0.22)) * 106;
      } else if (p > 0.84) {
        curtainX = -easeOutCubic((p - 0.84) / 0.16) * 108;
      }
      homeCurtain.style.setProperty('--curtain-x', `${curtainX}%`);

      const slideP = clamp((p - 0.22) / 0.62, 0, 1);
      const maxTranslate = Math.max(0, casesTrack.scrollWidth - vw + 80);
      casesTrack.style.transform = `translate3d(${-slideP * maxTranslate}px, 0, 0)`;

      const casesRect = casesSection.getBoundingClientRect();
      if (casesRect.top <= 40 && casesRect.bottom >= 80 && curtainX > -55 && curtainX < 55) {
        isLightHeader = true;
      }
    }
    isLightHeaderGlobal = isLightHeader;
    document.documentElement.classList.toggle('home-head-light', isLightHeader);

    // 4. Swirling Portfolio Wall
    if (wallSection) {
      const p = sectionProgress(wallSection);
      wallTiles.forEach((tile, i) => {
        const delay = i * 0.065;
        const localP = clamp((p - delay) / 0.55, 0, 1);
        const c = WALL_CURVES[i % WALL_CURVES.length];
        const x = lerp(c.x0, c.x1, localP);
        const y = lerp(c.y0, c.y1, localP) + Math.sin(localP * Math.PI) * -10;
        const r = lerp(c.r0, c.r1, localP);
        const sc = lerp(0.75, 1.08, Math.sin(localP * Math.PI));
        const op = localP <= 0 || localP >= 1 ? 0 : Math.sin(localP * Math.PI) * 1.15;
        tile.style.opacity = clamp(op, 0, 1);
        tile.style.transform = `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, 0) rotate(${r}deg) scale(${sc})`;
      });

      if (wallOutro) {
        const outP = clamp((p - 0.72) / 0.22, 0, 1);
        wallOutro.style.opacity = outP;
        wallOutro.style.transform = `translateY(${(1 - outP) * 24}px)`;
        wallOutro.style.pointerEvents = outP > 0.4 ? 'auto' : 'none';
      }
    }

    // 5. Services 3D Orbit (cards smoothly orbit around #logo3d at z-index 18)
    if (servicesSection) {
      const p = sectionProgress(servicesSection);
      const radiusX = Math.min(vw * 0.34, 490);
      const radiusY = Math.min(vh * 0.25, 220);

      serviceCards.forEach((card, i) => {
        const baseAngle = (i / 4) * Math.PI * 2 - Math.PI * 0.75;
        const angle = baseAngle + p * Math.PI * 1.35;
        const x = Math.cos(angle) * radiusX;
        const y = Math.sin(angle) * radiusY;
        const depth = Math.sin(angle); // -1 back .. +1 front
        const sc = lerp(0.86, 1.04, (depth + 1) * 0.5);
        const blur = depth < -0.2 ? Math.abs(depth + 0.2) * 3.5 : 0;
        const op = lerp(0.58, 1, (depth + 1) * 0.5);

        card.style.opacity = op;
        card.style.filter = blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : 'none';
        // Back half orbits behind #logo3d (z=18), front half orbits in front of #logo3d
        card.style.zIndex = depth >= 0 ? String(20 + Math.round(depth * 6)) : String(10 + Math.round((depth + 1) * 6));
        card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotateY(${(-Math.cos(angle) * 10).toFixed(1)}deg) scale(${sc.toFixed(3)})`;
      });
    }

    // 6. Jury Awards vs Testimonials Phase
    if (jurySection) {
      const p = sectionProgress(jurySection);
      jurySection.classList.toggle('is-voices-phase', p > 0.44);
    }
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  window.addEventListener('resize', updateOnScroll, { passive: true });
  updateOnScroll();

  /* =========================================================================
     TESTIMONIALS CAROUSEL
     ========================================================================= */
  const voiceQuote = document.getElementById('voice-quote');
  const voiceAvatar = document.getElementById('voice-avatar');
  const voiceName = document.getElementById('voice-name');
  const voiceCompany = document.getElementById('voice-company');
  const voiceLink = document.getElementById('voice-link');
  const voiceCounter = document.getElementById('voice-counter');
  const voicePrev = document.getElementById('voice-prev');
  const voiceNext = document.getElementById('voice-next');

  function renderVoice(idx) {
    currentVoice = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
    const item = TESTIMONIALS[currentVoice];
    if (voiceQuote) voiceQuote.textContent = item.quote;
    if (voiceAvatar) {
      voiceAvatar.src = item.avatar;
      voiceAvatar.alt = item.name;
    }
    if (voiceName) voiceName.textContent = item.name;
    if (voiceCompany) voiceCompany.textContent = item.company;
    if (voiceLink) {
      voiceLink.href = item.route;
      voiceLink.dataset.route = item.route;
    }
    if (voiceCounter) voiceCounter.textContent = `${currentVoice + 1} / ${TESTIMONIALS.length}`;
  }

  if (voicePrev) voicePrev.addEventListener('click', () => renderVoice(currentVoice - 1));
  if (voiceNext) voiceNext.addEventListener('click', () => renderVoice(currentVoice + 1));
  renderVoice(0);

  /* =========================================================================
     BLITZTOUR (20-SECOND GUIDED TOUR)
     ========================================================================= */
  const startTourBtn = document.getElementById('start-tour-btn');
  const tourStopBtn = document.getElementById('tour-stop');
  const tourFlash = document.getElementById('tour-flash');
  let tourRaf = null;

  function stopTour() {
    if (tourRaf) {
      cancelAnimationFrame(tourRaf);
      tourRaf = null;
    }
    document.documentElement.classList.remove('is-touring');
    if (tourStopBtn) tourStopBtn.hidden = true;
  }

  function startTour() {
    stopTour();
    document.documentElement.classList.add('is-touring');
    if (tourStopBtn) tourStopBtn.hidden = false;
    if (tourFlash) {
      tourFlash.classList.add('is-active');
      setTimeout(() => tourFlash.classList.remove('is-active'), 260);
    }

    const startY = window.scrollY;
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const duration = 20000;
    const t0 = performance.now();

    function step(now) {
      const elapsed = now - t0;
      const p = clamp(elapsed / duration, 0, 1);
      window.scrollTo(0, lerp(startY, maxY, p));
      if (p < 1 && document.documentElement.classList.contains('is-touring')) {
        tourRaf = requestAnimationFrame(step);
      } else {
        stopTour();
      }
    }
    tourRaf = requestAnimationFrame(step);
  }

  if (startTourBtn) startTourBtn.addEventListener('click', startTour);
  if (tourStopBtn) tourStopBtn.addEventListener('click', stopTour);
  window.addEventListener('wheel', stopTour, { passive: true });
  window.addEventListener('touchstart', stopTour, { passive: true });

  /* =========================================================================
     FOOTER ACCORDIONS (SINGLE-OPEN BEHAVIOR)
     ========================================================================= */
  const accordions = [...document.querySelectorAll('.footer_accordion')];
  accordions.forEach((acc) => {
    acc.addEventListener('toggle', () => {
      if (acc.open) {
        accordions.forEach((other) => {
          if (other !== acc) other.open = false;
        });
      }
    });
  });

  /* =========================================================================
     COOKIE CONSENT BANNER
     ========================================================================= */
  const consentBanner = document.getElementById('consent-banner');
  const consentSettings = document.getElementById('consent-settings');
  const openCookiesBtn = document.getElementById('open-cookies-btn');

  function showConsent(show) {
    if (consentBanner) consentBanner.hidden = !show;
  }

  if (!localStorage.getItem('weflash_consent')) {
    setTimeout(() => showConsent(true), 950);
  }

  document.getElementById('consent-accept')?.addEventListener('click', () => {
    localStorage.setItem('weflash_consent', 'all');
    showConsent(false);
  });

  document.getElementById('consent-necessary')?.addEventListener('click', () => {
    localStorage.setItem('weflash_consent', 'necessary');
    showConsent(false);
  });

  document.getElementById('consent-toggle-settings')?.addEventListener('click', () => {
    if (consentSettings) consentSettings.hidden = !consentSettings.hidden;
  });

  openCookiesBtn?.addEventListener('click', () => showConsent(true));

  /* =========================================================================
     IN-APP ROUTE MODAL
     ========================================================================= */
  const routeModal = document.getElementById('route-modal');
  const routeModalBody = document.getElementById('route-modal-body');

  const ROUTE_CONTENT = {
    '/kontakt': {
      tag: 'Contact · Neuss & Remote',
      title: 'Send a non-binding inquiry',
      copy: 'Tell us briefly about your company and goals. We will get back to you within 24 hours with a clear assessment.',
      form: true
    },
    '/app/termin/kostenloses-erstgesprach': {
      tag: 'Free Strategy Call',
      title: '30 minutes of clarity for your web presence',
      copy: 'Together we review your current website, visibility on Google & AI assistants, and show you the biggest levers for predictable B2B leads.',
      form: true
    },
    '/projekte': {
      tag: 'Portfolio · Over 100 projects flashed',
      title: 'Selected Case Studies',
      copy: 'From Peryton Film (Awwwards Honors & 4× CSSDA) to Spedition Kautetzky, SP Akademie, and LB Dermetics (95 inquiries in 30 days) — every project is custom-built for brand impact and B2B conversion.'
    },
    '/webdesign': {
      tag: 'Service · Web Design',
      title: 'Websites that flash your audience',
      copy: 'No generic templates — custom B2B web design with sharp positioning, strong brand aesthetics, and measurable lead generation.'
    },
    '/seo': {
      tag: 'Service · SEO & GEO',
      title: 'Get found on Google & in AI answers',
      copy: 'Technical search engine optimization, local visibility, and Generative Engine Optimization (GEO) for ChatGPT, Perplexity, Claude, and Google AI Overviews.'
    },
    '/webflow-agentur': {
      tag: 'Certified Partner',
      title: 'Agency-grade Webflow development',
      copy: 'Clean Client-First architecture, silky-smooth motion experiences, blazing-fast load times, and a CMS your team can manage effortlessly.'
    },
    '/ueber-uns': {
      tag: 'WEFLASH Studio · Neuss',
      title: 'The web design studio for established B2B',
      copy: 'Founded with the mission to make established companies look as strong online as they already are offline. 9 international design awards & 5.0 stars on Google.'
    }
  };

  function openRouteModal(routePath, labelText) {
    if (!routeModal || !routeModalBody) return;
    const data = ROUTE_CONTENT[routePath] || {
      tag: `WEFLASH Studio · ${routePath}`,
      title: labelText || 'Project & Service Details',
      copy: 'This page is part of the WEFLASH Studio multi-page architecture. Book a non-binding strategy call or email us at hello@weflash.studio.',
      form: true
    };

    routeModalBody.innerHTML = `
      <p class="route_modal-tag">${data.tag}</p>
      <h2 id="route-modal-title" class="route_modal-title">${data.title}</h2>
      <p class="route_modal-copy">${data.copy}</p>
      ${data.form ? `
        <form class="route_form" id="modal-inquiry-form">
          <input type="text" required placeholder="Name / Company" />
          <input type="email" required placeholder="Email address" />
          <textarea rows="3" placeholder="How can we help? (e.g., Website relaunch, SEO & GEO, Webflow)"></textarea>
          <button type="submit" class="button is-dark">
            <span class="button_text">Send inquiry</span>
            <span class="button_arrow" aria-hidden="true">→</span>
          </button>
        </form>
      ` : `
        <a href="/kontakt" data-route="/kontakt" class="button is-dark">
          <span class="button_text">Request project</span>
          <span class="button_arrow" aria-hidden="true">→</span>
        </a>
      `}
    `;

    const form = document.getElementById('modal-inquiry-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        routeModalBody.innerHTML = `
          <p class="route_modal-tag">Thank you!</p>
          <h2 id="route-modal-title" class="route_modal-title">Inquiry received.</h2>
          <p class="route_modal-copy">We have received your message and will get back to you within 24 hours.</p>
        `;
      });
    }

    routeModal.classList.add('is-open');
    routeModal.setAttribute('aria-hidden', 'false');
  }

  function closeRouteModal() {
    if (!routeModal) return;
    routeModal.classList.remove('is-open');
    routeModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeRouteModal);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      closeRouteModal();
      closeMobiusModal();
      stopTour();
    }
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-route]');
    if (!link) return;
    const route = link.dataset.route;
    if (!route) return;
    e.preventDefault();
    setMenuOpen(false);
    if (route === '/') {
      closeRouteModal();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const label = link.querySelector('.home-cases_name, .home-services_name')?.textContent || link.textContent.trim();
    openRouteModal(route, label);
  });

  document.querySelectorAll('.sa-hero_nav a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('a[href="#awards"]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      setMenuOpen(false);
      jurySection?.scrollIntoView({ behavior: 'smooth' });
    });
  });
})();
