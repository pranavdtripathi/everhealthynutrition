/* EverHealthy, shared site runtime v2 */
(function () {
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const page = document.body.dataset.page || "";
  const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- site config (edit before going live) ---------- */
  const CONFIG = window.EH_CONFIG = Object.assign({
    formEndpoint: "",            // e.g. "https://formspree.io/f/xxxx", leave empty to show the success state without sending
    email: "hello@everhealthynutrition.com",
    whatsapp: "+91 93465 45146",
    whatsappUrl: "https://wa.me/919346545146",
    phoneTel: "+919346545146",
    cohort: "October 2026",
  }, window.EH_CONFIG || {});

  const pUrl = (id) => "program-" + id + ".html";
  const cUrl = (id) => "library-" + id + ".html";
  const pad = (n) => String(n).padStart(2, "0");
  const ARR = '<span class="arr" aria-hidden="true">→</span>';

  /* ---------- header ---------- */
  const programPages = ["courses", "mastery", "specs"];
  const NAV = [
    ["conditions.html", "Case Libraries", "conditions"],
    ["certification.html", "Certificates", "certification"],
    ["about.html", "About", "about"],
    ["book.html", "Contact", "book"],
  ];
  const headerEl = $("#site-header");
  if (headerEl) {
    const li = (p, sub) => `<li><a href="${pUrl(p.id)}">${p.name}${sub ? `<span>${sub}</span>` : ""}</a></li>`;
    headerEl.innerHTML = `
      <div class="announce"><div class="announce-in"><span class="dot"></span><span>Enrolment open · Next learning cohorts begin ${CONFIG.cohort}</span><a href="book.html">Book a guidance call</a></div></div>
      <div class="nav-shell">
        <a class="logo" href="index.html" aria-label="EverHealthy Nutrition Academy home"><img src="assets/logo.png" alt="EverHealthy Nutrition Academy" class="logo-img" width="190" height="46"></a>
        <nav class="nav-links" aria-label="Main">
          <div class="nav-drop ${programPages.includes(page) ? "active" : ""}">
            <button aria-expanded="false" aria-haspopup="true">Programs <span class="chev">▼</span></button>
            <div class="mega" role="menu">
              <div class="mega-col"><h6>Learning programs <a href="courses.html">All →</a></h6><ul>${EH.certs.map(c => li(c, c.duration)).join("")}</ul></div>
              <div class="mega-col"><h6>Masterclasses <a href="mastery.html">All →</a></h6><ul>${EH.masteries.map(m => li(m)).join("")}</ul></div>
              <div class="mega-col"><h6>Focused programs <a href="specialisations.html">All →</a></h6><ul>${EH.specs.map(s => li(s)).join("")}</ul></div>
              <a class="mega-feat" href="${pUrl("acsbfn")}"><img src="${EH.progImg.acsbfn}" alt="" loading="lazy"><span class="tag glass">Flagship · 1 year</span><b>Advanced Certificate in Systems Biology &amp; Functional Nutrition</b><small>140 modules · 40 case studies →</small></a>
            </div>
          </div>
          ${NAV.map(([href, label, id]) => `<a href="${href}" class="${page === id ? "active" : ""}">${label}</a>`).join("")}
        </nav>
        <div class="nav-actions">
          <a href="book.html" class="btn primary sm nav-cta">Enquire now</a>
          <button class="nav-burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
        </div>
      </div>
      <div class="mobile-menu" aria-hidden="true">
        <div class="mm-group">
          <a href="index.html" class="${page === "home" ? "active" : ""}" style="--i:0">Home</a>
          <a href="courses.html" class="${page === "courses" ? "active" : ""}" style="--i:1">Learning programs</a>
          <a href="mastery.html" class="${page === "mastery" ? "active" : ""}" style="--i:2">Masterclasses</a>
          <a href="specialisations.html" class="${page === "specs" ? "active" : ""}" style="--i:3">Focused programs</a>
          ${NAV.map(([href, label, id], i) => `<a href="${href}" class="${page === id ? "active" : ""}" style="--i:${i + 4}">${label}</a>`).join("")}
        </div>
        <div class="mm-group"><div class="mm-label">Popular</div>
          ${["foundations", "cafsn", "acsbfn", "acgen"].map((id, i) => `<a class="sm" href="${pUrl(id)}" style="--i:${i + 9}">${EH.program(id).name}</a>`).join("")}
        </div>
        <div class="mm-cta"><a href="book.html" class="btn primary lg" style="--i:14">Book a program guidance call ${ARR}</a><a href="mailto:${CONFIG.email}" class="btn ghost-light lg" style="--i:15">${CONFIG.email}</a></div>
      </div>`;

    const burger = $(".nav-burger", headerEl);
    const menu = $(".mobile-menu", headerEl);
    const setMenu = (open) => {
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open);
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.setAttribute("aria-hidden", !open);
    };
    burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setMenu(false); closeMega(); } });

    const drop = $(".nav-drop", headerEl);
    const dropBtn = $("button", drop);
    let megaT;
    const openMega = () => { clearTimeout(megaT); drop.classList.add("open"); dropBtn.setAttribute("aria-expanded", "true"); };
    const closeMega = () => { drop.classList.remove("open"); dropBtn.setAttribute("aria-expanded", "false"); };
    drop.addEventListener("mouseenter", openMega);
    drop.addEventListener("mouseleave", () => { megaT = setTimeout(closeMega, 160); });
    dropBtn.addEventListener("click", () => drop.classList.contains("open") ? closeMega() : openMega());
    document.addEventListener("click", (e) => { if (!drop.contains(e.target)) closeMega(); });

    const progress = document.createElement("div");
    progress.className = "scroll-progress";
    document.body.appendChild(progress);

    let lastY = window.scrollY, ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      headerEl.classList.toggle("scrolled", y > 24);
      const down = y > lastY;
      if (!document.body.classList.contains("menu-open") && !drop.classList.contains("open")) {
        if (down && y > 520 && y - lastY > 4) headerEl.classList.add("hide");
        else if (!down && lastY - y > 4) headerEl.classList.remove("hide");
      }
      if (y < 200) headerEl.classList.remove("hide");
      lastY = y;
      const h = document.documentElement.scrollHeight - innerHeight;
      progress.style.setProperty("--p", h > 0 ? (y / h).toFixed(4) : 0);
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  /* ---------- footer ---------- */
  const footerEl = $("#site-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="wrap">
        <div class="footer-grid" style="padding-top:clamp(64px,8vw,104px)">
          <div>
            <a class="logo" href="index.html" aria-label="EverHealthy Nutrition Academy home"><img src="assets/logo-on-dark.png" alt="EverHealthy Nutrition Academy" class="logo-img" loading="lazy"></a>
            <p style="color:rgba(255,255,255,.7);font-size:14px;margin:20px 0 0;max-width:380px">${EH.copy.footerAbout}</p>
          </div>
          <div><h5>Learn</h5><ul>
            <li><a href="courses.html">All programs</a></li>
            <li><a href="mastery.html">Advanced masterclasses</a></li>
            <li><a href="specialisations.html">Focused learning programs</a></li>
            <li><a href="conditions.html">Health-topic library</a></li>
          </ul></div>
          <div><h5>Academy</h5><ul>
            <li><a href="about.html">About &amp; educators</a></li>
            <li><a href="certification.html">Assessment process</a></li>
            <li><a href="certification.html#samples">Sample certificates</a></li>
            <li><a href="certification.html#verify">Verify course completion</a></li>
          </ul></div>
          <div><h5>Connect</h5><ul>
            <li><a href="book.html">Book a program guidance call</a></li>
            <li><a href="book.html#consultation">Personalised nutrition planning</a></li>
            <li><a href="book.html#contact">Contact us</a></li>
            <li><a href="mailto:${CONFIG.email}">${CONFIG.email}</a></li>
          </ul></div>
        </div>
        <div class="footer-disc"><span>Educational disclaimer</span><p>${EH.copy.footerDisclaimer.replace(/^Educational Disclaimer:\s*/, "")} <a href="disclaimer.html">Read the full disclaimer</a></p></div>
        <div class="footer-bottom">
          <div>© ${new Date().getFullYear()} EverHealthy Nutrition Academy · All rights reserved</div>
          <div style="display:flex;gap:20px;flex-wrap:wrap"><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Use</a><a href="refund.html">Refund Policy</a><a href="disclaimer.html">Educational Disclaimer</a></div>
        </div>
      </div>
      <div class="wordmark" aria-hidden="true">EverHealthy</div>`;
  }

  /* ---------- split headline words ---------- */
  function splitWords(el) {
    if (el.__split) return; el.__split = 1;
    let i = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            const o = document.createElement("span"); o.className = "sw";
            const s = document.createElement("span"); s.className = "sw-i"; s.style.setProperty("--i", i++); s.textContent = p;
            o.appendChild(s); frag.appendChild(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    };
    walk(el);
  }

  /* ---------- reveal on scroll ---------- */
  let ioAlive = false;
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    ioAlive = true;
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const t = en.target;
      t.classList.add("in");
      if (t.hasAttribute("data-split")) t.classList.add("split-in");
      io.unobserve(t);
    });
  }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }) : null;

  function bindReveals(root) {
    $$("[data-split]", root).forEach(splitWords);
    const els = $$("[data-reveal],[data-split],[data-stagger],.timeline", root).filter(el => !el.__rv);
    els.forEach(el => {
      el.__rv = 1;
      if (el.hasAttribute("data-stagger")) Array.from(el.children).forEach((c, i) => c.style.setProperty("--i", i));
    });
    if (!io || reduce) { els.forEach(el => el.classList.add("in", "split-in")); return; }
    document.documentElement.classList.add("js-reveal");
    els.forEach(el => io.observe(el));
    setTimeout(() => { if (!ioAlive) $$("[data-reveal],[data-split],[data-stagger],.timeline").forEach(el => el.classList.add("in", "split-in")); }, 1500);
  }

  /* ---------- scroll-driven effects ---------- */
  const scrollFx = [];
  function bindScrollFx(root) {
    $$("[data-parallax]", root).forEach(el => {
      if (el.__px || reduce) return; el.__px = 1;
      const k = parseFloat(el.dataset.parallax) || 0.12;
      scrollFx.push(() => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.transform = `translate3d(0,${(c * k * -100).toFixed(2)}%,0)`;
      });
    });
    $$("[data-words]", root).forEach(el => {
      if (el.__w) return; el.__w = 1;
      const words = [];
      const walk = (node) => Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(p => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(" ")); return; }
            const s = document.createElement("span"); s.className = "w"; s.textContent = p; words.push(s); frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
      walk(el);
      if (reduce) { words.forEach(w => w.classList.add("on")); return; }
      scrollFx.push(() => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
        const n = Math.round(p * words.length);
        words.forEach((w, i) => w.classList.toggle("on", i < n));
      });
    });
    $$(".method-steps", root).forEach(list => {
      if (list.__m) return; list.__m = 1;
      const steps = $$(".m-step", list);
      scrollFx.push(() => {
        const r = list.getBoundingClientRect();
        const mid = innerHeight * 0.55;
        list.style.setProperty("--mp", Math.min(1, Math.max(0, (mid - r.top) / r.height)).toFixed(3));
        steps.forEach(s => { const sr = s.getBoundingClientRect(); s.classList.toggle("on", sr.top < mid); });
        if (!steps.some(s => s.classList.contains("on"))) steps[0].classList.add("on");
      });
    });
    runFx();
  }
  let fxTick = false;
  function runFx() { scrollFx.forEach(f => f()); fxTick = false; }
  window.addEventListener("scroll", () => { if (!fxTick) { fxTick = true; requestAnimationFrame(runFx); } }, { passive: true });
  window.addEventListener("resize", () => requestAnimationFrame(runFx));

  /* ---------- hover list ---------- */
  function bindHoverLists(root) {
    $$(".hl", root).forEach(hl => {
      if (hl.__hl) return; hl.__hl = 1;
      const items = $$(".hl-item", hl), imgs = $$(".hl-media img", hl), cap = $(".hl-cap-t", hl);
      const set = (i) => {
        items.forEach((it, j) => it.classList.toggle("on", i === j));
        imgs.forEach((im, j) => im.classList.toggle("on", i === j));
        if (cap) cap.textContent = items[i].dataset.cap || "";
      };
      items.forEach((it, i) => { it.addEventListener("mouseenter", () => set(i)); it.addEventListener("focus", () => set(i)); });
      set(0);
    });
  }

  /* ---------- cursor image preview ---------- */
  function bindCursorImg(root) {
    if (!fine) return;
    $$("[data-cursor-list]", root).forEach(list => {
      if (list.__ci) return; list.__ci = 1;
      const box = document.createElement("div"); box.className = "cursor-img"; box.innerHTML = "<img alt=''>";
      document.body.appendChild(box);
      const im = $("img", box);
      let x = 0, y = 0, cx = 0, cy = 0, raf;
      const loop = () => { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; box.style.left = cx + "px"; box.style.top = cy + "px"; raf = requestAnimationFrame(loop); };
      list.addEventListener("mousemove", (e) => { x = e.clientX + 170; y = e.clientY; });
      $$("[data-cursor]", list).forEach(it => it.addEventListener("mouseenter", () => { im.src = it.dataset.cursor; }));
      list.addEventListener("mouseenter", (e) => { cx = x = e.clientX + 170; cy = y = e.clientY; box.classList.add("on"); cancelAnimationFrame(raf); loop(); });
      list.addEventListener("mouseleave", () => { box.classList.remove("on"); setTimeout(() => cancelAnimationFrame(raf), 400); });
    });
  }

  /* ---------- accordions ---------- */
  function bindAccordions(root) {
    $$(".acc-head, .case-head", root).forEach(head => {
      if (head.__acc) return; head.__acc = 1;
      head.addEventListener("click", () => {
        const item = head.parentElement;
        const body = $(".acc-body, .case-body", item);
        if (!body) return;
        const group = item.closest("[data-single]");
        if (group) $$(".acc-item.open, .case-card.open", group).forEach(o => { if (o !== item) { o.classList.remove("open"); $(".acc-body, .case-body", o).style.maxHeight = "0px"; $(".acc-head, .case-head", o).setAttribute("aria-expanded", false); } });
        const open = item.classList.toggle("open");
        body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
        head.setAttribute("aria-expanded", open);
      });
    });
    $$(".acc-item.open, .case-card.open", root).forEach(item => {
      const body = $(".acc-body, .case-body", item);
      if (body) body.style.maxHeight = body.scrollHeight + "px";
    });
  }

  /* ---------- tabs ---------- */
  function bindTabs(root) {
    $$("[data-tab-btn]", root).forEach(btn => {
      if (btn.__tab) return; btn.__tab = 1;
      btn.addEventListener("click", () => {
        const group = btn.closest("[data-tab-group]");
        const id = btn.dataset.tabBtn;
        $$("[data-tab-btn]", group).forEach(b => b.classList.toggle("active", b === btn));
        $$("[data-tab-panel]", group).forEach(p => p.classList.toggle("active", p.dataset.tabPanel === id));
      });
    });
  }

  /* ---------- rails (buttons, drag, progress) ---------- */
  function bindRails(root) {
    $$(".rail-wrap", root).forEach(wrap => {
      if (wrap.__rail) return; wrap.__rail = 1;
      const rail = $(".rail", wrap);
      const scope = wrap.closest("section") || wrap;
      const bar = $(".rail-progress i", scope);
      const step = () => (rail.firstElementChild ? rail.firstElementChild.offsetWidth + 18 : 300);
      $$(".rail-btn", scope).forEach(btn => btn.addEventListener("click", () => rail.scrollBy({ left: (btn.dataset.dir === "prev" ? -1 : 1) * step() * 2, behavior: "smooth" })));
      const upd = () => {
        if (!bar) return;
        const max = rail.scrollWidth - rail.clientWidth;
        const vis = rail.clientWidth / rail.scrollWidth;
        bar.style.width = (vis * 100) + "%";
        bar.style.transform = `translateX(${max > 0 ? (rail.scrollLeft / max) * ((1 - vis) / vis) * 100 : 0}%)`;
      };
      rail.addEventListener("scroll", upd, { passive: true }); window.addEventListener("resize", upd); upd();
      if (!fine) return;
      let down = false, sx = 0, sl = 0, moved = false;
      rail.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
      window.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; rail.classList.add("dragging"); } rail.scrollLeft = sl - dx; });
      window.addEventListener("pointerup", () => { if (!down) return; down = false; setTimeout(() => rail.classList.remove("dragging"), 0); });
      rail.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
      rail.addEventListener("dragstart", (e) => e.preventDefault());
    });
  }

  /* ---------- counters ---------- */
  function bindCounters(root) {
    $$("[data-count]", root).forEach(el => {
      if (el.__cnt) return; el.__cnt = 1;
      const target = parseFloat(el.dataset.count);
      el.textContent = target.toLocaleString("en-IN");
      if (!("IntersectionObserver" in window) || reduce) return;
      const cio = new IntersectionObserver((en) => {
        if (!en[0].isIntersecting) return;
        cio.disconnect();
        const t0 = performance.now(), dur = 1800;
        (function tick(t) {
          const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
          el.textContent = Math.round(target * e).toLocaleString("en-IN");
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      }, { threshold: 0.5 });
      cio.observe(el);
    });
  }

  /* ---------- certificate tilt ---------- */
  function bindTilt(root) {
    if (!fine || reduce) return;
    $$(".cert-stage", root).forEach(st => {
      if (st.__tl) return; st.__tl = 1;
      st.addEventListener("mousemove", (e) => {
        const c = $(".cert", st); if (!c) return;
        const r = st.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        c.style.transform = `rotateY(${(px - .5) * 10}deg) rotateX(${(.5 - py) * 8}deg)`;
        c.style.setProperty("--gx", px * 100 + "%"); c.style.setProperty("--gy", py * 100 + "%");
      });
      st.addEventListener("mouseleave", () => { const c = $(".cert", st); if (c) c.style.transform = ""; });
    });
  }

  /* ---------- magnetic buttons ---------- */
  function bindMagnetic(root) {
    if (!fine || reduce) return;
    $$(".btn.lg", root).forEach(b => {
      if (b.__mg) return; b.__mg = 1;
      b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px,${(e.clientY - r.top - r.height / 2) * 0.2}px)`; });
      b.addEventListener("mouseleave", () => { b.style.transform = ""; });
    });
  }

  /* ---------- forms ---------- */
  function bindForms(root) {
    $$("form[data-form]", root).forEach(form => {
      if (form.__f) return; form.__f = 1;
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        const btn = $("button[type=submit]", form);
        const endpoint = form.dataset.endpoint || CONFIG.formEndpoint;
        if (endpoint) {
          const label = btn ? btn.innerHTML : "";
          if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
          try {
            const fd = new FormData(form); fd.append("_form", form.dataset.form || "enquiry"); fd.append("_page", location.pathname);
            const res = await fetch(endpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } });
            if (!res.ok) throw new Error(res.status);
          } catch (err) {
            if (btn) { btn.disabled = false; btn.innerHTML = label; }
            alert("Sorry, we couldn't send that. Please email " + CONFIG.email + " and we'll get back to you.");
            return;
          }
        }
        form.classList.add("sent");
        const top = form.getBoundingClientRect().top + scrollY - 140;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }

  /* ---------- sticky mobile CTA ---------- */
  function bindStickyCta() {
    const bar = $(".sticky-cta");
    if (!bar) return;
    document.body.classList.add("has-sticky-cta");
    window.addEventListener("scroll", () => bar.classList.toggle("show", window.scrollY > 560), { passive: true });
  }

  /* ---------- page transitions ---------- */
  function bindTransitions() {
    if (reduce) return;
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href") || "";
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || /^https?:/i.test(href)) return;
      const url = new URL(a.href, location.href);
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      document.body.classList.add("leaving");
      setTimeout(() => { location.href = a.href; }, 240);
    });
    window.addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("leaving"); });
  }

  /* ---------- shared render helpers ---------- */
  const typeTag = (p) => p.type === "cert" ? (p.level || "Learning program") : p.type === "mastery" ? "Masterclass 0" + p.seq : (p.isNew ? "New · 2 weeks" : "Focused program");
  window.EHUI = {
    pUrl, cUrl, pad, ARR,
    programCard(p, opts) {
      opts = opts || {};
      return `
        <a class="card pcard" href="${pUrl(p.id)}" ${opts.reveal ? `data-reveal style="--d:${opts.delay || 0}ms"` : ""}>
          <div class="ph r43"><img src="${EH.progImg[p.id]}" alt="${p.name}" loading="lazy"><span class="tag glass">${typeTag(p)}</span></div>
          <div class="pcard-body">
            <div class="kicker">${p.duration}${p.type === "cert" ? " · assessed · certificate" : ""}</div>
            <h3>${p.name}</h3>
            <p class="pcard-desc">${p.short}</p>
            <div class="pcard-foot">
              <div><span class="price">${EH.fmtPrice(p.price)}</span>${p.emi ? `<div class="kicker" style="margin-top:6px">EMI ${p.emi}</div>` : ""}</div>
              <span class="go" aria-hidden="true">→</span>
            </div>
          </div>
        </a>`;
    },
    mcCard(m) {
      return `
        <a class="mc-card" href="${pUrl(m.id)}">
          <img src="${EH.progImg[m.id]}" alt="" loading="lazy">
          <div class="mc-top"><span class="mc-num">${pad(m.seq)}</span><span class="tag glass">${m.duration}</span></div>
          <h3>${m.name}</h3>
          <p>${m.short}</p>
          <div class="mc-foot"><b>${EH.fmtPrice(m.price)}</b><span>Explore →</span></div>
        </a>`;
    },
    condCard(c, i) {
      return `
        <a class="card pcard" href="${cUrl(c.id)}" data-reveal style="--d:${(i % 3) * 90}ms">
          <div class="ph r43"><img src="${EH.condImg[c.id]}" alt="${c.name}" loading="lazy"><span class="tag glass">Library ${pad(i + 1)}</span></div>
          <div class="pcard-body">
            <div class="kicker">5 educational case studies · 11-step framework</div>
            <h3>${c.name}</h3>
            <p class="pcard-desc">${c.tagline}</p>
            <div class="pcard-foot"><span class="kicker">Health-topic library</span><span class="go" aria-hidden="true">→</span></div>
          </div>
        </a>`;
    },
    certificate(p, opts) {
      opts = opts || {};
      const dur = (p.duration || "").toLowerCase();
      return `
        <div class="cert cert-full">
          <div class="cert-top">
            <div class="cert-org">EverHealthy Nutrition Academy</div>
            <div class="cert-kind">Certificate of Completion</div>
            <p class="cert-lead">This is to certify that</p>
            <div><span class="cert-name">${opts.name || "[Participant Name]"}</span></div>
            <p class="cert-sub">has successfully completed the prescribed educational curriculum and assessments of the ${dur} program</p>
            <div class="cert-title">${p.certTitle || p.name}</div>
            ${p.abbr ? `<div class="cert-abbr">${p.abbr}</div>` : ""}
            <div class="cert-meta"><span>Issued on: __________</span><span>Certificate ID: __________</span><span>Verify online</span></div>
          </div>
          <div class="cert-foot">
            <div class="cert-sig"><div class="sig">Sana Fatima</div><div class="sig-l">Founder &amp; Educational Director</div></div>
            <div class="cert-seal">e</div>
            <div class="cert-sig"><div class="sig">Md. Rauf</div><div class="sig-l">Director &amp; Operations Head</div></div>
          </div>
          <p class="cert-fine">${EH.copy.certificateFine}</p>
        </div>`;
    },
    arc(certList, compact) {
      return `
        <div class="arc-list" data-cursor-list data-stagger>
          ${certList.map((c, i) => `
            <a class="arc-item" href="${pUrl(c.id)}" data-cursor="${EH.progImg[c.id]}">
              <div class="arc-num">${pad(i + 1)}</div>
              <div class="arc-main">
                <div class="arc-level">${c.level}
                  ${c.startHere ? '<span class="arc-badge">Start here</span>' : ""}
                  ${c.flagship ? '<span class="arc-badge clay">Flagship · 1 year</span>' : ""}
                </div>
                <h3>${c.name}${c.abbr ? ` <small>${c.abbr}</small>` : ""}</h3>
                ${compact ? "" : `<p class="arc-desc">${c.short}</p>`}
              </div>
              <div class="arc-meta">
                <span class="arc-price">${EH.fmtPrice(c.price)}</span>
                <span class="arc-dur">${c.duration} · EMI ${c.emi.split(" ")[0]}</span>
              </div>
              <span class="arc-go" aria-hidden="true">→</span>
            </a>`).join("")}
        </div>`;
    },
    person(m) {
      const initials = m.name.replace("Dr. ", "").replace("Md. ", "").split(" ").map(w => w[0]).slice(0, 2).join("");
      return `<div class="person"><div class="avatar ${m.tone || "forest"}">${initials}</div><div><div class="p-name">${m.name}</div><div class="p-role">${m.role}</div></div></div>`;
    },
    faq(list, single) {
      return `
        <div class="acc faq" ${single ? "data-single" : ""}>
          ${list.map((f, i) => `
            <div class="acc-item ${i === 0 ? "open" : ""}">
              <button class="acc-head" aria-expanded="${i === 0}"><span class="ttl">${f.q}</span><span class="chev" aria-hidden="true">+</span></button>
              <div class="acc-body"><div class="acc-body-in">${f.a}</div></div>
            </div>`).join("")}
        </div>`;
    },
    refresh(root) {
      root = root || document;
      bindReveals(root); bindScrollFx(root); bindHoverLists(root); bindCursorImg(root);
      bindAccordions(root); bindTabs(root); bindRails(root); bindCounters(root);
      bindTilt(root); bindMagnetic(root); bindForms(root);
    },
  };

  /* ---------- background videos: lazy load, play only when visible ---------- */
  function bindVideos() {
    const vids = $$("video[data-video]");
    const q = innerWidth < 700 ? "360" : "720";
    vids.forEach(v => {
      if (v.dataset.posterImg && !v.poster) v.poster = EH.img[v.dataset.posterImg] || "";
      if (reduce) return;
      v.muted = true;
      const load = () => { if (!v.src) { v.src = "https://assets.mixkit.co/videos/" + v.dataset.video + "/" + v.dataset.video + "-" + q + ".mp4"; } };
      if (v.hasAttribute("data-eager")) { load(); v.play().catch(() => {}); }
      if (!("IntersectionObserver" in window)) { load(); v.play().catch(() => {}); return; }
      new IntersectionObserver((en) => en.forEach(e => {
        if (e.isIntersecting) { load(); if (!v.__paused) v.play().catch(() => {}); } else v.pause();
      }), { rootMargin: "200px 0px" }).observe(v);
    });
    const hero = $(".hero-full video");
    if (hero && !reduce) {
      const b = document.createElement("button");
      b.className = "v-toggle"; b.setAttribute("aria-label", "Pause background video"); b.textContent = "❚❚";
      b.addEventListener("click", () => {
        hero.__paused = !hero.__paused;
        hero.__paused ? hero.pause() : hero.play().catch(() => {});
        b.textContent = hero.__paused ? "▶" : "❚❚";
        b.setAttribute("aria-label", hero.__paused ? "Play background video" : "Pause background video");
      });
      $(".hero-full").appendChild(b);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    $$("[data-img]").forEach(el => { if (!el.src) { el.src = EH.img[el.dataset.img]; } });
    $$("[data-pimg]").forEach(el => { if (!el.src) { el.src = EH.progImg[el.dataset.pimg]; } });
    EHUI.refresh(document);
    bindVideos();
    bindStickyCta();
    bindTransitions();
  });
})();
