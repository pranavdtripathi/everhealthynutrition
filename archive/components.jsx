/* Shared wireframe primitives — globalized to window for cross-script access */

// ───── Browser-style frame for each wireframe ─────
function Wire({ title, subtitle, url, children, caption }) {
  return (
    <div>
      <div className="wire">
        <span className="crop tl"></span>
        <span className="crop tr"></span>
        <span className="crop bl"></span>
        <span className="crop br"></span>
        <div className="wire-header">
          <div className="title">{title}</div>
          <div className="subtitle">{subtitle}</div>
        </div>
        {url && (
          <div className="browser-bar">
            <span className="dot"></span><span className="dot"></span><span className="dot"></span>
            <span className="url">{url}</span>
          </div>
        )}
        <div className="wire-body">{children}</div>
      </div>
      {caption && <div className="wire-caption"><span className="num">{caption.num}</span><span>{caption.text}</span></div>}
    </div>
  );
}

// ───── Site nav (consistent across pages) ─────
function SiteNav({ activeName }) {
  const items = ["About", "Courses", "Mastery", "Conditions", "Blog"];
  return (
    <div className="nav">
      <div className="nav-logo">
        <div className="nav-logo-mark">e</div>
        EverHealthy
      </div>
      <div className="nav-links">
        {items.map(i => (
          <a key={i} className="nav-link" style={{ textDecoration: i === activeName ? 'underline wavy var(--accent)' : 'none' }}>{i}</a>
        ))}
        <a className="nav-link">Contact</a>
      </div>
      <div className="nav-cta">Book Discovery Call →</div>
    </div>
  );
}

// ───── Footer ─────
function Footer() {
  return (
    <div className="footer">
      <div>
        <div style={{ fontFamily: 'Caveat, cursive', fontSize: 26, fontWeight: 700, marginBottom: 10 }}>EverHealthy</div>
        <p style={{ fontFamily: 'Caveat, cursive', fontSize: 17, lineHeight: 1.4, margin: 0, opacity: 0.85 }}>Functional nutrition academy. Evidence-based education for practitioners.</p>
        <div style={{ marginTop: 14 }} className="annotation">⚠ Strong disclaimer block lives here — this is education, not medical advice.</div>
      </div>
      <div>
        <h5>Learn</h5>
        <ul><li>Courses</li><li>Mastery Programs</li><li>Exams & Badges</li><li>Alumni</li></ul>
      </div>
      <div>
        <h5>Conditions</h5>
        <ul><li>Gut · Thyroid</li><li>Diabetes Reversal</li><li>PCOD · Menopause</li><li>+ 6 more</li></ul>
      </div>
      <div>
        <h5>Connect</h5>
        <ul><li>Book a Call</li><li>Email · Phone</li><li>Instagram · YT</li><li>Newsletter</li></ul>
      </div>
    </div>
  );
}

// ───── Annotation sticky note ─────
function Note({ children }) { return <div className="annotation">{children}</div>; }

// ───── Section wrapper ─────
function Section({ tone, label, children, style, tight }) {
  const cls = ["section"];
  if (tone === 'dark') cls.push('dark');
  if (tone === 'cream') cls.push('cream');
  if (tone === 'warm') cls.push('warm');
  if (tight) cls.push('tight');
  return (
    <div className={cls.join(' ')} style={style}>
      {label && <div className="label">{label}</div>}
      {children}
    </div>
  );
}

// ───── Placeholder image with caption ─────
function Ph({ kind = "image", h, ratio, dark, style }) {
  const cls = ["placeholder"];
  if (h === 'hero') cls.push('hero');
  if (h === 'tall') cls.push('tall');
  if (h === 'med') cls.push('med');
  if (h === 'sm') cls.push('sm');
  if (ratio) cls.push(`ratio-${ratio}`);
  if (dark) cls.push('dark');
  return (
    <div className={cls.join(' ')} style={style}><span>{kind}</span></div>
  );
}

// ───── Banner strip ─────
function Banner({ children }) { return <div className="banner-strip">{children}</div>; }

// ───── Sticky CTA pill (overlay) ─────
function StickyCTA({ label = "Book a discovery call →" }) {
  return <div className="sticky-pill">{label}</div>;
}

// ───── Lines (filler text) ─────
function Lines({ count = 3 }) {
  return (
    <div className="lines">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`line ${i === count - 1 ? 'short' : i % 2 ? 'med' : ''}`}></div>
      ))}
    </div>
  );
}

// ───── Step pill ─────
function Step({ n, accent }) {
  return <div className={`step-num ${accent ? 'accent' : ''}`}>{n}</div>;
}

Object.assign(window, { Wire, SiteNav, Footer, Note, Section, Ph, Banner, StickyCTA, Lines, Step });
