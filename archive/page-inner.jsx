/* Inner pages — Courses index, Course detail, Mastery hub, Conditions/diet, About, Blog */

function CoursesIndex() {
  const courses = [
    { t: "Functional Nutrition Foundations", l: "FOUNDATION", f: "₹50,000", d: "Human physiology · Blood chem · Life-stage nutrition", emi: "6 EMI" },
    { t: "Blood Chemistry Analysis", l: "FOUNDATION", f: "₹25,000", d: "300+ biomarkers · functional ranges", emi: "2 EMI" },
    { t: "Applied Functional Nutrition", l: "APPLIED", f: "₹75,000", d: "60 modules · 40 case studies · therapeutic diets", emi: "6 EMI" },
    { t: "Advanced Functional Longevity", l: "APPLIED", f: "₹25,000", d: "45-day intensive · cellular health · metabolic resilience", emi: "2 EMI" },
    { t: "Pro Cert. in Functional Nutrition", l: "PROFESSIONAL", f: "₹95,000", d: "1 yr · systems biology · flagship program", emi: "12 EMI" },
    { t: "Clinical Decision-Making", l: "ADVANCED", f: "₹2,20,000", d: "6 mo · alumni-only · clinical strategist", emi: "6 EMI" },
  ];
  return (
    <Wire title="Courses Index" subtitle="LEARN · /courses" url="everhealthy.academy/courses"
      caption={{ num: "1", text: "Catalog page — filterable, sequenced, with curriculum depth." }}>
      <SiteNav activeName="Courses" />
      <Section tone="cream" tight>
        <div className="eyebrow">Browse · 6 Certifications</div>
        <h1 className="headline" style={{ fontSize: 46 }}>The full curriculum.</h1>
        <p className="lede">Sequenced from Foundation → Advanced. All courses now include 1-year access, verifiable digital badges, and exams.</p>
      </Section>

      <Section tight>
        <div className="row">
          <span className="mono" style={{ color: 'var(--muted)' }}>FILTER:</span>
          {["All", "Foundation", "Applied", "Professional", "Advanced"].map((f, i) => (
            <span key={f} className={`tag ${i === 0 ? 'dark' : ''}`}>{f}</span>
          ))}
          <span className="grow"></span>
          <span className="mono" style={{ color: 'var(--muted)' }}>6 RESULTS</span>
        </div>
      </Section>

      <Section>
        <div className="col">
          {courses.map((c, i) => (
            <div key={c.t} className="card" style={{ flexDirection: 'row', gap: 18, alignItems: 'stretch' }}>
              <Ph ratio="43" kind="course thumb" style={{ width: 220 }} />
              <div className="col grow" style={{ gap: 8 }}>
                <div className="row"><span className="tag">{c.l}</span><span className="mono" style={{ color: 'var(--muted)' }}>{c.emi} · 1-yr access</span></div>
                <div style={{ fontFamily: 'Caveat, cursive', fontSize: 28, fontWeight: 700, lineHeight: 1 }}>{c.t}</div>
                <div style={{ fontSize: 17 }}>{c.d}</div>
                <div className="row" style={{ marginTop: 'auto' }}>
                  <span className="tag">Knowledge Exam</span>
                  <span className="tag">Case Study</span>
                  <span className="tag">Digital Badge</span>
                </div>
              </div>
              <div className="col" style={{ width: 160, justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div style={{ fontFamily: 'Caveat, cursive', fontSize: 30, fontWeight: 700, color: 'var(--ink)' }}>{c.f}</div>
                <span className="btn primary">Explore →</span>
              </div>
            </div>
          ))}
        </div>
        <div className="note-row">
          <Note>Course detail layout reused for all 6 — see "Course Detail" tab.</Note>
        </div>
      </Section>

      <Footer />
      <StickyCTA />
    </Wire>
  );
}

function CourseDetail() {
  return (
    <Wire title="Course Detail (Pro Certification — flagship)" subtitle="LEARN · /courses/professional-certification" url="everhealthy.academy/courses/pro-cert"
      caption={{ num: "2", text: "Course detail — same template applies to all 6 courses." }}>
      <SiteNav activeName="Courses" />

      {/* Hero */}
      <Section tone="dark">
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div className="grow" style={{ maxWidth: '60%' }}>
            <span className="tag accent">FLAGSHIP · 1 YEAR</span>
            <h1 className="headline" style={{ color: 'var(--paper)', fontSize: 46, marginTop: 10 }}>Professional Certification in Functional Nutrition & Clinical Health Sciences</h1>
            <p className="lede" style={{ color: 'var(--paper-2)' }}>Systems Biology Functional Nutrition Practitioner — comprehensive 1-year clinical training.</p>
            <div className="row" style={{ marginTop: 14 }}>
              <span className="btn primary">Enroll · ₹95,000</span>
              <span className="btn ghost" style={{ color: 'var(--paper)', borderColor: 'var(--paper)' }}>Download Brochure ↓</span>
            </div>
          </div>
          <Ph dark ratio="43" kind="hero · clinical" style={{ flex: 1 }} />
        </div>
      </Section>

      {/* Sticky course meta strip */}
      <Section tight tone="cream">
        <div className="g-5">
          {[
            ["Duration", "1 year"],
            ["Modules", "All 6 areas"],
            ["EMI", "12 instalments"],
            ["Access", "1-yr (no lifetime)"],
            ["Title", "Sys-Biology Practitioner"],
          ].map(([k, v]) => (
            <div key={k} className="card flat" style={{ padding: 10 }}>
              <div className="mono" style={{ color: 'var(--muted)', fontSize: 10 }}>{k.toUpperCase()}</div>
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 19, fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* In-page nav */}
      <Section tight>
        <div className="row">
          {["Overview", "Curriculum", "Outcomes", "Mentors", "Exams & Badge", "FAQ", "Sample Cert"].map((t, i) => (
            <span key={t} className={`tag ${i === 0 ? 'dark' : ''}`}>{t}</span>
          ))}
        </div>
      </Section>

      {/* Curriculum modules */}
      <Section label="Curriculum · 6 areas">
        <div className="col">
          {[
            "1 · Foundations of Nutrition & Human Biology",
            "2 · Functional Blood Chemistry Analysis (300+ markers)",
            "3 · Functional Nutrition Science",
            "4 · Life-Stage Nutrition (Pediatric · Maternity)",
            "5 · Advanced Sports & Performance Nutrition",
            "6 · Advanced Therapeutic Diet Strategies",
          ].map((m, i) => (
            <div key={m} className="card flat" style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Step n={String(i + 1).padStart(2, '0')} accent={i === 0} />
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 700 }}>{m.split(' · ')[1]}</div>
              <span className="grow"></span>
              <span className="mono" style={{ color: 'var(--muted)' }}>EXPAND ▾</span>
            </div>
          ))}
        </div>
        <div className="note-row">
          <Note>Accordion expand reveals sub-modules + sample lessons.</Note>
        </div>
      </Section>

      {/* Outcomes */}
      <Section tone="warm" label="What you'll be able to do">
        <div className="g-2">
          <ul className="bullets">
            <li>Apply systems biology in functional health practice</li>
            <li>Interpret advanced blood chemistry reports</li>
            <li>Conduct root-cause analysis for chronic diseases</li>
          </ul>
          <ul className="bullets">
            <li>Design personalised therapeutic nutrition protocols</li>
            <li>Integrate nutrition + lifestyle + supplementation</li>
            <li>Earn the "Systems Biology Practitioner" title + badge</li>
          </ul>
        </div>
      </Section>

      {/* Exams */}
      <Section label="Exams & Credentialing">
        <div className="g-3">
          {["Knowledge MCQ Exam", "Case Study Exam", "Clinical Protocol Design Exam"].map(e => (
            <div key={e} className="card"><Step n="✓" /><div style={{ fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 700 }}>{e}</div><Lines count={2} /></div>
          ))}
        </div>
        <div className="card" style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 18 }}>
          <Ph ratio="1" style={{ width: 110, minHeight: 0 }} kind="badge mockup" />
          <div className="grow">
            <div className="mono" style={{ color: 'var(--muted)' }}>VERIFIABLE DIGITAL BADGE</div>
            <div style={{ fontFamily: 'Caveat, cursive', fontSize: 24, fontWeight: 700 }}>Shareable, link-verifiable practitioner credential.</div>
          </div>
          <Ph ratio="43" kind="sample certificate" style={{ width: 200 }} />
        </div>
      </Section>

      {/* Mentors */}
      <Section tone="cream" label="Your mentors">
        <div className="g-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="card"><Ph ratio="43" kind={`mentor ${i}`} /><div style={{ fontSize: 17, fontWeight: 700 }}>Dr. Mentor {i}</div><div className="mono" style={{ color: 'var(--muted)' }}>CREDENTIAL</div></div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section label="FAQ">
        <div className="col">
          {["Is this lifetime access?", "What's the EMI structure?", "How long do exams take?", "Is this recognised internationally?", "Can I switch courses?"].map(q => (
            <div key={q} className="card flat" style={{ flexDirection: 'row', justifyContent: 'space-between', padding: '10px 14px' }}>
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 19 }}>{q}</div>
              <span className="mono" style={{ color: 'var(--muted)' }}>+</span>
            </div>
          ))}
        </div>
        <div className="note-row">
          <Note>Strong disclaimer block at end: "this is education, not a license to practice medicine."</Note>
        </div>
      </Section>

      {/* Closer */}
      <Section tone="dark">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div>
            <div className="mono" style={{ color: 'var(--paper-2)' }}>NEXT BATCH · JUNE 2026</div>
            <h2 className="headline" style={{ color: 'var(--paper)', fontSize: 36 }}>Ready to enroll?</h2>
          </div>
          <div className="row">
            <span className="btn ghost" style={{ color: 'var(--paper)', borderColor: 'var(--paper)' }}>Discovery Call</span>
            <span className="btn primary">Enroll · ₹95,000</span>
          </div>
        </div>
      </Section>

      <Footer />
      <StickyCTA label="₹95,000 · Enroll →" />
    </Wire>
  );
}

