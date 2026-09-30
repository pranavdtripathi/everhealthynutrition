/* Hi-fi Mastery, Conditions, About, Certification, Blog */

function HiFiMasteryHub() {
  const programs = [
    { t: "Thyroid Mastery", d: "Hashimoto's, Graves', subclinical hypo.", scene: "berry" },
    { t: "Reproductive Health Mastery", d: "Fertility, cycles, reproductive endocrinology.", scene: "rust" },
    { t: "Cardio Metabolic Mastery", d: "Insulin, lipids, cardiovascular risk.", scene: "forest" },
    { t: "Menopause Mastery", d: "Peri, post, HRT decisions, bone health.", scene: "berry" },
    { t: "Ramadan Fasting Mastery", d: "Religious fasting + clinical care.", scene: "sand" },
    { t: "Functional Dental Mastery", d: "Oral microbiome, systemic links.", scene: "plate" },
    { t: "Inflammation Reversal Mastery", d: "Chronic inflammation protocols.", scene: "rust" },
    { t: "Functional Gut-Brain Axis Mastery", d: "Microbiome, mood, cognition.", scene: "forest" },
    { t: "Functional Skin & Hair Mastery", d: "Acne, eczema, alopecia, root cause.", scene: "sand" },
    { t: "Circadian Rhythm & Sleep Mastery", d: "Light, timing, sleep architecture.", scene: "night" },
  ];
  return (
    <Page title="Mastery">
      <Nav active="mastery" />
      <div className="section dark">
        <div style={{ maxWidth: 980 }}>
          <div className="eyebrow" style={{ color: 'var(--sand)' }}>Mastery programs · for graduates</div>
          <h1 className="h-display" style={{ color: 'var(--bg)', marginTop: 22, fontSize: 'clamp(40px, 5.6vw, 80px)' }}>
            Go <span className="italic" style={{ color: 'var(--clay-2)' }}>deep.</span><br />One condition at a time.
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 19, marginTop: 24, maxWidth: 720 }}>
            Ten single-topic intensives for practitioners who've completed Foundations and want to specialise. Cohort-based, mentor-led, case-driven.
          </p>
        </div>
      </div>
      <div className="section">
        <div className="g3">
          {programs.map((p, i) => (
            <div key={p.t} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <Photo scene={p.scene} ratio="3/2" />
              <div style={{ padding: 22 }}>
                <div className="kicker">MASTERY {String(i + 1).padStart(2, '0')}</div>
                <h3 style={{ fontSize: 26, marginTop: 6 }}>{p.t}</h3>
                <p style={{ fontSize: 14, marginTop: 8 }}>{p.d}</p>
                <div className="row between" style={{ alignItems: 'center', borderTop: '1px solid var(--line)', paddingTop: 12, marginTop: 12 }}>
                  <span className="kicker">6 WEEKS · ₹35K</span>
                  <span style={{ color: 'var(--clay)', fontSize: 14, fontWeight: 600 }}>Explore →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="section forest" style={{ paddingBottom: 60 }}>
        <h2 style={{ color: 'var(--bg)' }}>Eligible after Foundations.</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 18, marginTop: 12 }}>Mastery programs require completion of Functional Nutrition Foundations or equivalent.</p>
        <span className="btn primary lg" style={{ marginTop: 22 }}>Talk to advisor →</span>
      </div>
    </Page>
  );
}

