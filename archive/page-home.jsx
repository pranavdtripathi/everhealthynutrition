/* Homepage — 4 wireframe directions */

function HomeA() {
  // Direction A: Editorial / IOH-leaning — full-bleed hero, big serif headline, dark sections
  return (
    <Wire title="Home — Direction A: Editorial Authority" subtitle="HOME · 01 / 04" url="everhealthy.academy"
      caption={{ num: "A", text: "Premium editorial — large headlines, dark hero, narrative scroll." }}>
      <SiteNav activeName="" />
      {/* Hero */}
      <Section tone="dark" style={{ minHeight: 360 }}>
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div className="grow" style={{ maxWidth: '60%' }}>
            <div className="eyebrow" style={{ color: 'var(--paper-2)' }}>EverHealthy Nutrition Academy · Est. 2018</div>
            <h1 className="headline" style={{ color: 'var(--paper)' }}>Master <span className="squiggle">functional nutrition</span>.<br />Practice with confidence.</h1>
            <p className="lede" style={{ color: 'var(--paper-2)' }}>Evidence-based, systems-biology curriculum for the next generation of nutrition practitioners.</p>
            <div className="row" style={{ marginTop: 14 }}>
              <span className="btn primary">Book Discovery Call</span>
              <span className="btn ghost" style={{ color: 'var(--paper)', borderColor: 'var(--paper)' }}>Browse 6 Courses</span>
            </div>
          </div>
          <Ph kind="hero · clinical photography (mentor + student)" ratio="43" style={{ flex: 1, minWidth: 220 }} dark />
        </div>
        <div className="note-row">
          <Note>Hero photo style: muted, clinical, real practitioners — NOT stock food shots.</Note>
        </div>
      </Section>

      {/* Trust strip */}
      <Section tight tone="cream" label="Trust strip">
        <div className="g-5">
          {["1,200+ practitioners", "46 countries", "300+ biomarkers", "Trustpilot 4.9", "Featured in Forbes"].map(t => (
            <div key={t} className="card flat" style={{ padding: 8, textAlign: 'center', fontSize: 15 }}>{t}</div>
          ))}
        </div>
      </Section>

      {/* Course path — sequenced */}
      <Section label="Section · The Learning Path">
        <h2 className="headline" style={{ fontSize: 32 }}>A sequenced path, not a catalog.</h2>
        <p className="lede">Six courses, three depth levels — pick the entry point that fits where you are.</p>
        <div className="g-3" style={{ marginTop: 16 }}>
          {[
            { tag: "FOUNDATION", t: "Functional Nutrition Foundations", fee: "₹50,000", d: "12 mo · 6 EMI" },
            { tag: "FOUNDATION", t: "Blood Chemistry Analysis", fee: "₹25,000", d: "2 EMI · 300+ markers" },
            { tag: "APPLIED", t: "Applied Functional Nutrition", fee: "₹75,000", d: "60 modules · 6 EMI" },
            { tag: "APPLIED", t: "Advanced Functional Longevity", fee: "₹25,000", d: "45 days · 2 EMI" },
            { tag: "PROFESSIONAL", t: "Pro Cert. in Functional Nutrition", fee: "₹95,000", d: "1 yr · 12 EMI" },
            { tag: "ADVANCED", t: "Clinical Decision-Making", fee: "₹2,20,000", d: "6 mo · alumni only" },
          ].map(c => (
            <div key={c.t} className="card">
              <span className="tag">{c.tag}</span>
              <Ph ratio="169" kind="course mockup" />
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 700, lineHeight: 1.05 }}>{c.t}</div>
              <div className="mono" style={{ color: 'var(--muted)' }}>{c.d}</div>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 700 }}>{c.fee}</span>
                <span className="btn" style={{ fontSize: 15, padding: '4px 10px' }}>Explore →</span>
              </div>
            </div>
          ))}
        </div>
        <div className="note-row">
          <Note>Sequenced — Foundation → Applied → Pro → Advanced. Visual thread connects them.</Note>
          <Note>Advanced course gates only to 1-yr Pro grads.</Note>
        </div>
      </Section>

      {/* Conditions grid */}
      <Section tone="warm" label="Section · Conditions / Specialisations">
        <h2 className="headline" style={{ fontSize: 32 }}>Diet protocols by condition</h2>
        <div className="g-5">
          {["Gut Health", "Thyroid", "Diabetes Reversal", "Menopause", "Autoimmunity", "PCOD / Endo", "Detox", "Infertility", "Men's Health", "Pediatric"].map(c => (
            <div key={c} className="card" style={{ padding: 10, gap: 6 }}>
              <Ph ratio="1" kind={c} />
              <div style={{ fontSize: 17 }}>{c} <span style={{ color: 'var(--accent)' }}>→</span></div>
            </div>
          ))}
        </div>
      </Section>

      {/* Mastery teaser */}
      <Section label="Section · Mastery Programs">
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div className="grow">
            <h2 className="headline" style={{ fontSize: 32 }}>10 Mastery deep-dives</h2>
            <p className="lede">Single-topic intensives for graduates ready to specialise.</p>
            <div className="row" style={{ marginTop: 10 }}>
              {["Thyroid", "Reproductive", "Cardio-Metabolic", "Menopause", "Ramadan Fasting", "Functional Dental", "Inflammation", "Gut-Brain Axis", "Skin & Hair", "Circadian & Sleep"].map(m => (
                <span key={m} className="tag">{m}</span>
              ))}
            </div>
          </div>
          <Ph ratio="43" kind="mastery cohort" style={{ flex: 1, minWidth: 240 }} />
        </div>
      </Section>

      {/* Mentor */}
      <Section tone="cream" label="Section · Know Your Mentor">
        <div className="g-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="card">
              <Ph ratio="43" kind={`mentor ${i}`} />
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 19, fontWeight: 700 }}>Dr. Mentor Name</div>
              <div className="mono" style={{ color: 'var(--muted)' }}>CREDENTIAL · ROLE</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section label="Section · Student stories">
        <div className="g-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="card">
              <div className="mono">★★★★★</div>
              <Lines count={4} />
              <div className="row"><Ph ratio="1" style={{ width: 44, minHeight: 0 }} kind="" /><div><div style={{ fontSize: 17 }}>Practitioner Name</div><div className="mono" style={{ color: 'var(--muted)' }}>BATCH '25 · CITY</div></div></div>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section tone="dark">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2 className="headline" style={{ color: 'var(--paper)', fontSize: 36 }}>Not sure where to start?</h2>
          <span className="btn primary">Book Discovery Call</span>
        </div>
      </Section>

      <Footer />
      <StickyCTA />
    </Wire>
  );
}