function MasteryHub() {
  const programs = ["Thyroid", "Reproductive", "Cardio-Metabolic", "Menopause", "Ramadan Fasting", "Functional Dental", "Inflammation Reversal", "Functional Gut-Brain Axis", "Skin & Hair Nutrition", "Circadian Rhythm & Sleep"];
  return (
    <Wire title="Mastery Hub" subtitle="MASTERY · /mastery" url="everhealthy.academy/mastery"
      caption={{ num: "3", text: "Mastery hub — 10 single-topic deep-dives, alumni-priced." }}>
      <SiteNav activeName="Mastery" />

      <Section tone="dark">
        <div className="eyebrow" style={{ color: 'var(--paper-2)' }}>Mastery Programs · for graduates</div>
        <h1 className="headline" style={{ color: 'var(--paper)', fontSize: 50 }}>Go deep. <span className="squiggle">One topic at a time.</span></h1>
        <p className="lede" style={{ color: 'var(--paper-2)' }}>Single-topic intensives for practitioners who want to specialise after Pro Certification.</p>
      </Section>

      <Section label="10 Mastery programs">
        <div className="g-3">
          {programs.map((p, i) => (
            <div key={p} className="card">
              <Ph ratio="169" kind={p} />
              <span className="tag">MASTERY {String(i + 1).padStart(2, '0')}</span>
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 24, fontWeight: 700 }}>{p} Mastery</div>
              <Lines count={2} />
              <div className="row" style={{ justifyContent: 'space-between', borderTop: '1.2px dashed var(--ink-2)', paddingTop: 8 }}>
                <span className="mono" style={{ color: 'var(--muted)' }}>4–6 WEEKS</span>
                <span style={{ color: 'var(--accent)' }}>Explore →</span>
              </div>
            </div>
          ))}
        </div>
        <div className="note-row">
          <Note>Each card → its own landing page (10 total). Same template.</Note>
        </div>
      </Section>

      <Section tone="cream" label="Why mastery">
        <div className="g-3">
          {[
            { t: "Deep, not broad", d: "One condition, fully covered." },
            { t: "Clinical-grade", d: "Protocols you can apply on Monday." },
            { t: "Cohort + alumni", d: "Live discussions, case reviews." },
          ].map(b => (
            <div key={b.t} className="card"><div style={{ fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 700 }}>{b.t}</div><div style={{ fontSize: 16 }}>{b.d}</div></div>
          ))}
        </div>
      </Section>

      <Footer />
      <StickyCTA />
    </Wire>
  );
}

