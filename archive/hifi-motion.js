/* Motion runtime — IntersectionObserver reveal, parallax, 3D tilt, scroll progress, headline word-split */
(function () {
  if (window.__motionInit) return;
  window.__motionInit = true;

  const SR = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Word-split for headlines ----------
  function splitWords(root) {
    root.querySelectorAll('.h-display, .h-anim').forEach(el => {
      // Pre-pass: ensure spaces around <br> elements at any depth so word-split sees them
      const ensureSpaces = (parent) => {
        const kids = [...parent.childNodes];
        kids.forEach(k => {
          if (k.nodeType === 1 && k.tagName === 'BR') {
            // before
            const prev = k.previousSibling;
            if (prev) {
              if (prev.nodeType === 3 && !/\s$/.test(prev.textContent)) {
                prev.textContent += ' ';
              } else if (prev.nodeType === 1) {
                // inline element — append a space text node between it and the br
                parent.insertBefore(document.createTextNode(' '), k);
              }
            }
            // after
            const next = k.nextSibling;
            if (next) {
              if (next.nodeType === 3 && !/^\s/.test(next.textContent)) {
                next.textContent = ' ' + next.textContent;
              } else if (next.nodeType === 1) {
                parent.insertBefore(document.createTextNode(' '), next);
              }
            }
          } else if (k.nodeType === 1 && k.tagName !== 'BR' && !k.classList.contains('word')) {
            ensureSpaces(k);
          }
        });
      };
      // Reset prior word wrapping
      el.querySelectorAll('.word').forEach(w => {
        const t = document.createTextNode(w.textContent);
        w.parentNode.replaceChild(t, w);
      });
      el.normalize();
      ensureSpaces(el);
      el.normalize();
      el.setAttribute('data-split', '1');

      const wrap = (node, counterRef) => {
        const frag = document.createDocumentFragment();
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach(p => {
          if (/^\s+$/.test(p)) {
            frag.appendChild(document.createTextNode(p));
          } else if (p.length) {
            const w = document.createElement('span');
            w.className = 'word';
            w.style.setProperty('--i', counterRef.n++);
            w.textContent = p;
            frag.appendChild(w);
          }
        });
        node.parentNode.replaceChild(frag, node);
      };
      const walk = (n, ref) => {
        const kids = [...n.childNodes];
        kids.forEach(k => {
          if (k.nodeType === 3) wrap(k, ref);
          else if (k.nodeType === 1 && k.tagName !== 'BR' && !k.classList.contains('word')) walk(k, ref);
        });
      };
      walk(el, { n: 0 });
    });
  }

  // ---------- IntersectionObserver reveal ----------
  let io;
  function setupReveal() {
    if (io) io.disconnect();
    io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          if (en.target.dataset.revealOnce !== 'false') io.unobserve(en.target);
        } else if (en.target.dataset.revealOnce === 'false') {
          en.target.classList.remove('in');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll('[data-reveal], .h-display, .h-anim').forEach(el => {
      // headlines without explicit data-reveal still observed for word-split
      if (!el.hasAttribute('data-reveal') && (el.classList.contains('h-display') || el.classList.contains('h-anim'))) {
        // observe directly; .in triggers word reveal
      }
      io.observe(el);
    });
  }

  // ---------- Parallax on scroll ----------
  let parallaxEls = [];
  function collectParallax() {
    parallaxEls = [...document.querySelectorAll('[data-parallax]')].map(el => ({
      el,
      speed: parseFloat(el.dataset.parallax) || 0.2,
    }));
  }
  function tickParallax() {
    const vh = window.innerHeight;
    parallaxEls.forEach(p => {
      const r = p.el.getBoundingClientRect();
      const center = r.top + r.height / 2;
      const offset = (center - vh / 2) * p.speed;
      p.el.style.transform = `translate3d(0, ${(-offset).toFixed(2)}px, 0)`;
    });
  }

  // ---------- Scroll-driven 3D transforms ----------
  // data-scroll-3d="rotateY:30; translateZ:-200; opacity:0->1; range:enter"
  // Properties: rotateX, rotateY, rotateZ (deg) | translateX/Y/Z (px) | scale | opacity | blur (px)
  // Each value can be "A->B" (interpolated across range) or single number (final value at center)
  // range: "enter" (0..0.5 of viewport entry) | "exit" (0.5..1 of leave) | "full" (default 0..1)
  let scroll3dEls = [];
  function parseScroll3d(str) {
    const out = {};
    if (!str) return out;
    str.split(';').forEach(part => {
      const [k, v] = part.split(':').map(s => s && s.trim());
      if (!k || !v) return;
      if (k === 'range') { out.__range = v; return; }
      if (v.includes('->')) {
        const [a, b] = v.split('->').map(parseFloat);
        out[k] = { from: a, to: b };
      } else {
        out[k] = { from: parseFloat(v), to: parseFloat(v) };
      }
    });
    return out;
  }
  function collectScroll3d() {
    scroll3dEls = [...document.querySelectorAll('[data-scroll-3d]')]
      .filter(el => el.dataset.scroll3d)
      .map(el => ({
        el,
        cfg: parseScroll3d(el.dataset.scroll3d),
      }));
  }
  function tickScroll3d() {
    const vh = window.innerHeight;
    scroll3dEls.forEach(({ el, cfg }) => {
      const r = el.getBoundingClientRect();
      // progress: 0 when element top is at viewport bottom, 1 when element bottom is at viewport top
      let p = 1 - (r.top + r.height * 0.5) / vh;
      // clamp
      if (cfg.__range === 'enter') p = Math.max(0, Math.min(1, p / 0.5));
      else if (cfg.__range === 'exit') p = Math.max(0, Math.min(1, (p - 0.5) / 0.5));
      else p = Math.max(0, Math.min(1, p));

      const get = (k, def) => {
        if (!cfg[k]) return def;
        return cfg[k].from + (cfg[k].to - cfg[k].from) * p;
      };
      const tx = get('translateX', 0);
      const ty = get('translateY', 0);
      const tz = get('translateZ', 0);
      const rx = get('rotateX', 0);
      const ry = get('rotateY', 0);
      const rz = get('rotateZ', 0);
      const sc = get('scale', 1);
      const op = cfg.opacity ? get('opacity', 1) : null;
      const bl = cfg.blur ? get('blur', 0) : null;

      el.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
      if (op !== null) el.style.opacity = op;
      if (bl !== null) el.style.filter = `blur(${bl}px)`;
    });
  }

  // ---------- Horizontal scroll lock ----------
  let hTracks = [];
  function collectHTracks() {
    hTracks = [...document.querySelectorAll('.h-track')].map(track => ({
      track,
      pin: track.querySelector('.h-track-pin'),
      rail: track.querySelector('.h-track-rail'),
    })).filter(x => x.pin && x.rail);
  }
  function tickHTracks() {
    const vh = window.innerHeight;
    hTracks.forEach(({ track, rail }) => {
      const r = track.getBoundingClientRect();
      const total = r.height - vh;
      if (total <= 0) return;
      const p = Math.max(0, Math.min(1, -r.top / total));
      const railW = rail.scrollWidth;
      const pinW = rail.parentElement.clientWidth;
      const max = Math.max(0, railW - pinW + 80);
      rail.style.transform = `translate3d(${(-p * max).toFixed(2)}px, 0, 0)`;
    });
  }

  // ---------- Pinned 3D card stack ----------
  let stacks = [];
  function collectStacks() {
    stacks = [...document.querySelectorAll('.stack-3d')].map(track => ({
      track,
      cards: [...track.querySelectorAll('.stack-card')],
    }));
  }
  function tickStacks() {
    const vh = window.innerHeight;
    stacks.forEach(({ track, cards }) => {
      const r = track.getBoundingClientRect();
      const total = r.height - vh;
      if (total <= 0) return;
      const p = Math.max(0, Math.min(1, -r.top / total));
      const n = cards.length;
      // Map global progress p∈[0,1] to a card index continuum so first card sits at center at p=0 and last card sits at center at p=1.
      const pos = p * (n - 1); // 0..n-1
      cards.forEach((c, i) => {
        const d = i - pos; // -ve = card has passed; +ve = upcoming
        // Smooth in/out window of width 1 unit on each side
        const ad = Math.abs(d);
        const op = Math.max(0, 1 - ad); // 1 at center, 0 at ±1
        // upcoming cards (d>0) sit below + tilted; outgoing (d<0) drift up + away
        const ty = d > 0 ? d * 220 : d * 240;        // pixels
        const tz = d > 0 ? -d * 380 : d * 220;        // farther for upcoming
        const rotY = d > 0 ? d * 22 : d * -18;
        c.style.transform = `translate3d(0, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`;
        c.style.opacity = op;
        c.style.zIndex = Math.round((1 - ad) * 10);
      });
    });
  }

  // ---------- 3D tilt ----------
  function setupTilt() {
    document.querySelectorAll('.tilt-3d').forEach(el => {
      if (el.__tilt) return; el.__tilt = 1;
      const max = parseFloat(el.dataset.tilt) || 8;
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1200px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateZ(0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(1200px) rotateX(0) rotateY(0)';
      });
    });
  }

  // ---------- Glass nav on dark sections ----------
  function setupGlassNav() {
    const nav = document.querySelector('.nav.glass');
    if (!nav) return;
    const dark = [...document.querySelectorAll('.section.dark, .section.forest')];
    if (!dark.length) return;
    const navIO = new IntersectionObserver(entries => {
      let onDark = false;
      entries.forEach(e => { if (e.isIntersecting && e.intersectionRatio > 0.2) onDark = true; });
      // Check all dark sections currently overlapping nav (top 80px)
      dark.forEach(d => {
        const r = d.getBoundingClientRect();
        if (r.top < 80 && r.bottom > 80) onDark = true;
      });
      nav.classList.toggle('on-dark', onDark);
    }, { threshold: [0, 0.2, 0.6] });
    dark.forEach(d => navIO.observe(d));

    // Also recompute on scroll (for the bounding-box check)
    window.addEventListener('scroll', () => {
      let onDark = false;
      dark.forEach(d => {
        const r = d.getBoundingClientRect();
        if (r.top < 80 && r.bottom > 80) onDark = true;
      });
      nav.classList.toggle('on-dark', onDark);
    }, { passive: true });
  }

  // ---------- Scroll progress ----------
  function setupProgress() {
    let bar = document.querySelector('.scroll-progress');
    if (!bar) {
      bar = document.createElement('div');
      bar.className = 'scroll-progress';
      document.body.appendChild(bar);
    }
    const scroller = document.querySelector('.canvas') || window;
    const onScroll = () => {
      const el = scroller === window ? document.documentElement : scroller;
      const top = scroller === window ? window.scrollY : scroller.scrollTop;
      const max = scroller === window ? (el.scrollHeight - window.innerHeight) : (el.scrollHeight - el.clientHeight);
      const pct = max > 0 ? (top / max) * 100 : 0;
      bar.style.width = pct + '%';
    };
    (scroller === window ? window : scroller).addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---------- FAQ disclosure ----------
  function setupFaq() {
    document.querySelectorAll('.faq .qrow').forEach(row => {
      if (row.__faq) return; row.__faq = 1;
      row.addEventListener('click', () => row.classList.toggle('open'));
    });
  }

  // ---------- RAF loop ----------
  let rafActive = false;
  function loop() {
    rafActive = true;
    tickParallax();
    tickScroll3d();
    tickHTracks();
    tickStacks();
    requestAnimationFrame(loop);
  }

  // ---------- Public init (called after each page mount) ----------
  function init(root = document) {
    if (SR) return;
    splitWords(root);
    setupReveal();
    collectParallax();
    collectScroll3d();
    collectHTracks();
    collectStacks();
    setupTilt();
    setupGlassNav();
    setupProgress();
    setupFaq();
    if (!rafActive) loop();
  }

  window.MOTION = { init };

  // Initial
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => init());
  } else {
    init();
  }
})();