function HomeB() {
  // Direction B: Assessment-funnel led — quiz hero
  return (
    <Wire title="Home — Direction B: Find Your Path" subtitle="HOME · 02 / 04" url="everhealthy.academy"
      caption={{ num: "B", text: "Assessment-led — interactive quiz hero routes visitors to the right course." }}>
      <Banner>FREE · 2-MIN COURSE FINDER · NO EMAIL REQUIRED</Banner>
      <SiteNav activeName="" />
      {/* Quiz hero */}
      <Section style={{ background: 'var(--paper)' }}>
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div className="grow" style={{ maxWidth: '50%' }}>
            <div className="eyebrow">For practitioners · For learners · For business</div>
            <h1 className="headline">Find the right<br />functional nutrition path<br />for <span className="squiggle">where you are.</span></h1>
            <p className="lede">A 2-minute guided quiz matches you to the course, mastery program, or condition protocol that fits.</p>
          </div>
          <div className="card" style={{ flex: 1, minWidth: 280, padding: 18, gap: 14 }}>
            <div className="mono">QUESTION 1 / 5</div>
            <div style={{ fontFamily: 'Caveat, cursive', fontSize: 26, fontWeight: 700 }}>I am a…</div>
            <div className="col" style={{ gap: 8 }}>
              {["Working nutritionist / dietician", "Doctor / allied health", "Health-curious individual", "Coaching corporate teams"].map(o => (
                <div key={o} className="card flat" style={{ padding: '8px 12px', cursor: 'pointer', fontSize: 17 }}>○ &nbsp;{o}</div>
              ))}
            </div>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span className="mono" style={{ color: 'var(--muted)' }}>● ○ ○ ○ ○</span>
              <span className="btn primary">Next →</span>
            </div>
          </div>
        </div>
        <div className="note-row">
          <Note>Funnel results route to: a course, a mastery, OR book-a-call. Always converts.</Note>
        </div>
      </Section>

      {/* Three audiences */}
      <Section tone="cream" label="Section · Three doors in">
        <div className="g-3">
          {[
            { k: "FOR PRACTITIONERS", t: "Upgrade your clinical toolkit", l: ["6 certifications", "Verifiable digital badges", "Alumni community"] },
            { k: "FOR LEARNERS", t: "Start your career here", l: ["Foundations course", "Blood chemistry basics", "1-yr access"] },
            { k: "FOR BUSINESS", t: "Train your team", l: ["Cohort discounts", "Custom protocols", "Discovery call"] },
          ].map(d => (
            <div key={d.k} className="card">
              <div className="mono" style={{ color: 'var(--accent)' }}>{d.k}</div>
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 24, fontWeight: 700 }}>{d.t}</div>
              <ul className="bullets">{d.l.map(x => <li key={x}>{x}</li>)}</ul>
              <span className="btn">Explore →</span>
            </div>
          ))}
        </div>
      </Section>

      {/* All courses grid */}
      <Section label="All 6 courses">
        <div className="g-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card">
              <Ph ratio="169" kind={`course ${i + 1}`} />
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 20, fontWeight: 700 }}>Course title here</div>
              <Lines count={2} />
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span className="tag">FOUNDATION</span>
                <span style={{ color: 'var(--accent)' }}>Explore →</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Conditions strip */}
      <Section tone="warm" label="Section · Conditions">
        <div className="g-5">
          {["Gut", "Thyroid", "Diabetes", "Menopause", "Autoimmune", "PCOD", "Detox", "Infertility", "Men's", "Pediatric"].map(c => (
            <div key={c} className="card" style={{ padding: 10, alignItems: 'center', textAlign: 'center' }}>
              <Ph ratio="1" kind={c} style={{ width: '100%' }} />
              <div style={{ fontSize: 16 }}>{c}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Mentor */}
      <Section label="Mentor + alumni teaser">
        <div className="row" style={{ alignItems: 'stretch' }}>
          <div className="card" style={{ flex: 1.2 }}>
            <Ph ratio="43" kind="founder portrait" />
            <div style={{ fontFamily: 'Caveat, cursive', fontSize: 24, fontWeight: 700 }}>Meet your mentor</div>
            <Lines count={3} />
          </div>
          <div className="card" style={{ flex: 1, background: 'var(--ink)', color: 'var(--paper)' }}>
            <div className="mono" style={{ color: 'var(--muted-2)' }}>ALUMNI · 1,200+</div>
            <div style={{ fontFamily: 'Caveat, cursive', fontSize: 24, fontWeight: 700 }}>Practitioners across 46 countries</div>
            <Ph dark ratio="169" kind="alumni map" />
          </div>
        </div>
      </Section>

      <Footer />
      <StickyCTA label="Take the 2-min quiz →" />
    </Wire>
  );
}