function ConditionPage() {
  return (
    <Wire title="Condition / Diet Landing — Gut Health (template for 10)" subtitle="CONDITIONS · /conditions/gut-health" url="everhealthy.academy/conditions/gut-health"
      caption={{ num: "4", text: "Condition page — same template for all 10: Gut, Thyroid, Diabetes, Menopause, Autoimmune, PCOD, Detox, Infertility, Men's, Pediatric." }}>
      <SiteNav activeName="Conditions" />

      <Section tone="cream">
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <div className="grow" style={{ maxWidth: '55%' }}>
            <div className="mono" style={{ color: 'var(--muted)' }}>CONDITIONS / SPECIALISATIONS</div>
            <h1 className="headline" style={{ fontSize: 56 }}>Gut Health.</h1>
            <p className="lede">Functional protocols for dysbiosis, IBS, leaky gut, SIBO. Evidence-led, root-cause first.</p>
            <div className="row"><span className="btn primary">Book a Discovery Call</span><span className="btn">Related Course →</span></div>
          </div>
          <Ph ratio="43" kind="condition hero" style={{ flex: 1, minWidth: 240 }} />
        </div>
      </Section>

      <Section label="What we address">
        <div className="g-4">
          {["Dysbiosis", "IBS / IBD", "Leaky Gut", "SIBO / SIFO", "Food sensitivities", "GERD", "Constipation", "Microbiome imbalance"].map(t => (
            <div key={t} className="card flat" style={{ padding: 10 }}>● &nbsp;{t}</div>
          ))}
        </div>
      </Section>

      <Section tone="warm" label="Functional approach">
        <div className="g-4">
          {[
            { n: "01", t: "Test", d: "Stool, blood, food sensitivity" },
            { n: "02", t: "Read", d: "Functional ranges, root cause" },
            { n: "03", t: "Protocol", d: "Diet · supplements · lifestyle" },
            { n: "04", t: "Track", d: "Re-test, refine, sustain" },
          ].map(s => (
            <div key={s.n} className="card"><Step n={s.n} accent /><div style={{ fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 700 }}>{s.t}</div><div style={{ fontSize: 16 }}>{s.d}</div></div>
          ))}
        </div>
      </Section>

      <Section label="Related learning">
        <div className="g-3">
          {[
            { t: "Applied Functional Nutrition", k: "COURSE" },
            { t: "Functional Gut-Brain Axis Mastery", k: "MASTERY" },
            { t: "Blood Chemistry Analysis", k: "COURSE" },
          ].map(c => (
            <div key={c.t} className="card"><Ph ratio="169" kind={c.k} /><span className="tag">{c.k}</span><div style={{ fontSize: 19, fontWeight: 700, fontFamily: 'Caveat, cursive' }}>{c.t}</div></div>
          ))}
        </div>
      </Section>

      <Section tone="dark" label="Practitioner stories">
        <div className="g-2">
          {[1, 2].map(i => (
            <div key={i} className="card dark"><div className="mono" style={{ color: 'var(--paper-2)' }}>★★★★★</div><Lines count={3} /><div className="mono" style={{ color: 'var(--muted-2)' }}>NUTRITIONIST · '25</div></div>
          ))}
        </div>
      </Section>

      <Section label="Disclaimer">
        <div className="card" style={{ background: '#fff3a8' }}>
          <div className="mono">⚠ DISCLAIMER</div>
          <div style={{ fontSize: 16, lineHeight: 1.4 }}>This page describes educational protocols for trained practitioners. Not medical advice. Always consult a qualified healthcare provider. EverHealthy does not diagnose or treat disease.</div>
        </div>
      </Section>

      <Footer />
      <StickyCTA />
    </Wire>
  );
}

