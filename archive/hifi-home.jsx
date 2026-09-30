/* Hi-fi Homepage — with motion */

function HiFiHome() {
  return (
    <Page title="Home" url="everhealthy.academy">
      <Nav active="" />

      {/* HERO */}
      <div className="section has-orbs" style={{ paddingTop: 56, paddingBottom: 48, overflow: 'hidden' }}>
        <Orbs tones={["clay", "sand"]} />
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48, alignItems: 'center' }}>
          <div>
            <div className="eyebrow" data-reveal="rise" style={{ '--d': '0ms' }}>India's Functional Nutrition Institute · Est. 2018</div>
            <h1 className="h-display" style={{ marginTop: 22, marginBottom: 26 }}>
              Train as a <span className="italic" style={{ color: 'var(--clay)' }}>functional</span><br />
              nutrition practitioner.<br />
              <span style={{ color: 'var(--ink-soft)' }}>Read the body.</span>
            </h1>
            <p className="lede" data-reveal="rise" style={{ '--d': '500ms', fontSize: 20, marginBottom: 32 }}>
              A clinical, systems-biology curriculum for nutritionists, doctors and allied-health professionals — built around 300+ blood biomarkers, root-cause reasoning, and one-year cohort access.
            </p>
            <div className="row" data-reveal="rise" style={{ '--d': '650ms', gap: 12, marginBottom: 28 }}>
              <span className="btn primary lg">Book a discovery call →</span>
              <span className="btn ghost lg">Browse the curriculum</span>
            </div>
            <div className="row" data-reveal="rise" style={{ '--d': '800ms', gap: 28, marginTop: 30 }}>
              <div className="stat"><div className="num counter">1,200+</div><div className="lab">Practitioners trained</div></div>
              <div className="stat"><div className="num counter">46</div><div className="lab">Countries</div></div>
              <div className="stat"><div className="num counter">300+</div><div className="lab">Blood biomarkers taught</div></div>
            </div>
          </div>
          <div className="collage-3d" data-reveal="tilt-r" style={{ '--d': '200ms', display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '150px 150px 150px', gap: 10 }}>
            <div className="img-zoom" style={{ gridRow: 'span 2', borderRadius: 14, overflow: 'hidden' }} data-parallax="0.15"><Photo scene="clinic" ratio="" /></div>
            <div className="img-zoom" style={{ borderRadius: 14, overflow: 'hidden' }} data-parallax="0.05"><Photo scene="forest" ratio="" /></div>
            <div className="img-zoom" style={{ borderRadius: 14, overflow: 'hidden' }} data-parallax="0.22"><Photo scene="rust" ratio="" /></div>
            <div className="img-zoom" style={{ gridColumn: 'span 2', borderRadius: 14, overflow: 'hidden' }} data-parallax="0.10"><Photo scene="lab" ratio="" /></div>
          </div>
        </div>
      </div>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, j) => (
            <React.Fragment key={j}>
              <span>Read the body <em>·</em></span>
              <span>Find the root <em>·</em></span>
              <span>Design the protocol <em>·</em></span>
              <span>Verify the outcome <em>·</em></span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* PRESS / TRUST */}
      <div className="section tight cream" data-reveal="fade" style={{ padding: '32px 56px' }}>
        <div className="row center" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
          <div className="kicker">FEATURED IN & RECOGNISED BY</div>
          <div className="logo-strip" style={{ flex: 1, justifyContent: 'flex-end' }}>
            <div className="lg-item">Forbes India</div>
            <div className="lg-item">Vogue Wellness</div>
            <div className="lg-item">YourStory</div>
            <div className="lg-item">CNBC TV18</div>
            <div className="lg-item">The Hindu</div>
          </div>
        </div>
      </div>

      {/* MANIFESTO BAND */}
      <div className="section forest has-orbs" style={{ overflow: 'hidden' }}>
        <Orbs tones={["forest", "berry"]} />
        <div style={{ maxWidth: 980 }}>
          <div className="eyebrow" data-reveal="rise" style={{ color: 'var(--sand)' }}>Our approach</div>
          <h2 className="h-anim" style={{ color: 'var(--bg)', marginTop: 22 }}>
            We don't <span className="italic" style={{ color: 'var(--sand)' }}>chase</span> symptoms.<br />
            We teach you to read the body.
          </h2>
          <p data-reveal="rise" style={{ '--d': '600ms', color: 'rgba(255,255,255,0.75)', fontSize: 19, marginTop: 26, maxWidth: 720 }}>
            Functional nutrition, taught as a clinical discipline. Six structured certifications, ten condition-specific masteries, one rigorous standard — verified through MCQ, case-study and protocol-design exams, and recognised in 46 countries through our alumni network.
          </p>
        </div>
      </div>

      {/* THE METHOD — thread */}
      <div className="section">
        <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 50 }}>
          <div>
            <div className="eyebrow">The method</div>
            <h2 className="h-anim" style={{ marginTop: 14 }}>How a practitioner is built.</h2>
          </div>
          <p className="lede" style={{ maxWidth: 380, margin: 0 }}>Every course in the academy follows the same clinical reasoning chain — from biomarker to protocol.</p>
        </div>
        <div className="thread">
          {[
            { n: "01", t: "Read the body", d: "Interpret 300+ blood markers in functional ranges, not lab cut-offs." },
            { n: "02", t: "Find the root", d: "Apply systems biology to connect dysfunction across organ systems." },
            { n: "03", t: "Design protocols", d: "Therapeutic diet, supplementation, lifestyle and timing protocols." },
            { n: "04", t: "Practice, verified", d: "Pass three exams. Earn a verifiable digital badge. Join alumni." },
          ].map((s, i) => (
            <div key={s.n} className={`step ${i === 0 ? 'active' : ''}`} data-reveal="rise" style={{ '--d': `${i * 140}ms` }}>
              <div className="dot">{s.n}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* COURSES */}
      <div className="section cream">
        <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 30 }}>
          <div>
            <div className="eyebrow">Six certifications</div>
            <h2 className="h-anim" style={{ marginTop: 14 }}>A sequenced learning <span className="italic">path.</span></h2>
          </div>
          <span className="btn ghost">View all courses →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { tag: "FOUNDATION", t: "Functional Nutrition Foundations", d: "Human physiology, blood chemistry & life-stage nutrition.", price: "₹50,000", emi: "6 EMI", scene: "sand" },
            { tag: "FOUNDATION", t: "Blood Chemistry Analysis", d: "Functional interpretation of 300+ biomarkers.", price: "₹25,000", emi: "2 EMI", scene: "berry" },
            { tag: "APPLIED", t: "Advanced Functional Nutrition", d: "Therapeutic diet design & 40+ case studies.", price: "₹75,000", emi: "6 EMI", scene: "forest" },
            { tag: "APPLIED", t: "Clinical Nutrition Practice", d: "Patient intake, follow-up & clinic operations.", price: "₹85,000", emi: "8 EMI", scene: "plate" },
            { tag: "PROFESSIONAL", t: "Gut Health Practitioner", d: "Microbiome, dysbiosis, IBS / IBD, leaky gut, SIBO.", price: "₹65,000", emi: "6 EMI", scene: "rust" },
            { tag: "ADVANCED", t: "Metabolic Health & Hormone", d: "Insulin, thyroid, sex hormones — root-cause approach.", price: "₹95,000", emi: "10 EMI", scene: "night" },
          ].map((c, i) => (
            <div key={c.t} className="card lift tilt-3d" data-reveal="rise" data-tilt="6" style={{ '--d': `${(i % 3) * 100}ms`, padding: 0, overflow: 'hidden', gap: 0 }}>
              <div className="img-zoom" style={{ overflow: 'hidden' }}><Photo scene={c.scene} ratio="16/9" /></div>
              <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="row" style={{ gap: 6, alignItems: 'center' }}>
                  <span className="tag clay" style={{ fontSize: 10 }}>{c.tag}</span>
                  <span className="tag" style={{ fontSize: 10 }}>1-YEAR</span>
                </div>
                <h3 style={{ fontSize: 20, lineHeight: 1.15, margin: 0 }}>{c.t}</h3>
                <p style={{ fontSize: 13, margin: 0, color: 'var(--ink-soft)' }}>{c.d}</p>
                <div className="row between" style={{ alignItems: 'baseline', borderTop: '1px solid var(--line)', paddingTop: 12, marginTop: 4 }}>
                  <div>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: 20 }}>{c.price}</div>
                    <div className="kicker" style={{ fontSize: 10 }}>{c.emi}</div>
                  </div>
                  <span style={{ color: 'var(--clay)', fontWeight: 600, fontSize: 13 }}>Explore →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PINNED 3D STACK DECK */}
      <HomeStackDeck />

      {/* MASTERY */}
      <div className="section dark has-orbs" style={{ overflow: 'hidden' }}>
        <Orbs tones={["berry", "forest"]} />
        <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 30 }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--sand)' }}>Mastery programs</div>
            <h2 className="h-anim" style={{ color: 'var(--bg)', marginTop: 14 }}>Ten deep-dives.<br />One clinical specialty at a time.</h2>
          </div>
          <span className="btn ghost-light">View all 10 masteries →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
          {[
            { t: "Thyroid", scene: "berry" },
            { t: "Reproductive Health", scene: "rust" },
            { t: "Cardio-Metabolic", scene: "forest" },
            { t: "Menopause", scene: "berry" },
            { t: "Ramadan Fasting", scene: "sand" },
            { t: "Functional Dental", scene: "plate" },
            { t: "Inflammation Reversal", scene: "rust" },
            { t: "Gut-Brain Axis", scene: "forest" },
            { t: "Skin & Hair Nutrition", scene: "sand" },
            { t: "Circadian & Sleep", scene: "night" },
          ].map((m, i) => (
            <div key={m.t} className="img-zoom" data-reveal="rise" style={{ '--d': `${(i % 4) * 90}ms`, position: 'relative', borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Photo scene={m.scene} ratio="4/3" />
              <div style={{ position: 'absolute', inset: 0, padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }}>
                <div className="kicker" style={{ color: 'rgba(255,255,255,0.6)' }}>MASTERY {String(i + 1).padStart(2, '0')}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--bg)', lineHeight: 1.05, marginTop: 4 }}>{m.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HORIZONTAL SCROLL BIOMARKERS */}
      <HomeBiomarkerRail />

      {/* CONDITIONS */}
      <div className="section sand">
        <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 30 }}>
          <div>
            <div className="eyebrow">Clinical specialisations</div>
            <h2 className="h-anim" style={{ marginTop: 14 }}>Or, learn by <span className="italic">condition.</span></h2>
            <p className="lede" style={{ marginTop: 12, maxWidth: 560 }}>Ten condition-specific landing pages — protocols, practitioners, root cause, evidence.</p>
          </div>
          <span className="btn ghost">All specialisations →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14 }}>
          {[
            { t: "Gut Health", scene: "forest" },
            { t: "Thyroid", scene: "berry" },
            { t: "Diabetes Reversal", scene: "rust" },
            { t: "Menopause", scene: "sand" },
            { t: "Autoimmunity", scene: "plate" },
            { t: "PCOD / Endo", scene: "clinic" },
            { t: "Detoxification", scene: "forest" },
            { t: "Infertility", scene: "berry" },
            { t: "Men's Health", scene: "night" },
            { t: "Pediatric", scene: "clinic" },
          ].map((c, i) => (
            <div key={c.t} className="card lift" data-reveal="rise" style={{ '--d': `${(i % 5) * 70}ms`, padding: 0, overflow: 'hidden', position: 'relative' }}>
              <div className="img-zoom" style={{ overflow: 'hidden' }}>
                <Photo scene={c.scene} ratio="4/3" />
              </div>
              <div style={{ position: 'absolute', inset: 0, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)' }}>
                <div className="kicker" style={{ color: 'rgba(255,255,255,0.65)', fontSize: 10 }}>SPEC {String(i + 1).padStart(2, '0')}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 17, color: 'var(--bg)', lineHeight: 1.1, marginTop: 4 }}>{c.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CERTIFICATION + EXAMS */}
      <div className="section">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 60, alignItems: 'center' }}>
          <div data-reveal="left">
            <div className="eyebrow">Certification process</div>
            <h2 className="h-anim" style={{ marginTop: 14, marginBottom: 22 }}>A practitioner credential, <span className="italic">earned —</span> not awarded.</h2>
            <p className="lede" style={{ marginBottom: 24 }}>
              Every certification is gated by three rigorous exams. Pass them, and you receive a verifiable digital badge plus a printed certificate — both link-checkable by employers, hospitals and clients.
            </p>
            <ul className="checks">
              <li><b>Knowledge MCQ Exam</b>&nbsp;— foundational concepts, timed.</li>
              <li><b>Case Study Exam</b>&nbsp;— apply protocols to real patient cases.</li>
              <li><b>Clinical Protocol Design</b>&nbsp;— capstone, end-to-end protocol.</li>
            </ul>
            <div className="row" style={{ gap: 12, marginTop: 26 }}>
              <span className="btn dark">See certification process →</span>
              <span className="btn ghost">Verify a credential</span>
            </div>
          </div>
          <div data-reveal="right" style={{ position: 'relative' }}>
            <div className="card tilt-3d" data-tilt="10" style={{ padding: 0, overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
              <Photo scene="sand" ratio="3/2" />
              <div style={{ padding: 28, background: 'var(--bg-2)' }}>
                <div className="row center" style={{ gap: 14 }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--clay)', color: 'white', display: 'grid', placeItems: 'center', fontFamily: 'var(--serif)', fontSize: 28 }}>e</div>
                  <div>
                    <div className="kicker">CERTIFIED</div>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: 20 }}>Foundational Functional Health Practitioner</div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>BADGE ID · ENA-2026-1842 · VERIFY ONLINE</div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ position: 'absolute', top: -16, right: -16, transform: 'rotate(6deg)', background: 'var(--clay)', color: 'white', padding: '8px 16px', borderRadius: 999, fontSize: 12, fontWeight: 600, boxShadow: 'var(--shadow)' }}>VERIFIABLE</div>
          </div>
        </div>
      </div>

      {/* JOURNEY LADDER */}
      <HomeJourneyLadder />

      {/* TESTIMONIALS */}
      <div className="section">
        <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 36 }}>
          <div>
            <div className="eyebrow">Student stories</div>
            <h2 className="h-anim" style={{ marginTop: 14 }}>From classroom to clinic.</h2>
          </div>
          <span className="btn ghost">All 200+ reviews →</span>
        </div>
        <div className="g3">
          {[
            { name: "Dr. Priya Menon", role: "Nutritionist · Kochi", quote: "The blood chemistry module alone transformed my practice. I now read patient panels in functional ranges and catch things conventional labs miss.", scene: "sand" },
            { name: "Aman Verma", role: "Endocrinologist · Delhi", quote: "Three exams. Real protocols. The capstone forced me to think clinically about nutrition for the first time in my 12-year career.", scene: "forest" },
            { name: "Lakshmi Iyer", role: "Wellness Coach · Singapore", quote: "Joined alumni after Pro Cert. The case discussions and mentor office hours are worth the program by themselves.", scene: "berry" },
          ].map((t, i) => (
            <div key={t.name} className="card lift tilt-3d" data-reveal="rise" data-tilt="5" style={{ '--d': `${i * 120}ms` }}>
              <div style={{ color: 'var(--clay)', letterSpacing: 4 }}>★★★★★</div>
              <div className="quote" style={{ fontSize: 20 }}>“{t.quote}”</div>
              <div className="row center" style={{ gap: 12, marginTop: 'auto' }}>
                <Photo scene={t.scene} ratio="1/1" style={{ width: 48, borderRadius: '50%' }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{t.name}</div>
                  <div className="kicker">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <HomeFAQ />

      {/* BLOG */}
      <div className="section cream" style={{ display: 'none' }}>
        <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 36 }}>
          <div>
            <div className="eyebrow">Insights & research</div>
            <h2 className="h-anim" style={{ marginTop: 14 }}>From the journal.</h2>
          </div>
          <span className="btn ghost">All articles →</span>
        </div>
        <div className="g3">
          {[
            { tag: "RESEARCH", title: "Reading thyroid panels — functional vs lab ranges", read: "12 MIN", scene: "berry" },
            { tag: "CASE STUDY", title: "From Hashimoto's to remission: a 9-month protocol", read: "8 MIN", scene: "forest" },
            { tag: "CURRICULUM", title: "Why we removed lifetime access (and what replaced it)", read: "5 MIN", scene: "sand" },
          ].map((a, i) => (
            <div key={a.title} className="card lift" data-reveal="rise" style={{ '--d': `${i * 120}ms` }}>
              <div className="img-zoom" style={{ borderRadius: 10, overflow: 'hidden' }}><Photo scene={a.scene} ratio="3/2" /></div>
              <span className="tag">{a.tag}</span>
              <h4 style={{ fontSize: 22 }}>{a.title}</h4>
              <div className="kicker" style={{ marginTop: 'auto' }}>{a.read} READ · BY DR. SANA KHAN</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA + DISCLAIMER */}
      <div className="section forest has-orbs" style={{ paddingBottom: 60, overflow: 'hidden' }}>
        <Orbs tones={["clay", "forest"]} />
        <div data-reveal="rise" style={{ maxWidth: 900 }}>
          <div className="eyebrow" style={{ color: 'var(--sand)' }}>Ready to begin?</div>
          <h2 className="h-anim" style={{ color: 'var(--bg)', marginTop: 14, marginBottom: 22 }}>
            Book a 20-minute discovery call.<br />
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>We'll help you choose the right starting point.</span>
          </h2>
          <div className="row" style={{ gap: 12 }}>
            <span className="btn primary lg">Book discovery call →</span>
            <span className="btn ghost-light lg">Download brochure (PDF)</span>
          </div>
        </div>
      </div>
    </Page>
  );
}

Object.assign(window, { HiFiHome });