function HiFiConditions() {
  const list = [
    { t: "Gut Health", d: "Dysbiosis, IBS, leaky gut, SIBO.", scene: "forest" },
    { t: "Thyroid Health", d: "Hashimoto's, hypo, hyper.", scene: "berry" },
    { t: "Diabetes Reversal", d: "Insulin resistance, T2D protocols.", scene: "rust" },
    { t: "Menopause", d: "Peri, post, transitions.", scene: "sand" },
    { t: "Autoimmunity", d: "RA, lupus, MS — root-cause work.", scene: "berry" },
    { t: "PCOD / Endo / Adeno", d: "Cycle, hormones, fertility.", scene: "rust" },
    { t: "Detoxification", d: "Liver, methylation, environmental.", scene: "forest" },
    { t: "Infertility", d: "Male & female, cycle work.", scene: "sand" },
    { t: "Men's Health", d: "Andropause, vitality, performance.", scene: "night" },
    { t: "Pediatric Cases", d: "Growth, gut, neurodevelopmental.", scene: "plate" },
  ];
  return (
    <Page title="Specialisations">
      <Nav active="conditions" />
      <div className="section">
        <div style={{ maxWidth: 1000 }}>
          <div className="eyebrow">Clinical specialisations · 10 conditions</div>
          <h1 className="h-display" style={{ marginTop: 22, fontSize: 'clamp(40px, 5.4vw, 76px)' }}>
            Learn by <span className="italic" style={{ color: 'var(--clay)' }}>condition.</span>
          </h1>
          <p className="lede" style={{ fontSize: 19, marginTop: 18 }}>Ten condition-specific landing pages — root cause, functional approach, case studies, and which course or mastery to take next.</p>
        </div>
      </div>
      <div className="section cream">
        <div className="g2">
          {list.map((c, i) => (
            <div key={c.t} className="card" style={{ flexDirection: 'row', alignItems: 'stretch', padding: 0, overflow: 'hidden' }}>
              <Photo scene={c.scene} ratio="" style={{ width: 200, flexShrink: 0 }} />
              <div style={{ padding: 24, flex: 1 }}>
                <div className="kicker">SPECIALISATION {String(i + 1).padStart(2, '0')}</div>
                <h3 style={{ fontSize: 28, marginTop: 6, marginBottom: 8 }}>{c.t}</h3>
                <p style={{ fontSize: 14 }}>{c.d}</p>
                <div className="row" style={{ marginTop: 12, gap: 8 }}>
                  <span className="tag outline">PROTOCOL</span>
                  <span className="tag outline">CASE STUDY</span>
                  <span style={{ marginLeft: 'auto', color: 'var(--clay)', fontWeight: 600 }}>Open →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
}

function HiFiConditionDetail() {
  return (
    <Page title="Gut Health">
      <Nav active="conditions" />
      <div className="section" style={{ paddingBottom: 50 }}>
        <div className="kicker" style={{ marginBottom: 14 }}>SPECIALISATIONS / GUT HEALTH</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div className="eyebrow">Specialisation 01</div>
            <h1 className="h-display" style={{ marginTop: 18, fontSize: 'clamp(40px, 5.4vw, 76px)' }}>
              Gut <span className="italic" style={{ color: 'var(--clay)' }}>Health.</span>
            </h1>
            <p className="lede" style={{ fontSize: 19, marginTop: 18 }}>Functional protocols for dysbiosis, IBS, leaky gut, SIBO. Evidence-led, root-cause first, microbiome-aware.</p>
            <div className="row" style={{ gap: 12, marginTop: 24 }}>
              <span className="btn primary lg">Book a discovery call →</span>
              <span className="btn ghost lg">Related course</span>
            </div>
          </div>
          <Photo scene="forest" ratio="4/3" style={{ borderRadius: 16 }} />
        </div>
      </div>
      <div className="section cream">
        <div className="eyebrow">Root cause</div>
        <h2 style={{ marginTop: 14, marginBottom: 30 }}>What goes wrong in the gut.</h2>
        <div className="g4">
          {["Dysbiosis", "IBS / IBD", "Leaky Gut", "SIBO / SIFO", "Food Sensitivities", "GERD", "Constipation", "Microbiome"].map(t => (
            <div key={t} className="card" style={{ padding: 18 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--clay)', color: 'white', display: 'grid', placeItems: 'center', fontFamily: 'var(--serif)', fontSize: 16 }}>•</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 20 }}>{t}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="section">
        <div className="eyebrow">Our functional approach</div>
        <h2 style={{ marginTop: 14, marginBottom: 36 }}>Test. Read. Protocol. Track.</h2>
        <div className="thread">
          {[
            { n: "01", t: "Test", d: "Comprehensive stool, blood, food sensitivity panels." },
            { n: "02", t: "Read", d: "Functional ranges, root-cause analysis, system links." },
            { n: "03", t: "Protocol", d: "Diet · supplements · lifestyle · timing." },
            { n: "04", t: "Track", d: "Re-test at 90 days. Refine. Sustain." },
          ].map((s, i) => (
            <div key={s.n} className={`step ${i === 0 ? 'active' : ''}`}>
              <div className="dot">{s.n}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="section sand">
        <div className="eyebrow">Case study</div>
        <h2 style={{ marginTop: 14, marginBottom: 30 }}>9-month IBS-D remission.</h2>
        <div className="card" style={{ padding: 32, flexDirection: 'row', gap: 32, alignItems: 'stretch' }}>
          <Photo scene="rust" ratio="" style={{ width: 320, flexShrink: 0 }} />
          <div className="grow">
            <div className="row" style={{ gap: 8 }}><span className="tag clay">CASE STUDY</span><span className="tag">9 MONTHS</span></div>
            <h3 style={{ marginTop: 12 }}>Female, 34. IBS-D since 2019. Off all meds by month 7.</h3>
            <p style={{ marginTop: 12 }}>Initial labs revealed elevated zonulin, low SCFA producers, and SIBO-positive breath test. Protocol included a 4-week elimination diet, targeted antimicrobials, prokinetic support, and microbiome rebuilding. Symptoms reduced 80% by week 12.</p>
            <span className="btn ghost" style={{ marginTop: 14 }}>Read full case →</span>
          </div>
        </div>
      </div>
      <div className="section forest" style={{ paddingBottom: 60 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 40 }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--sand)' }}>Train as a gut health practitioner</div>
            <h2 style={{ color: 'var(--bg)', marginTop: 14 }}>Two pathways into gut clinical work.</h2>
          </div>
          <div className="col" style={{ gap: 12 }}>
            {[
              { t: "Gut Health Practitioner Cert.", l: "COURSE · 5 MONTHS", p: "₹65,000" },
              { t: "Functional Gut-Brain Axis Mastery", l: "MASTERY · 6 WEEKS", p: "₹35,000" },
            ].map(x => (
              <div key={x.t} className="card dark" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div className="kicker" style={{ color: 'var(--sand)' }}>{x.l}</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 20, color: 'var(--bg)', marginTop: 4 }}>{x.t}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 22, color: 'var(--bg)' }}>{x.p}</div>
                  <span style={{ color: 'var(--clay-2)', fontSize: 13, fontWeight: 600 }}>Open →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="section tight" style={{ background: 'var(--bg-2)' }}>
        <div className="disclaimer" style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div className="ico">!</div>
          <div><b>Disclaimer.</b> This page describes educational protocols for trained practitioners. Not medical advice. Always consult a qualified healthcare provider. EverHealthy does not diagnose or treat disease.</div>
        </div>
      </div>
    </Page>
  );
}

function HiFiAbout() {
  return (
    <Page title="About">
      <Nav active="about" />
      <div className="section">
        <div style={{ maxWidth: 1000 }}>
          <div className="eyebrow">About EverHealthy</div>
          <h1 className="h-display" style={{ marginTop: 22, fontSize: 'clamp(40px, 6vw, 88px)' }}>
            We train the practitioners who <span className="italic" style={{ color: 'var(--clay)' }}>read the body.</span>
          </h1>
        </div>
      </div>
      <div className="section cream">
        <div className="eyebrow">Our story</div>
        <h2 style={{ marginTop: 14, marginBottom: 36 }}>Eight years. Six certifications. <span className="italic">One standard.</span></h2>
        <div className="col" style={{ gap: 14 }}>
          {[
            ["2018", "EverHealthy founded — first foundational batch in Bengaluru."],
            ["2021", "Pro Certification launched — full systems-biology curriculum."],
            ["2023", "Mastery deep-dives — ten clinical specialisations launched."],
            ["2025", "Alumni network reaches 1,200+ practitioners across 46 countries."],
            ["2026", "AI blood-chemistry tooling rolling out for alumni clinics."],
          ].map(([y, d]) => (
            <div key={y} className="card flat" style={{ flexDirection: 'row', gap: 28, alignItems: 'center', padding: 20 }}>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 48, color: 'var(--clay)', minWidth: 120 }}>{y}</div>
              <div style={{ fontSize: 18 }}>{d}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="section">
        <div className="eyebrow">Know your team</div>
        <h2 style={{ marginTop: 14, marginBottom: 36 }}>Mentors & faculty.</h2>
        <div className="g4">
          {[
            { n: "Dr. Sana Khan", r: "Founder · Lead Faculty", scene: "clinic" },
            { n: "Dr. Arvind Rao", r: "Blood Chemistry", scene: "berry" },
            { n: "Dr. Meera Krishnan", r: "Pediatric Nutrition", scene: "sand" },
            { n: "Dr. Rohan Shah", r: "Sports Nutrition", scene: "forest" },
            { n: "Dr. Anjali Iyer", r: "Reproductive Health", scene: "rust" },
            { n: "Dr. Karan Mehra", r: "Gut & Microbiome", scene: "plate" },
            { n: "Dr. Lakshmi Nair", r: "Thyroid & Metabolic", scene: "night" },
            { n: "Dr. Vikram Singh", r: "Inflammation Reversal", scene: "berry" },
          ].map(m => (
            <div key={m.n} className="card" style={{ padding: 16 }}>
              <Photo scene={m.scene} ratio="3/4" />
              <div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: 19 }}>{m.n}</div>
                <div className="kicker">{m.r}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="section dark">
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <div className="eyebrow" style={{ color: 'var(--sand)' }}>Alumni community</div>
            <h2 style={{ color: 'var(--bg)', marginTop: 14, marginBottom: 22 }}>1,200+ practitioners. <span className="italic">46</span> countries.</h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 18 }}>A private alumni network — case discussions, mentor office hours, job board, regional meet-ups, and the AI blood-chemistry beta.</p>
            <div className="row" style={{ gap: 28, marginTop: 28 }}>
              <div className="stat"><div className="num" style={{ color: 'var(--bg)' }}>1,200+</div><div className="lab">Alumni</div></div>
              <div className="stat"><div className="num" style={{ color: 'var(--bg)' }}>46</div><div className="lab">Countries</div></div>
              <div className="stat"><div className="num" style={{ color: 'var(--bg)' }}>200+</div><div className="lab">Clinics opened</div></div>
            </div>
          </div>
          <Photo scene="forest" ratio="4/3" style={{ borderRadius: 16 }} />
        </div>
      </div>
      <div className="section tight" style={{ background: 'var(--bg-2)' }}>
        <div className="disclaimer" style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div className="ico">!</div>
          <div><b>Strong disclaimer.</b> EverHealthy provides educational content for trained practitioners. Nothing here constitutes medical advice. We do not diagnose or treat disease. Certifications are continuing-education credentials and do not replace local licensure.</div>
        </div>
      </div>
    </Page>
  );
}

function HiFiCertification() {
  return (
    <Page title="Certification">
      <Nav active="certification" />
      <div className="section" style={{ paddingBottom: 50 }}>
        <div style={{ maxWidth: 1000 }}>
          <div className="eyebrow">Certification process</div>
          <h1 className="h-display" style={{ marginTop: 22, fontSize: 'clamp(40px, 5.4vw, 76px)' }}>
            A practitioner credential, <span className="italic" style={{ color: 'var(--clay)' }}>earned.</span>
          </h1>
          <p className="lede" style={{ fontSize: 19, marginTop: 18 }}>Three rigorous exams across every certification. Pass them, earn a verifiable digital badge. Anyone can verify it online.</p>
        </div>
      </div>
      <div className="section cream">
        <div className="g3">
          {[
            { n: "01", t: "Knowledge MCQ Exam", d: "120 questions · timed · open-book on lab references. 70% pass mark.", icon: "📋" },
            { n: "02", t: "Case Study Exam", d: "Three real patient cases. Interpret labs, propose protocols, defend choices.", icon: "⚕" },
            { n: "03", t: "Clinical Protocol Design", d: "Capstone. Design a 12-week end-to-end nutrition protocol with rationale.", icon: "✎" },
          ].map(e => (
            <div key={e.t} className="card" style={{ padding: 28 }}>
              <div style={{ fontSize: 40 }}>{e.icon}</div>
              <div className="kicker">EXAM {e.n}</div>
              <h3 style={{ fontSize: 26 }}>{e.t}</h3>
              <p>{e.d}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="section">
        <h2 style={{ marginBottom: 32 }}>Sample certificates · all 6 courses.</h2>
        <div className="g3">
          {["Foundations", "Blood Chemistry", "Advanced Nutrition", "Clinical Practice", "Gut Health", "Metabolic & Hormone"].map(t => (
            <div key={t} className="card" style={{ padding: 18 }}>
              <div style={{ aspectRatio: '4/3', background: 'var(--bg)', border: '4px solid var(--ink)', borderRadius: 6, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="kicker" style={{ textAlign: 'center', color: 'var(--clay)' }}>CERTIFICATE</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 11, textAlign: 'center', marginTop: 6, fontStyle: 'italic' }}>This certifies that</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 16, textAlign: 'center', borderBottom: '1px solid var(--ink)', paddingBottom: 4, marginTop: 4 }}>Practitioner Name</div>
                  <div style={{ fontFamily: 'var(--serif)', fontSize: 12, textAlign: 'center', marginTop: 6, color: 'var(--clay)' }}>{t}</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 8, fontFamily: 'var(--mono)' }}>
                  <div>ENA-2026-XXXX</div>
                  <div>VERIFY</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="section forest" style={{ paddingBottom: 60 }}>
        <div className="row between center" style={{ flexWrap: 'wrap', gap: 30 }}>
          <h2 style={{ color: 'var(--bg)' }}>Verify a credential.</h2>
          <div className="row" style={{ gap: 12 }}>
            <input style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--bg)', padding: '12px 18px', borderRadius: 999, minWidth: 280, fontSize: 14 }} placeholder="Enter badge ID · e.g. ENA-2026-1842" />
            <span className="btn primary lg">Verify →</span>
          </div>
        </div>
      </div>
    </Page>
  );
}

function HiFiBlog() {
  return (
    <Page title="Blog">
      <Nav active="blog" />
      <div className="section">
        <div className="eyebrow">Insights · research · case studies</div>
        <h1 className="h-display" style={{ marginTop: 22, fontSize: 'clamp(40px, 5vw, 70px)' }}>
          From the <span className="italic" style={{ color: 'var(--clay)' }}>journal.</span>
        </h1>
      </div>
      <div className="section tight" style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="row center">
          <div className="kicker">CATEGORIES:</div>
          {["All", "Functional Nutrition", "Hormones", "Gut Health", "Case Studies", "Practitioner Training"].map((f, i) => (
            <span key={f} className={`tag ${i === 0 ? 'dark' : ''}`} style={{ cursor: 'pointer' }}>{f}</span>
          ))}
        </div>
      </div>
      <div className="section">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 28, marginBottom: 30 }}>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <Photo scene="berry" ratio="16/9" />
            <div style={{ padding: 32 }}>
              <span className="tag clay">FEATURED · RESEARCH</span>
              <h2 style={{ marginTop: 14, fontSize: 36 }}>Reading thyroid panels — functional vs lab ranges.</h2>
              <p style={{ marginTop: 12, fontSize: 16 }}>Why TSH between 2.5 and 4.5 is suboptimal for most patients, and how to read the full thyroid cascade including reverse T3.</p>
              <div className="kicker" style={{ marginTop: 16 }}>BY DR. SANA KHAN · 12 MIN READ · APR 2026</div>
            </div>
          </div>
          <div className="col">
            {[1, 2, 3].map(i => (
              <div key={i} className="card">
                <span className="tag">CASE STUDY</span>
                <h4 style={{ fontSize: 20 }}>From Hashimoto's to remission — a 9-month protocol breakdown.</h4>
                <div className="kicker" style={{ marginTop: 'auto' }}>5 MIN · APR 2026</div>
              </div>
            ))}
          </div>
        </div>
        <div className="g3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <Photo scene={["forest", "rust", "sand", "berry", "plate", "night"][i]} ratio="3/2" />
              <div style={{ padding: 22 }}>
                <span className="tag">{["RESEARCH", "CASE STUDY", "CURRICULUM"][i % 3]}</span>
                <h4 style={{ marginTop: 10, fontSize: 22 }}>Article {i + 1}: a clinical breakdown of a recurring pattern.</h4>
                <div className="kicker" style={{ marginTop: 12 }}>BY AUTHOR · 6 MIN · APR 2026</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="section forest" style={{ paddingBottom: 60 }}>
        <div className="row between center" style={{ flexWrap: 'wrap', gap: 30 }}>
          <div>
            <div className="kicker" style={{ color: 'var(--sand)' }}>NEWSLETTER · MONTHLY</div>
            <h2 style={{ color: 'var(--bg)', marginTop: 8 }}>One deep-dive. Every month.</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: 8 }}>Curated by Dr. Sana Khan. No spam. Unsubscribe anytime.</p>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <input style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--bg)', padding: '14px 20px', borderRadius: 999, minWidth: 280, fontSize: 14 }} placeholder="your@email.com" />
            <span className="btn primary lg">Subscribe →</span>
          </div>
        </div>
      </div>
    </Page>
  );
}

Object.assign(window, { HiFiMasteryHub, HiFiConditions, HiFiConditionDetail, HiFiAbout, HiFiCertification, HiFiBlog });