function AboutPage() {
  return (
    <Wire title="About / Our Story" subtitle="ABOUT · /about" url="everhealthy.academy/about"
      caption={{ num: "5", text: "About — story, mentors, alumni community, disclaimers." }}>
      <SiteNav activeName="About" />

      <Section>
        <div className="eyebrow">Est. 2018 · India · 46 countries</div>
        <h1 className="headline" style={{ fontSize: 64, maxWidth: '14ch' }}>We train the practitioners who <span className="squiggle">read the body.</span></h1>
      </Section>

      <Section tone="cream" label="Our story · timeline">
        <div className="col">
          {[
            ["2018", "EverHealthy founded — first foundational batch."],
            ["2021", "Pro Certification launched · systems-biology."],
            ["2023", "Mastery deep-dives · 10 specialisations."],
            ["2025", "Alumni group · 1,200+ practitioners worldwide."],
          ].map(([y, d]) => (
            <div key={y} className="card flat" style={{ flexDirection: 'row', gap: 18, alignItems: 'center' }}>
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 36, fontWeight: 700, color: 'var(--accent)', minWidth: 80 }}>{y}</div>
              <div style={{ fontSize: 18 }}>{d}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section label="Know your mentor & team">
        <div className="g-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card"><Ph ratio="43" kind={`team ${i + 1}`} /><div style={{ fontSize: 17, fontWeight: 700 }}>Name Here</div><div className="mono" style={{ color: 'var(--muted)' }}>ROLE · CREDENTIAL</div></div>
          ))}
        </div>
      </Section>

      <Section tone="dark" label="Alumni community">
        <div className="row" style={{ alignItems: 'stretch', gap: 18 }}>
          <div className="grow">
            <h2 className="headline" style={{ color: 'var(--paper)', fontSize: 40 }}>1,200+ practitioners.<br />46 countries.</h2>
            <p className="lede" style={{ color: 'var(--paper-2)' }}>Private alumni group · case discussions · mentor office hours · job board.</p>
          </div>
          <Ph dark ratio="43" kind="alumni map / event" style={{ flex: 1 }} />
        </div>
      </Section>

      <Section label="Disclaimers">
        <div className="card" style={{ background: '#fff3a8' }}>
          <div className="mono">⚠ STRONG DISCLAIMER</div>
          <Lines count={3} />
          <div style={{ fontSize: 14 }}>EverHealthy provides educational content for trained practitioners. Nothing here constitutes medical advice. We do not diagnose or treat disease. Certifications are continuing-education credentials and do not replace local licensure.</div>
        </div>
      </Section>

      <Footer />
      <StickyCTA />
    </Wire>
  );
}