function HomeC() {
  // Direction C: Manifesto / story-driven — long vertical scroll w/ thread
  return (
    <Wire title="Home — Direction C: Manifesto Scroll" subtitle="HOME · 03 / 04" url="everhealthy.academy"
      caption={{ num: "C", text: "Story scroll — vertical thread connects problem → method → courses → outcome." }}>
      <SiteNav activeName="" />
      {/* Manifesto hero */}
      <Section style={{ minHeight: 380, background: 'var(--paper)' }}>
        <div className="eyebrow">A manifesto for practitioners</div>
        <h1 className="headline" style={{ fontSize: 60, maxWidth: '15ch' }}>Stop chasing symptoms.<br /><span className="squiggle">Start reading the body.</span></h1>
        <p className="lede" style={{ marginTop: 18, fontSize: 22 }}>Functional nutrition, taught as a clinical discipline — biomarkers, systems biology, root-cause reasoning.</p>
        <div className="row" style={{ marginTop: 18 }}>
          <span className="btn primary">Book Discovery Call</span>
          <span className="btn">Read our story ↓</span>
        </div>
      </Section>

      {/* Thread / steps */}
      <Section tone="cream" label="Section · How it works">
        <div className="thread">METHOD</div>
        <div className="g-4" style={{ alignItems: 'flex-start' }}>
          {[
            { n: "01", t: "Read the body", d: "300+ blood biomarkers, functional ranges." },
            { n: "02", t: "Find the root", d: "Systems-biology framework, not symptoms." },
            { n: "03", t: "Design protocols", d: "Personalised nutrition + lifestyle plans." },
            { n: "04", t: "Practice, certified", d: "Verifiable digital badge & alumni group." },
          ].map(s => (
            <div key={s.n} className="card" style={{ borderTop: '4px solid var(--accent)' }}>
              <Step n={s.n} accent />
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 24, fontWeight: 700 }}>{s.t}</div>
              <div style={{ fontSize: 16, lineHeight: 1.4 }}>{s.d}</div>
            </div>
          ))}
        </div>
        <div className="note-row">
          <Note>Vertical thread w/ circles connects steps when scrolling — IOH-style "thread" pattern.</Note>
        </div>
      </Section>

      {/* Featured flagship + others */}
      <Section label="Section · Featured course">
        <div className="row" style={{ alignItems: 'stretch' }}>
          <div className="card" style={{ flex: 1.5, background: 'var(--ink)', color: 'var(--paper)' }}>
            <span className="tag accent">FLAGSHIP · 1 YEAR</span>
            <h3 style={{ fontFamily: 'Caveat, cursive', fontSize: 36, margin: '4px 0' }}>Pro Certification in Functional Nutrition & Clinical Health Sciences</h3>
            <Ph dark ratio="169" kind="flagship hero" />
            <div className="mono">₹95,000 · 12 EMI · 1-YEAR ACCESS</div>
            <span className="btn primary" style={{ alignSelf: 'flex-start' }}>Curriculum →</span>
          </div>
          <div className="col" style={{ flex: 1 }}>
            {[
              { t: "Foundations", f: "₹50,000" },
              { t: "Blood Chemistry", f: "₹25,000" },
              { t: "Applied Nutrition", f: "₹75,000" },
              { t: "Longevity (45d)", f: "₹25,000" },
              { t: "Clinical Strategist", f: "₹2,20,000" },
            ].map(c => (
              <div key={c.t} className="card flat" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px' }}>
                <div style={{ fontSize: 18 }}>{c.t}</div>
                <div className="row"><span className="mono">{c.f}</span><span style={{ color: 'var(--accent)' }}>→</span></div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Conditions */}
      <Section tone="warm" label="Section · Conditions">
        <h2 className="headline" style={{ fontSize: 32 }}>Or, learn by condition.</h2>
        <div className="g-5">
          {["Gut", "Thyroid", "Diabetes", "Menopause", "Autoimmune", "PCOD", "Detox", "Infertility", "Men's", "Pediatric"].map(c => (
            <div key={c} className="card" style={{ padding: 10 }}><Ph ratio="1" kind={c} /><div style={{ fontSize: 16 }}>{c}</div></div>
          ))}
        </div>
      </Section>

      {/* Press / social proof */}
      <Section label="Section · Press">
        <div className="g-6">
          {Array.from({ length: 6 }).map((_, i) => <Ph key={i} h="sm" kind={`press logo ${i + 1}`} />)}
        </div>
      </Section>

      {/* Mastery */}
      <Section tone="dark" label="Section · Mastery (deep-dives)">
        <h2 className="headline" style={{ color: 'var(--paper)', fontSize: 32 }}>10 single-topic mastery programs.</h2>
        <div className="g-5">
          {["Thyroid", "Reproductive", "Cardio-Metabolic", "Menopause", "Ramadan", "Dental", "Inflammation", "Gut-Brain", "Skin & Hair", "Circadian"].map(m => (
            <Ph key={m} dark ratio="1" kind={m} />
          ))}
        </div>
      </Section>

      <Footer />
      <StickyCTA />
    </Wire>
  );
}

