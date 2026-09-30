/* Extended home sections — heavy 3D scroll choreography
   Inserted at strategic points in the home page flow. */

/* 1. PINNED 3D CARD STACK — programs deck that flips through as you scroll */
function HomeStackDeck() {
  const cards = [
    { tag: "FOUNDATION 01", t: "Functional Nutrition Foundations", scene: "sand", note: "Physiology · biochemistry · life-stage nutrition" },
    { tag: "FOUNDATION 02", t: "Blood Chemistry Analysis", scene: "berry", note: "300+ biomarkers in functional ranges" },
    { tag: "APPLIED 03", t: "Advanced Functional Nutrition", scene: "forest", note: "Therapeutic diet design · 40+ cases" },
    { tag: "APPLIED 04", t: "Clinical Nutrition Practice", scene: "plate", note: "Patient intake · clinic operations" },
    { tag: "PROFESSIONAL 05", t: "Gut Health Practitioner", scene: "rust", note: "Microbiome · IBS / IBD · SIBO" },
    { tag: "ADVANCED 06", t: "Metabolic Health & Hormone", scene: "night", note: "Insulin · thyroid · sex hormones" },
  ];
  return (
    <div className="section dark stack-3d" style={{ padding: 0, position: 'relative' }}>
      <div className="stack-3d-pin">
        <Orbs tones={["clay", "berry"]} />
        <div style={{ position: 'absolute', top: '8%', left: 0, right: 0, padding: '0 56px', textAlign: 'center', zIndex: 5 }}>
          <div className="eyebrow" style={{ color: 'var(--sand)' }}>The full path · scroll through</div>
          <h2 className="h-anim" style={{ color: 'var(--bg)', marginTop: 14, fontSize: 'clamp(36px,4.5vw,64px)' }}>Six certifications, one <span className="italic" style={{ color: 'var(--clay-2)' }}>arc.</span></h2>
        </div>
        <div style={{ position: 'absolute', bottom: '6%', left: 0, right: 0, padding: '0 56px', display: 'flex', justifyContent: 'center', gap: 8, zIndex: 5 }}>
          {cards.map((_, i) => (
            <div key={i} style={{ width: 28, height: 3, background: 'rgba(255,255,255,0.18)', borderRadius: 2 }} />
          ))}
        </div>
        {cards.map((c, i) => (
          <div key={c.t} className="stack-card" style={{ background: 'var(--bg)' }}>
            <Photo scene={c.scene} ratio="" style={{ position: 'absolute', inset: 0 }} />
            <div style={{ position: 'absolute', inset: 0, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.7) 100%)' }}>
              <div className="kicker" style={{ color: 'var(--sand)', fontSize: 12 }}>{c.tag}</div>
              <div>
                <h3 style={{ color: 'var(--bg)', fontSize: 30, lineHeight: 1.05, marginBottom: 10 }}>{c.t}</h3>
                <div style={{ color: 'rgba(255,255,255,0.78)', fontSize: 14 }}>{c.note}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 2. HORIZONTAL SCROLL — biomarker card rail locked to vertical scroll */
function HomeBiomarkerRail() {
  const markers = [
    { code: "TSH", t: "Thyroid Stimulating", lab: "0.4–4.5 mIU/L", func: "1.0–2.0 mIU/L", scene: "berry" },
    { code: "FT3", t: "Free T3", lab: "2.3–4.2 pg/mL", func: "3.2–4.0 pg/mL", scene: "rust" },
    { code: "HOMA-IR", t: "Insulin Resistance", lab: "<2.5", func: "<1.0", scene: "forest" },
    { code: "HBA1C", t: "Glycated Hb", lab: "<5.7%", func: "<5.2%", scene: "sand" },
    { code: "VIT D", t: "25-OH Vitamin D", lab: "30–100 ng/mL", func: "60–80 ng/mL", scene: "plate" },
    { code: "FERRITIN", t: "Iron Stores", lab: "30–400 ng/mL", func: "70–100 ng/mL", scene: "rust" },
    { code: "CRP-HS", t: "Inflammation", lab: "<3 mg/L", func: "<0.5 mg/L", scene: "berry" },
    { code: "HOMOCY", t: "Homocysteine", lab: "<15 µmol/L", func: "<7 µmol/L", scene: "forest" },
  ];
  return (
    <div className="h-track" style={{ background: 'var(--bg-2)' }}>
      <div className="h-track-pin">
        <div style={{ position: 'absolute', top: '10%', left: '8vw', right: '8vw', zIndex: 2 }}>
          <div className="eyebrow">300+ biomarkers · functional ranges</div>
          <h2 className="h-anim" style={{ marginTop: 14, fontSize: 'clamp(36px, 4.5vw, 64px)' }}>
            We teach the <span className="italic" style={{ color: 'var(--clay)' }}>narrow</span> ranges.
          </h2>
          <p className="lede" style={{ marginTop: 12, maxWidth: 540 }}>
            Conventional labs flag illness. Functional ranges catch dysfunction <em>before</em> it becomes disease. Scroll →
          </p>
        </div>
        <div className="h-track-rail" style={{ marginTop: 220 }}>
          {markers.map((m, i) => (
            <div key={m.code} className="card tilt-3d" data-tilt="8" style={{ width: 360, flexShrink: 0, padding: 0, overflow: 'hidden', background: 'var(--bg)' }}>
              <Photo scene={m.scene} ratio="3/2" />
              <div style={{ padding: 24 }}>
                <div className="kicker" style={{ color: 'var(--clay)', fontSize: 11 }}>BIOMARKER {String(i + 1).padStart(2, '0')}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--ink-soft)', marginTop: 4 }}>{m.code}</div>
                <h3 style={{ fontSize: 26, marginTop: 6 }}>{m.t}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--line)' }}>
                  <div>
                    <div className="kicker" style={{ fontSize: 10 }}>LAB RANGE</div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{m.lab}</div>
                  </div>
                  <div>
                    <div className="kicker" style={{ fontSize: 10, color: 'var(--clay)' }}>FUNCTIONAL</div>
                    <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--clay)', marginTop: 4, fontWeight: 600 }}>{m.func}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="card" style={{ width: 360, flexShrink: 0, padding: 32, display: 'grid', placeItems: 'center', textAlign: 'center', background: 'var(--ink)', color: 'var(--bg)', border: 'none' }}>
            <div>
              <div className="bignum outline" style={{ fontSize: 96, color: 'transparent', WebkitTextStroke: '1.5px var(--bg)' }}>+292</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginTop: 12 }}>more biomarkers in the <span className="italic">curriculum.</span></div>
              <span className="btn primary" style={{ marginTop: 20 }}>Browse course →</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. SCROLL-DRIVEN BIG NUMBER + PARALLAX */
function HomeBigNumbers() {
  const stats = [
    { n: "1,200", l: "Practitioners trained globally", scene: "clinic" },
    { n: "300", l: "Blood biomarkers in curriculum", scene: "berry" },
    { n: "46", l: "Countries in alumni network", scene: "forest" },
    { n: "200", l: "Live case studies dissected", scene: "rust" },
  ];
  return (
    <div className="section">
      <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 50 }}>
        <div>
          <div className="eyebrow">By the numbers</div>
          <h2 className="h-anim" style={{ marginTop: 14 }}>Eight years. <span className="italic" style={{ color: 'var(--clay)' }}>One</span> standard.</h2>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
        {stats.map((s, i) => (
          <div key={s.n} style={{
            padding: '60px 40px',
            borderTop: '1px solid var(--line)',
            borderLeft: i % 2 === 1 ? '1px solid var(--line)' : 'none',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div data-scroll-3d="translateY:80->-80; range:full" style={{ position: 'absolute', inset: 0, opacity: 0.08, pointerEvents: 'none' }}>
              <Photo scene={s.scene} ratio="" style={{ position: 'absolute', inset: 0 }} />
            </div>
            <div className="bignum" data-scroll-3d="translateY:60->-60; range:full" style={{ position: 'relative' }}>{s.n}</div>
            <div data-reveal="rise" style={{ position: 'relative' }}>
              <div className="kicker">METRIC {String(i + 1).padStart(2, '0')}</div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: 22, marginTop: 8, lineHeight: 1.25 }}>{s.l}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 4. DEEP SECTION — 3D rotating curriculum module */
function HomeCurriculumRotator() {
  const modules = [
    { n: "01", t: "Cellular metabolism", d: "ATP, mitochondria, oxidative stress", color: "var(--berry)" },
    { n: "02", t: "Endocrine systems", d: "HPA, HPT, HPG axes; hormone cascades", color: "var(--clay)" },
    { n: "03", t: "Gut microbiome", d: "Dysbiosis, barrier function, gut-brain axis", color: "var(--forest)" },
    { n: "04", t: "Inflammation", d: "Acute, chronic, biomarkers, resolution", color: "var(--rust)" },
    { n: "05", t: "Detoxification", d: "Phase I/II/III pathways, methylation", color: "var(--moss)" },
    { n: "06", t: "Nutrient kinetics", d: "Bioavailability, depletion, repletion", color: "var(--sand)" },
  ];
  return (
    <div className="section sand has-orbs scene-3d" style={{ overflow: 'hidden' }}>
      <Orbs tones={["sand", "clay"]} />
      <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 50 }}>
        <div>
          <div className="eyebrow">What's inside</div>
          <h2 className="h-anim" style={{ marginTop: 14 }}>Curriculum, <span className="italic">layer by layer.</span></h2>
        </div>
        <p className="lede" style={{ maxWidth: 380, margin: 0 }}>Every certification is built from these six anchor modules — taught at increasing depth.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
        {modules.map((m, i) => (
          <div
            key={m.n}
            className="card depth-card"
            data-scroll-3d={`rotateX:${20 - (i % 3) * 4}->-${(i % 3) * 4}; translateY:120->-40; range:full`}
            style={{ padding: 28, transformOrigin: '50% 100%', borderLeft: `4px solid ${m.color}` }}
          >
            <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: m.color, letterSpacing: '0.18em' }}>MODULE {m.n}</div>
            <h3 style={{ fontSize: 28, marginTop: 8 }}>{m.t}</h3>
            <p style={{ fontSize: 14, marginTop: 8 }}>{m.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 5. WORLD MAP / ALUMNI BAND */
function HomeAlumniMap() {
  const pins = [
    { x: 18, y: 38, c: "USA" }, { x: 25, y: 42, c: "Mexico" }, { x: 33, y: 60, c: "Brazil" },
    { x: 48, y: 30, c: "UK" }, { x: 51, y: 36, c: "EU" }, { x: 56, y: 42, c: "UAE" },
    { x: 64, y: 50, c: "India" }, { x: 64, y: 50, c: "" }, { x: 70, y: 56, c: "" },
    { x: 73, y: 46, c: "China" }, { x: 78, y: 52, c: "Japan" }, { x: 82, y: 70, c: "AU" },
    { x: 60, y: 70, c: "" }, { x: 38, y: 72, c: "ZA" }, { x: 67, y: 38, c: "" }, { x: 74, y: 60, c: "SG" },
  ];
  return (
    <div className="section">
      <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 36 }}>
        <div>
          <div className="eyebrow">Alumni network · 46 countries</div>
          <h2 className="h-anim" style={{ marginTop: 14 }}>Practitioners <span className="italic" style={{ color: 'var(--clay)' }}>everywhere.</span></h2>
          <p className="lede" style={{ marginTop: 14, maxWidth: 560 }}>
            EverHealthy alumni run clinics from Bengaluru to Brooklyn. The private network connects them with case discussions, mentor office hours and a job board.
          </p>
        </div>
        <span className="btn ghost">Apply to alumni →</span>
      </div>
      <div className="worldgrid" data-reveal="scale">
        {pins.map((p, i) => (
          <div key={i} className="pin" style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${i * 0.18}s` }} title={p.c}></div>
        ))}
        <div style={{ position: 'absolute', top: 24, left: 24, fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: '0.15em' }}>ALUMNI MAP · LIVE</div>
        <div style={{ position: 'absolute', bottom: 24, right: 24, fontFamily: 'var(--serif)', fontSize: 56, color: 'var(--ink)' }}>1,200<span style={{ color: 'var(--clay)', fontStyle: 'italic' }}>+</span></div>
      </div>
    </div>
  );
}

/* 6. LADDER — 6 step student journey */
function HomeJourneyLadder() {
  const rungs = [
    { n: "STEP 01", t: "Discovery call", d: "20-min consult — pick the right starting course based on your background.", w: "20 MIN" },
    { n: "STEP 02", t: "Enrol & onboard", d: "Cohort access, peer Slack, mentor pairing within 48 hours.", w: "WEEK 1" },
    { n: "STEP 03", t: "Live + recorded", d: "Two live sessions per week, recorded for replay. Office hours daily.", w: "20 WK" },
    { n: "STEP 04", t: "Three exams", d: "Knowledge MCQ, case study, capstone protocol design.", w: "MONTHS 5–6" },
    { n: "STEP 05", t: "Verifiable badge", d: "Digital badge + printed certificate. Public verify URL.", w: "ON PASS" },
    { n: "STEP 06", t: "Alumni for life", d: "Lifetime alumni access — mentor office hours, job board, case discussions.", w: "FOREVER" },
  ];
  return (
    <div className="section cream">
      <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 30 }}>
        <div>
          <div className="eyebrow">Student journey</div>
          <h2 className="h-anim" style={{ marginTop: 14 }}>From <span className="italic">curious</span> to certified, in six steps.</h2>
        </div>
      </div>
      <div className="ladder">
        {rungs.map((r, i) => (
          <div key={r.n} className="rung" data-reveal="rise" style={{ '--d': `${i * 80}ms` }}>
            <div className="rk">{r.n}</div>
            <div className="rt">{r.t}</div>
            <div className="rd">{r.d}</div>
            <div className="ra">{r.w}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 7. SPLIT BAND — bold thesis statement */
function HomeThesisBand() {
  return (
    <div className="split-band section" style={{ padding: '120px 56px', overflow: 'hidden' }}>
      <Orbs tones={["clay", "berry"]} style={{ opacity: 0.3 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center', position: 'relative', zIndex: 2 }}>
        <div data-scroll-3d="translateY:60->-60; rotateZ:-2->2; range:full">
          <div className="kicker" style={{ color: 'var(--clay-2)' }}>OUR THESIS</div>
          <h2 className="h-anim" style={{ color: 'var(--bg)', fontSize: 'clamp(40px, 5vw, 76px)', marginTop: 18, lineHeight: 1.05 }}>
            Functional ranges <span className="italic" style={{ color: 'var(--clay-2)' }}>catch</span> dysfunction before disease.
          </h2>
        </div>
        <div data-scroll-3d="translateY:-60->60; range:full" style={{ color: 'rgba(255,255,255,0.78)', fontSize: 18, lineHeight: 1.6 }}>
          <p>Conventional medicine waits for cut-offs. Functional medicine reads patterns. We train you to spot the pattern in three readings before any single value goes red.</p>
          <ul className="checks" style={{ color: 'var(--bg)', marginTop: 24 }}>
            <li>Pattern recognition over single-marker thinking</li>
            <li>Root-cause reasoning across organ systems</li>
            <li>Therapeutic protocols, not symptom suppression</li>
            <li>Verified by exam, not awarded by attendance</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* 8. FAQ */
function HomeFAQ() {
  const qs = [
    { q: "Do I need a medical or nutrition background?", a: "Foundations is open to anyone with a science background or strong self-study; Pro Cert and Mastery require Foundations or equivalent." },
    { q: "How are exams structured?", a: "Three exams per certification — a 120-question knowledge MCQ, a three-case clinical interpretation, and a capstone protocol-design submission." },
    { q: "Are sessions live or self-paced?", a: "Hybrid — twice-weekly live sessions (recorded), daily mentor office hours, and on-demand modules. One-year cohort access." },
    { q: "Is the credential recognised internationally?", a: "Our digital badges are publicly verifiable and used by alumni in 46 countries. They're continuing-education credentials, not local licensure replacements." },
    { q: "What if I miss live sessions?", a: "All sessions are recorded and indexed. Cohort Slack stays open for the full year. Mentor 1:1s available on demand." },
  ];
  return (
    <div className="section">
      <div className="row between" data-reveal="rise" style={{ alignItems: 'flex-end', marginBottom: 30 }}>
        <div>
          <div className="eyebrow">FAQ</div>
          <h2 className="h-anim" style={{ marginTop: 14 }}>Quick <span className="italic">answers.</span></h2>
        </div>
        <span className="btn ghost">Talk to advisor →</span>
      </div>
      <div className="faq">
        {qs.map((x, i) => (
          <div key={i} className={`qrow ${i === 0 ? 'open' : ''}`} data-reveal="rise" style={{ '--d': `${i * 80}ms` }}>
            <div className="qn">Q · {String(i + 1).padStart(2, '0')}</div>
            <div>
              <div className="qq">{x.q}</div>
              <div className="qa">{x.a}</div>
            </div>
            <div className="qx">+</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  HomeStackDeck, HomeBiomarkerRail, HomeBigNumbers, HomeCurriculumRotator,
  HomeAlumniMap, HomeJourneyLadder, HomeThesisBand, HomeFAQ,
});