function BlogIndex() {
  return (
    <Wire title="Blog & Newsletter" subtitle="BLOG · /blog" url="everhealthy.academy/blog"
      caption={{ num: "6", text: "Blog index — featured + grid + newsletter capture." }}>
      <SiteNav activeName="Blog" />

      <Section>
        <div className="eyebrow">Insights · Research notes · Case breakdowns</div>
        <h1 className="headline" style={{ fontSize: 50 }}>Practical functional nutrition writing.</h1>
      </Section>

      <Section label="Featured">
        <div className="row" style={{ alignItems: 'stretch' }}>
          <div className="card grow" style={{ flex: 2 }}>
            <Ph ratio="169" kind="featured article" />
            <span className="tag">RESEARCH</span>
            <div style={{ fontFamily: 'Caveat, cursive', fontSize: 30, fontWeight: 700 }}>Reading thyroid panels — functional vs lab ranges</div>
            <div className="mono" style={{ color: 'var(--muted)' }}>BY DR. NAME · 12 MIN READ</div>
          </div>
          <div className="col" style={{ flex: 1 }}>
            {[1, 2, 3].map(i => (
              <div key={i} className="card flat"><span className="tag">CASE STUDY</span><div style={{ fontSize: 19, fontWeight: 700, fontFamily: 'Caveat, cursive' }}>Article title goes here for case {i}</div><div className="mono" style={{ color: 'var(--muted)' }}>5 MIN READ</div></div>
            ))}
          </div>
        </div>
      </Section>

      <Section tight tone="cream">
        <div className="row">
          <span className="mono" style={{ color: 'var(--muted)' }}>FILTER:</span>
          {["All", "Research", "Case Studies", "Curriculum", "Alumni Stories", "Newsletter"].map((f, i) => (
            <span key={f} className={`tag ${i === 0 ? 'dark' : ''}`}>{f}</span>
          ))}
        </div>
      </Section>

      <Section label="Latest articles">
        <div className="g-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card">
              <Ph ratio="169" kind={`article ${i + 1}`} />
              <span className="tag">{["RESEARCH", "CASE STUDY", "CURRICULUM"][i % 3]}</span>
              <div style={{ fontFamily: 'Caveat, cursive', fontSize: 22, fontWeight: 700 }}>Article title {i + 1} — short headline here</div>
              <Lines count={2} />
              <div className="mono" style={{ color: 'var(--muted)' }}>BY AUTHOR · APR 2026 · 6 MIN</div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="dark">
        <div className="row" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div className="mono" style={{ color: 'var(--paper-2)' }}>NEWSLETTER · MONTHLY</div>
            <h2 className="headline" style={{ color: 'var(--paper)', fontSize: 32 }}>Get one deep-dive per month.</h2>
          </div>
          <div className="row">
            <input className="card" style={{ minWidth: 240, padding: '10px 14px', fontFamily: 'Caveat, cursive', fontSize: 18 }} placeholder="your@email.com" />
            <span className="btn primary">Subscribe →</span>
          </div>
        </div>
      </Section>

      <Footer />
      <StickyCTA />
    </Wire>
  );
}

Object.assign(window, { CoursesIndex, CourseDetail, MasteryHub, ConditionPage, AboutPage, BlogIndex });
