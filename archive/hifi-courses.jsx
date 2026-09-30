/* Hi-fi Courses index + Course detail */

function HiFiCoursesIndex() {
  const courses = [
    { tag: "FOUNDATION", t: "Functional Nutrition Foundations", title: "Foundational Functional Health Practitioner",
      d: "Human Physiology, Blood Chemistry Analysis & Life-Stage Nutrition. The starting point for every practitioner.",
      price: "₹50,000", emi: "6 EMI", dur: "12 months · 1-yr access", mod: "4 areas", scene: "sand" },
    { tag: "FOUNDATION", t: "Blood Chemistry Analysis", title: "Functional Blood Chemistry Practitioner",
      d: "Advanced functional interpretation of 300+ biomarkers — beyond lab cut-offs, into root cause.",
      price: "₹25,000", emi: "2 EMI", dur: "3 months · 1-yr access", mod: "9 panels", scene: "berry" },
    { tag: "APPLIED", t: "Advanced Functional Nutrition", title: "Applied Functional Nutrition Practitioner",
      d: "Therapeutic diet design, 40+ case studies, supplementation protocols across organ systems.",
      price: "₹75,000", emi: "6 EMI", dur: "6 months · 1-yr access", mod: "60 modules", scene: "forest" },
    { tag: "APPLIED", t: "Clinical Nutrition Practice", title: "Clinical Nutrition Practitioner",
      d: "Patient intake, longitudinal care, clinic operations — turning the curriculum into a practice.",
      price: "₹85,000", emi: "8 EMI", dur: "6 months · 1-yr access", mod: "12 modules", scene: "plate" },
    { tag: "PROFESSIONAL", t: "Gut Health Practitioner Certification", title: "Gut Health Practitioner",
      d: "Microbiome, dysbiosis, IBS / IBD, leaky gut, SIBO — full clinical protocols.",
      price: "₹65,000", emi: "6 EMI", dur: "5 months · 1-yr access", mod: "8 modules", scene: "rust" },
    { tag: "ADVANCED", t: "Metabolic Health & Hormone Certification", title: "Metabolic & Hormone Specialist",
      d: "Insulin resistance, thyroid, sex hormones, adrenal — root-cause diagnostics & protocols.",
      price: "₹95,000", emi: "10 EMI", dur: "8 months · 1-yr access", mod: "14 modules", scene: "night" },
  ];
  return (
    <Page title="Courses" url="everhealthy.academy/courses">
      <Nav active="courses" />

      {/* Hero */}
      <div className="section" style={{ paddingBottom: 50 }}>
        <div style={{ maxWidth: 1000 }}>
          <div className="eyebrow">All certifications · 6 programs</div>
          <h1 className="h-display" style={{ marginTop: 22, marginBottom: 22, fontSize: 'clamp(40px, 5.4vw, 76px)' }}>
            The full <span className="italic" style={{ color: 'var(--clay)' }}>curriculum.</span><br />
            Sequenced. Examinable. Verifiable.
          </h1>
          <p className="lede" style={{ fontSize: 19 }}>
            Every certification includes one-year cohort access, three exams (MCQ, case study, protocol design), and a verifiable digital badge.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="section tight" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="row center" style={{ gap: 16 }}>
          <div className="kicker">FILTER BY LEVEL:</div>
          {["All", "Foundation", "Applied", "Professional", "Advanced"].map((f, i) => (
            <span key={f} className={`tag ${i === 0 ? 'dark' : ''}`} style={{ cursor: 'pointer' }}>{f}</span>
          ))}
          <span className="grow"></span>
          <div className="kicker">6 RESULTS · SORTED BY SEQUENCE</div>
        </div>
      </div>

      {/* List */}
      <div className="section">
        <div className="col" style={{ gap: 18 }}>
          {courses.map((c, i) => (
            <div key={c.t} className="card" style={{ flexDirection: 'row', gap: 28, alignItems: 'stretch', padding: 28 }}>
              <Photo scene={c.scene} ratio="" style={{ width: 280, flexShrink: 0, borderRadius: 12 }} />
              <div className="col grow" style={{ gap: 10 }}>
                <div className="row" style={{ gap: 8, alignItems: 'center' }}>
                  <span className="tag clay">{c.tag}</span>
                  <span className="tag">COURSE 0{i + 1}</span>
                  <span className="tag outline">{c.dur}</span>
                </div>
                <h3 style={{ fontSize: 32, lineHeight: 1.0 }}>{c.t}</h3>
                <div className="kicker" style={{ color: 'var(--ink-soft)' }}>PRACTITIONER TITLE: {c.title}</div>
                <p style={{ fontSize: 15, marginTop: 4 }}>{c.d}</p>
                <div className="row" style={{ gap: 16, marginTop: 8 }}>
                  <span className="tag outline">📋 MCQ Exam</span>
                  <span className="tag outline">⚕ Case Study</span>
                  <span className="tag outline">✎ Protocol Design</span>
                  <span className="tag outline">🏅 Digital Badge</span>
                </div>
              </div>
              <div className="col" style={{ width: 200, justifyContent: 'space-between', alignItems: 'flex-end', borderLeft: '1px solid var(--line)', paddingLeft: 24 }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 36, lineHeight: 1 }}>{c.price}</div>
                  <div className="kicker">{c.emi}</div>
                </div>
                <div className="col" style={{ gap: 8, width: '100%' }}>
                  <span className="btn primary" style={{ justifyContent: 'center' }}>Explore →</span>
                  <span className="btn ghost" style={{ justifyContent: 'center', fontSize: 13, padding: '10px 16px' }}>Brochure</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Path diagram */}
      <div className="section cream">
        <div className="eyebrow">Recommended sequence</div>
        <h2 style={{ marginTop: 14, marginBottom: 36 }}>Where to start, what to layer.</h2>
        <div className="thread">
          {[
            { n: "01", t: "Foundations", d: "Start here. Physiology + life-stage." },
            { n: "02", t: "Blood Chemistry", d: "Pair with #01. 300+ markers." },
            { n: "03", t: "Applied + Clinical", d: "Therapeutic diets · case work." },
            { n: "04", t: "Specialise", d: "Gut, Metabolic, or Mastery." },
          ].map((s, i) => (
            <div key={s.n} className={`step ${i === 0 ? 'active' : ''}`}>
              <div className="dot">{s.n}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section forest" style={{ paddingBottom: 60 }}>
        <h2 style={{ color: 'var(--bg)' }}>Not sure where to start?</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 18, maxWidth: 600, marginTop: 14 }}>Book a 20-minute call. We'll review your background and recommend the right entry point.</p>
        <div className="row" style={{ gap: 12, marginTop: 26 }}>
          <span className="btn primary lg">Book discovery call →</span>
          <span className="btn ghost-light lg">Compare all 6 courses</span>
        </div>
      </div>
    </Page>
  );
}

function HiFiCourseDetail() {
  return (
    <Page title="Course Detail" url="everhealthy.academy/courses/foundations">
      <Nav active="courses" />

      {/* Hero */}
      <div className="section" style={{ paddingBottom: 60 }}>
        <div className="kicker" style={{ marginBottom: 14 }}>COURSES / FUNCTIONAL NUTRITION FOUNDATIONS</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 60, alignItems: 'flex-start' }}>
          <div>
            <div className="row" style={{ gap: 8, marginBottom: 16 }}>
              <span className="tag clay">FOUNDATION</span>
              <span className="tag">COURSE 01</span>
              <span className="tag">12 MONTHS · 1-YR ACCESS</span>
            </div>
            <h1 className="h-display" style={{ fontSize: 'clamp(36px, 5vw, 68px)', marginBottom: 22 }}>
              Functional Nutrition <span className="italic" style={{ color: 'var(--clay)' }}>Foundations</span>
            </h1>
            <p className="lede" style={{ fontSize: 20, marginBottom: 20 }}>
              Human Physiology, Blood Chemistry Analysis & Life-Stage Nutrition. The starting point for every EverHealthy practitioner.
            </p>
            <div style={{ background: 'var(--bg-2)', border: '1px solid var(--line)', padding: '18px 22px', borderRadius: 12, marginBottom: 24 }}>
              <div className="kicker">PRACTITIONER TITLE AWARDED</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 24, marginTop: 4 }}>Foundational Functional Health Practitioner</div>
            </div>
            <div className="row" style={{ gap: 12 }}>
              <span className="btn primary lg">Enroll · ₹50,000 →</span>
              <span className="btn ghost lg">Download curriculum (PDF)</span>
            </div>
          </div>
          <div>
            <Photo scene="clinic" ratio="3/4" style={{ borderRadius: 16 }} />
          </div>
        </div>
      </div>

      {/* Sticky meta strip */}
      <div className="section tight cream" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="g5">
          {[
            ["DURATION", "12 months"],
            ["ACCESS", "1 year"],
            ["EMI", "6 instalments"],
            ["EXAMS", "MCQ · Case · Protocol"],
            ["BADGE", "Verifiable digital"],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="kicker">{k}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* In-page nav */}
      <div className="section tight" style={{ borderBottom: '1px solid var(--line)', position: 'sticky', top: 65, background: 'rgba(250,247,241,0.95)', backdropFilter: 'blur(10px)', zIndex: 3 }}>
        <div className="row" style={{ gap: 4 }}>
          {["Overview", "Curriculum", "Outcomes", "Mentors", "Exams", "Sample Cert", "Reviews", "FAQ"].map((t, i) => (
            <span key={t} style={{ padding: '8px 16px', borderRadius: 999, fontSize: 13, fontWeight: 500, cursor: 'pointer', background: i === 0 ? 'var(--ink)' : 'transparent', color: i === 0 ? 'var(--bg)' : 'var(--ink-soft)' }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Overview */}
      <div className="section">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 60 }}>
          <div>
            <div className="eyebrow">Program overview</div>
            <h2 style={{ marginTop: 14 }}>Build your scientific foundation.</h2>
          </div>
          <div>
            <p style={{ fontSize: 18, color: 'var(--ink-2)', marginBottom: 18 }}>
              This program builds a strong scientific foundation in functional nutrition and human health sciences, enabling students to understand the physiology of the human body, interpret blood chemistry, and apply nutrition across different life stages.
            </p>
            <p style={{ fontSize: 16 }}>
              Participants gain the ability to connect nutritional science with clinical biomarkers and physiological processes to support health and disease prevention.
            </p>
          </div>
        </div>
      </div>

      {/* Curriculum */}
      <div className="section cream">
        <div className="row between" style={{ alignItems: 'flex-end', marginBottom: 32 }}>
          <div>
            <div className="eyebrow">Curriculum</div>
            <h2 style={{ marginTop: 14 }}>Four areas. <span className="italic">Sequenced.</span></h2>
          </div>
        </div>
        <div className="acc">
          {[
            { n: "01", t: "Foundations of Nutrition", meta: "8 LESSONS · 12 HRS",
              body: "Macronutrients & micronutrients. Nutritional biochemistry fundamentals. Role of nutrition in health and disease prevention." },
            { n: "02", t: "Human Anatomy & Physiology", meta: "10 LESSONS · 18 HRS",
              body: "Structure and function of major body systems. Digestive, endocrine, immune, and metabolic physiology. How nutrition interacts with body systems." },
            { n: "03", t: "Blood Chemistry Analysis", meta: "14 LESSONS · 24 HRS",
              body: "Interpretation of 300+ blood biomarkers. Functional ranges vs conventional ranges. Clinical implications of abnormal markers. Linking blood markers with nutritional and metabolic imbalances." },
            { n: "04", t: "Life-Stage Functional Nutrition", meta: "12 LESSONS · 20 HRS",
              body: "Functional Pediatric Nutrition · Maternity Nutrition · Advanced Sports Nutrition. Nutrition strategies for growth, pregnancy, recovery and performance." },
          ].map((m, i) => (
            <React.Fragment key={m.n}>
              <div className={`acc-row ${i === 2 ? 'open' : ''}`}>
                <div className="num">{m.n}</div>
                <div className="ttl">{m.t}</div>
                <div className="meta">{m.meta}</div>
                <div className="chev">{i === 2 ? '–' : '+'}</div>
              </div>
              {i === 2 && <div className="acc-body">{m.body}</div>}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Outcomes */}
      <div className="section">
        <div className="row between" style={{ alignItems: 'flex-end', marginBottom: 30 }}>
          <div>
            <div className="eyebrow">Outcome</div>
            <h2 style={{ marginTop: 14 }}>What you'll be able to <span className="italic">do.</span></h2>
          </div>
        </div>
        <div className="g2">
          <ul className="checks">
            <li>Understand human physiology from a functional nutrition perspective</li>
            <li>Interpret blood chemistry markers and their nutritional implications</li>
            <li>Identify early metabolic dysfunction and micronutrient deficiencies</li>
          </ul>
          <ul className="checks">
            <li>Apply nutrition strategies across different life stages</li>
            <li>Build a scientific foundation for advanced functional nutrition training</li>
            <li>Earn the "Foundational Functional Health Practitioner" credential</li>
          </ul>
        </div>
      </div>

      {/* Exams + Cert sample */}
      <div className="section sand">
        <div className="row between" style={{ alignItems: 'flex-end', marginBottom: 36 }}>
          <div>
            <div className="eyebrow">Exams · Certification · Badge</div>
            <h2 style={{ marginTop: 14 }}>Three rigorous exams. One <span className="italic">verifiable</span> credential.</h2>
          </div>
        </div>
        <div className="g3">
          {[
            { n: "01", t: "Knowledge MCQ Exam", d: "120 questions · timed · open book on lab references. 70% pass mark.", icon: "📋" },
            { n: "02", t: "Case Study Exam", d: "Three real patient cases. Interpret labs, propose protocols, defend choices.", icon: "⚕" },
            { n: "03", t: "Clinical Protocol Design", d: "Capstone. Design an end-to-end 12-week nutrition protocol with rationale.", icon: "✎" },
          ].map(e => (
            <div key={e.t} className="card" style={{ background: 'var(--bg)' }}>
              <div style={{ fontSize: 36 }}>{e.icon}</div>
              <div className="kicker">EXAM {e.n}</div>
              <h4>{e.t}</h4>
              <p style={{ fontSize: 14 }}>{e.d}</p>
            </div>
          ))}
        </div>
        {/* Cert sample */}
        <div className="card" style={{ marginTop: 28, padding: 32, flexDirection: 'row', gap: 32, alignItems: 'center' }}>
          <div style={{ flexShrink: 0, width: 280, aspectRatio: '4/3', background: 'var(--bg)', border: '4px solid var(--ink)', borderRadius: 8, padding: 18, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="kicker" style={{ textAlign: 'center', color: 'var(--clay)' }}>CERTIFICATE OF COMPLETION</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 18, textAlign: 'center', marginTop: 8, fontStyle: 'italic' }}>This is to certify that</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22, textAlign: 'center', borderBottom: '1px solid var(--ink)', paddingBottom: 4, marginTop: 8 }}>Practitioner Name</div>
              <div style={{ fontSize: 11, textAlign: 'center', marginTop: 8 }}>has been awarded the title of</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 14, textAlign: 'center', color: 'var(--clay)' }}>Foundational Functional Health Practitioner</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, fontFamily: 'var(--mono)' }}>
              <div>ENA-2026-1842</div>
              <div>SANA KHAN, FOUNDER</div>
            </div>
          </div>
          <div className="grow">
            <div className="kicker">SAMPLE CERTIFICATE & DIGITAL BADGE</div>
            <h3 style={{ marginTop: 8, marginBottom: 12 }}>Verifiable. Shareable. Real.</h3>
            <p style={{ fontSize: 15 }}>Each practitioner receives a printed certificate plus a verifiable digital badge for LinkedIn, email signatures and clinic websites. Anyone can verify a credential's authenticity at <b>everhealthy.academy/verify</b>.</p>
            <div className="row" style={{ gap: 10, marginTop: 14 }}>
              <span className="btn ghost">View badge spec</span>
              <span className="btn ghost">Try verification →</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mentors */}
      <div className="section">
        <div className="eyebrow">Your mentors</div>
        <h2 style={{ marginTop: 14, marginBottom: 32 }}>Faculty for this course.</h2>
        <div className="g4">
          {[
            { n: "Dr. Sana Khan", r: "Lead Faculty", scene: "clinic" },
            { n: "Dr. Arvind Rao", r: "Blood Chemistry", scene: "berry" },
            { n: "Dr. Meera Krishnan", r: "Pediatric Nutrition", scene: "sand" },
            { n: "Dr. Rohan Shah", r: "Sports Nutrition", scene: "forest" },
          ].map(m => (
            <div key={m.n} className="card" style={{ padding: 16, gap: 12 }}>
              <Photo scene={m.scene} ratio="3/4" />
              <div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 19 }}>{m.n}</div>
                <div className="kicker">{m.r}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="section cream">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">Pricing & enrollment</div>
            <h2 style={{ marginTop: 14, marginBottom: 18 }}>One fee. <span className="italic">Six</span> instalments.</h2>
            <p style={{ fontSize: 16, marginBottom: 20 }}>EverHealthy now offers one-year cohort access (no lifetime). This keeps cohorts small, mentor time real, and the curriculum continuously updated.</p>
            <ul className="checks">
              <li>All 4 modules · 74 hours of recorded + live content</li>
              <li>Three proctored exams included</li>
              <li>Verifiable digital badge & printed certificate</li>
              <li>1 year of cohort access · weekly office hours</li>
              <li>Alumni group access on completion</li>
            </ul>
          </div>
          <div className="card" style={{ padding: 36, background: 'var(--ink)', color: 'var(--bg)', border: '1px solid var(--ink)' }}>
            <div className="kicker" style={{ color: 'var(--sand)' }}>FOUNDATIONS · COURSE 01</div>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 64, lineHeight: 1, marginTop: 12 }}>₹50,000</div>
            <div className="kicker" style={{ color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>OR 6 × ₹8,500 / MONTH</div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', margin: '24px 0' }}></div>
            <div className="col" style={{ gap: 10 }}>
              <span className="btn primary lg" style={{ justifyContent: 'center' }}>Enroll now →</span>
              <span className="btn ghost-light" style={{ justifyContent: 'center' }}>Apply for EMI plan</span>
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 18, textAlign: 'center' }}>Next cohort begins · 12 June 2026</div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="section">
        <div className="row between" style={{ alignItems: 'flex-end', marginBottom: 30 }}>
          <div>
            <div className="eyebrow">Common questions</div>
            <h2 style={{ marginTop: 14 }}>FAQ.</h2>
          </div>
        </div>
        <div className="acc" style={{ maxWidth: 900 }}>
          {[
            "Is this lifetime access?",
            "What's the EMI structure and refund policy?",
            "How long do exams take, and can I retake them?",
            "Is this credential recognised internationally?",
            "Can I switch to another course mid-program?",
            "Do I need a science background to enroll?",
          ].map((q, i) => (
            <div key={q} className="acc-row">
              <div className="num">{String(i + 1).padStart(2, '0')}</div>
              <div className="ttl" style={{ fontSize: 18 }}>{q}</div>
              <div className="meta"></div>
              <div className="chev">+</div>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="section tight" style={{ background: 'var(--bg-2)' }}>
        <div className="disclaimer" style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div className="ico">!</div>
          <div>
            <b style={{ color: '#3a2f08' }}>Important disclaimer.</b> This program is continuing-education for trained nutritionists, dieticians and allied health professionals. It does not constitute medical training, does not replace local licensure, and does not authorise the holder to diagnose or treat disease. Always consult a qualified healthcare provider for medical decisions.
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="section forest" style={{ paddingBottom: 60 }}>
        <div className="row between center" style={{ flexWrap: 'wrap', gap: 30 }}>
          <div>
            <div className="kicker" style={{ color: 'var(--sand)' }}>NEXT COHORT · 12 JUNE 2026</div>
            <h2 style={{ color: 'var(--bg)', marginTop: 8 }}>Ready to enroll?</h2>
          </div>
          <div className="row" style={{ gap: 12 }}>
            <span className="btn ghost-light lg">Discovery call</span>
            <span className="btn primary lg">Enroll · ₹50,000 →</span>
          </div>
        </div>
      </div>
    </Page>
  );
}

Object.assign(window, { HiFiCoursesIndex, HiFiCourseDetail });