function HomeD() {
  // Direction D: Catalog-first — practical, dense, "browse fast"
  return (
    <Wire title="Home — Direction D: The Catalog" subtitle="HOME · 04 / 04" url="everhealthy.academy"
      caption={{ num: "D", text: "Catalog-first — for visitors who want to scan options fast and decide." }}>
      <SiteNav activeName="" />
      {/* Compact hero */}
      <Section tight>
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div className="eyebrow">EverHealthy Nutrition Academy</div>
            <h1 className="headline" style={{ fontSize: 44 }}>Functional nutrition, certified.</h1>
            <p className="lede">6 courses · 10 mastery programs · 10 condition protocols.</p>
          </div>
          <div className="row">
            <span className="btn">For Business</span>
            <span className="btn primary">Book Call</span>
          </div>
        </div>
      </Section>

      {/* Filter bar */}
      <Section tight tone="cream">
        <div className="row" style={{ alignItems: 'center' }}>
          <span className="mono" style={{ color: 'var(--muted)' }}>FILTER:</span>
          {["All", "Foundation", "Applied", "Professional", "Advanced", "Mastery", "Free"].map(f => (
            <span key={f} className={`tag ${f === 'All' ? 'dark' : ''}`}>{f}</span>
          ))}
          <span className="grow"></span>
          <span className="mono" style={{ color: 'var(--muted)' }}>SORT: PRICE ↑</span>
        </div>
      </Section>

      {/* Big course table */}
      <Section label="All courses">
        <div className="g-3">
          {[
            { t: "Foundations", l: "FOUNDATION", f: "₹50,000", d: "12 mo · 6 EMI" },
            { t: "Blood Chemistry", l: "FOUNDATION", f: "₹25,000", d: "2 EMI" },
            { t: "Applied Nutrition", l: "APPLIED", f: "₹75,000", d: "60 mod" },
            { t: "Longevity", l: "APPLIED", f: "₹25,000", d: "45 days" },
            { t: "Pro Certification", l: "PROFESSIONAL", f: "₹95,000", d: "1 yr · flagship" },
            { t: "Clinical Strategist", l: "ADVANCED", f: "₹2,20,000", d: "6 mo · alumni" },
          ].map(c => (
            <div key={c.t} className="card">
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <span className="tag">{c.l}</span>
                <span className="mono" style={{ color: 'var(--muted)' }}>{c.d}</span>
              </div>
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 26, fontWeight: 700, lineHeight: 1 }}>{c.t}</div>
              <Lines count={2} />
              <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1.2px dashed var(--ink-2)', paddingTop: 8 }}>
                <span style={{ fontFamily: 'Caveat, cursive', fontSize: 24, fontWeight: 700 }}>{c.f}</span>
                <span className="btn primary" style={{ fontSize: 15, padding: '4px 12px' }}>Enroll →</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Mastery + Conditions side-by-side */}
      <Section tone="cream">
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div className="grow" style={{ flex: 1 }}>
            <div className="label">10 Mastery Programs</div>
            <ul className="bullets">
              {["Thyroid", "Reproductive", "Cardio-Metabolic", "Menopause", "Ramadan Fasting", "Functional Dental", "Inflammation Reversal", "Gut-Brain Axis", "Skin & Hair", "Circadian & Sleep"].map(m => <li key={m}>{m} Mastery</li>)}
            </ul>
          </div>
          <div className="grow" style={{ flex: 1 }}>
            <div className="label">10 Condition Protocols</div>
            <ul className="bullets">
              {["Gut Health", "Thyroid Health", "Diabetes Reversal", "Menopause", "Autoimmunity", "PCOD / Endo / Adeno", "Detoxification", "Infertility", "Men's Health", "Pediatric"].map(c => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      {/* Exams + badges */}
      <Section label="Section · Assessment & Credentialing">
        <div className="g-3">
          {[
            { t: "Knowledge MCQ Exam", d: "Foundational knowledge check, timed." },
            { t: "Case Study Exam", d: "Apply protocols to real cases." },
            { t: "Clinical Protocol Design", d: "Capstone — design end-to-end protocol." },
          ].map(e => (
            <div key={e.t} className="card">
              <Step n="✓" accent />
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 700 }}>{e.t}</div>
              <div style={{ fontSize: 16 }}>{e.d}</div>
            </div>
          ))}
          <div className="card" style={{ background: 'var(--accent)', color: 'white', gridColumn: 'span 3' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div>
                <div className="mono" style={{ opacity: 0.9 }}>VERIFIABLE DIGITAL BADGES</div>
                <div style={{ fontFamily: 'Caveat, cursive', fontSize: 26, fontWeight: 700 }}>Practitioner credentials you can share & verify.</div>
              </div>
              <Ph ratio="1" style={{ width: 100, minHeight: 0, background: 'rgba(255,255,255,0.15)', borderColor: 'white', color: 'white' }} kind="badge" />
            </div>
          </div>
        </div>
      </Section>

      {/* Reviews wall */}
      <Section label="Reviews wall (masonry)">
        <div className="g-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card flat" style={{ background: i % 2 ? 'var(--paper-2)' : 'white' }}>
              <div className="mono">★★★★★</div>
              <Lines count={3 + (i % 3)} />
              <div className="mono" style={{ color: 'var(--muted)' }}>BATCH {2024 + (i % 2)} · CITY</div>
            </div>
          ))}
        </div>
      </Section>

      <Footer />
      <StickyCTA />
    </Wire>
  );
}

Object.assign(window, { HomeA, HomeB, HomeC, HomeD });
