/* Shared hi-fi components — exported to window */

function Nav({ active }) {
  const items = [
    { id: "about", label: "About" },
    { id: "courses", label: "Courses" },
    { id: "mastery", label: "Mastery" },
    { id: "conditions", label: "Specialisations" },
    { id: "certification", label: "Certification" },
    { id: "blog", label: "Blog" },
  ];
  return (
    <div className="nav glass">
      <div className="nav-logo">
        <img src="../assets/logo.png" alt="EverHealthy Nutrition Academy" className="nav-logo-img" />
      </div>
      <div className="nav-links">
        {items.map(i => <a key={i.id} className={`nav-link ${active === i.id ? 'active' : ''}`}>{i.label}</a>)}
      </div>
      <div className="row" style={{ gap: 10 }}>
        <a className="nav-link" style={{ fontSize: 13 }}>Login</a>
        <span className="nav-cta">Book discovery call →</span>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="footer">
      <div className="footer-grid">
        <div>
          <div style={{ marginBottom: 14 }}>
            <img src="../assets/logo-on-dark.png" alt="EverHealthy Nutrition Academy" className="footer-logo-img" />
          </div>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 16, maxWidth: 320 }}>
            India's institute for functional nutrition education. Training the next generation of root-cause practitioners.
          </p>
          <div className="disclaimer" style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.7)', fontSize: 12 }}>
            <div className="ico" style={{ width: 22, height: 22, fontSize: 13, background: '#d4a728' }}>!</div>
            <div>Educational content for trained practitioners. Not medical advice. Always consult a qualified healthcare provider.</div>
          </div>
        </div>
        <div>
          <h5>Learn</h5>
          <ul><li>All Courses</li><li>Mastery Programs</li><li>Specialisations</li><li>Free Resources</li></ul>
        </div>
        <div>
          <h5>Community</h5>
          <ul><li>Alumni Network</li><li>Student Reviews</li><li>Case Studies</li><li>Success Stories</li></ul>
        </div>
        <div>
          <h5>Trust</h5>
          <ul><li>Certifications</li><li>Digital Badges</li><li>Verify Credential</li><li>Accreditation</li></ul>
        </div>
        <div>
          <h5>Connect</h5>
          <ul><li>Contact</li><li>Newsletter</li><li>Instagram</li><li>YouTube</li></ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2026 EVERHEALTHY NUTRITION ACADEMY · ALL RIGHTS RESERVED</div>
        <div className="row" style={{ gap: 16 }}>
          <span>PRIVACY</span><span>TERMS</span><span>REFUND</span><span>DISCLAIMER</span>
        </div>
      </div>
    </div>
  );
}

function Page({ title, url, children }) {
  return (
    <div className="page">
      <div className="banner">EVERHEALTHY NUTRITION ACADEMY · COHORT 12 ENROLLING NOW · BOOK A DISCOVERY CALL</div>
      {children}
      <Footer />
    </div>
  );
}

// Decorative atmospheric orbs (frosted blurs that float behind content)
function Orbs({ tones = ["clay", "forest"], style }) {
  return (
    <>
      {tones.map((t, i) => (
        <div
          key={i}
          className={`orb ${t}`}
          data-parallax={(0.08 + i * 0.05).toFixed(2)}
          style={{
            width: 480 + i * 120,
            height: 480 + i * 120,
            top: `${10 + i * 30}%`,
            left: i % 2 === 0 ? `-10%` : 'auto',
            right: i % 2 === 1 ? `-8%` : 'auto',
            ...style,
          }}
        />
      ))}
    </>
  );
}
Object.assign(window, { Orbs });

// SVG iconography
const Glyph = {
  leaf: (
    <svg className="glyph" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20 C 4 10 12 4 20 4 C 20 12 14 20 4 20 Z"/><path d="M4 20 L 14 10"/>
    </svg>
  ),
  arrow: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12 L 19 12 M 13 6 L 19 12 L 13 18"/></svg>,
  spark: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M12 2 L 13.5 9 L 22 12 L 13.5 14.5 L 12 22 L 10.5 14.5 L 2 12 L 10.5 9 Z"/>
    </svg>
  ),
};

// Image placeholder with thematic gradient + label glyph
function Img({ tone = "sand", ratio = "4/3", style, kind, label, children }) {
  const cls = `img img-photo${tone ? ' ' + tone : ''}`;
  return (
    <div className={cls} data-ratio={ratio} style={style}>
      {children}
    </div>
  );
}

// Photo card with realistic vibe via layered gradients (clinical/hands/lab)
function Photo({ scene = "lab", ratio = "4/3", style, children }) {
  const scenes = {
    lab: 'radial-gradient(120% 80% at 30% 20%, #e8d8b8 0%, #c9a87a 35%, #6b4f2c 80%, #2a1d10 100%)',
    clinic: 'radial-gradient(110% 90% at 60% 25%, #f3e8d0 0%, #d4b894 30%, #5a4a3a 75%, #1c1612 100%)',
    forest: 'radial-gradient(120% 90% at 30% 30%, #82a07c 0%, #3e5e44 45%, #1f3b2c 80%, #0e1c14 100%)',
    rust: 'radial-gradient(110% 90% at 70% 30%, #f0c8a5 0%, #c4541e 45%, #5a1a0a 95%)',
    berry: 'radial-gradient(110% 90% at 35% 30%, #c98695 0%, #8b1d2e 50%, #2a0a10 100%)',
    sand: 'radial-gradient(120% 90% at 35% 35%, #f5e7c8 0%, #d9c9a3 50%, #8a7548 100%)',
    night: 'radial-gradient(120% 90% at 70% 30%, #4a5550 0%, #1d2b22 60%, #0f1a14 100%)',
    plate: 'radial-gradient(110% 90% at 50% 30%, #f1ede0 0%, #c5b89c 50%, #6b6047 100%)',
    cell: 'radial-gradient(circle at 30% 30%, #b04a26 0%, #8b1d2e 45%, #2c0e16 100%)',
  };
  return (
    <div className="img" data-ratio={ratio} style={{ background: scenes[scene] || scenes.lab, ...style }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 80% 80%, rgba(0,0,0,0.3), transparent 60%)' }}></div>
      {children}
    </div>
  );
}

Object.assign(window, { Nav, Footer, Page, Img, Photo, Glyph });
