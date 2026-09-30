/* EverHealthy Nutrition Academy, content database (window.EH) */
(function () {
  const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w || 900}&q=72`;

  const img = {
    heroFood: U("1512621776951-a57141f2eefd", 1100),
    heroLab: U("1532187863486-abf9dbad1b69", 700),
    heroBp: U("1631815588090-d4bfec5b1ccb", 700),
    heroHeart: U("1530026405186-ed1f139313f8", 900),
    labCorridor: U("1579154204601-01588f351e67", 1100),
    laptopSteth: U("1576091160550-2173dba999ef", 1000),
    doctorPhone: U("1576091160399-112ba8d25d1d", 900),
    lecture: U("1524178232363-1fb2b075b655", 1100),
    students: U("1522202176988-66273c2fd55f", 1000),
    teamWork: U("1531482615713-2afd69097998", 1000),
    workshop: U("1552664730-d307ca884978", 1000),
    consult: U("1551836022-d5d88e9218df", 1100),
    meditation: U("1506126613408-eca07ce68773", 1000),
    plates: U("1490645935967-10de6ba17061", 1000),
    vegTrays: U("1498837167922-ddd27525d352", 900),
    board: U("1466637574441-749b8f19452f", 900),
    berries: U("1494390248081-4e521a5940db", 900),
    stethBw: U("1505751172876-fa1923c5c528", 900),
  };

  const progImg = {
    foundations: U("1490645935967-10de6ba17061", 900),
    "blood-markers": U("1532187863486-abf9dbad1b69", 900),
    cafsn: U("1631815588090-d4bfec5b1ccb", 900),
    acsbfn: U("1576091160399-112ba8d25d1d", 900),
    acgen: U("1505576399279-565b52d4ac71", 900),
    acfomh: U("1571019613454-1cb2f99b2d8b", 900),
    thyroid: U("1573140247632-f8fd74997d5c", 900),
    "cardio-metabolic": U("1530026405186-ed1f139313f8", 900),
    estro: U("1573497019940-1c28c88b4f3e", 900),
    reproductive: U("1555252333-9f8e92e65df9", 900),
    inflammation: U("1584036561566-baf8f5f1b144", 900),
    lymphatic: U("1506126613408-eca07ce68773", 900),
    pmos: U("1438761681033-6461ffad8d80", 900),
    fasting: U("1490645935967-10de6ba17061", 900),
    maternity: U("1531983412531-1f49a365ffed", 900),
    pediatric: U("1503454537195-1dcabb73ffb9", 900),
    sports: U("1461896836934-ffe607ba8211", 900),
    "gut-transformation": U("1543362906-acfc16c67564", 900),
    "obesity-glp1": U("1476480862126-209bfaa8edc8", 900),
    "beyond-ozempic": U("1584308666744-24d5c474f2ae", 900),
    signalome: U("1576086213369-97a306d36557", 900),
    longevica: U("1544367567-0f2fcb009e0b", 900),
    humanos: U("1559757175-5700dde675bc", 900),
  };

  const condImg = {
    diabetes: U("1607532941433-304659e8198a", 900),
    thyroid: U("1573140247632-f8fd74997d5c", 900),
    ibs: U("1505576399279-565b52d4ac71", 900),
    obesity: U("1571019613454-1cb2f99b2d8b", 900),
    inflammation: U("1587854692152-cbe660dbde88", 900),
    gynaec: U("1544005313-94ddf0286df2", 900),
  };

  const EXAMS = ["Nutrition Knowledge MCQ", "Educational Case Analysis", "Food & Lifestyle Planning Capstone"];

  /* ---------------- LEARNING PROGRAMS (6) ---------------- */
  const certs = [
    {
      id: "foundations", type: "cert", seq: 1, level: "Foundation program",
      name: "Functional Nutrition Foundations",
      short: "Study nutrition science, basic anatomy and physiology, introductory blood-report concepts and nutrition across different life stages.",
      award: "Certificate Holder in Functional Nutrition Foundations",
      certTitle: "Functional Nutrition Foundation Program",
      certBody: "covering foundational concepts in nutrition science, functional nutrition, food-and-lifestyle education and systems-based learning.",
      duration: "6 months", durationLong: "6-Month Educational Program · EMI available",
      access: "1-year access", price: 50000, emi: "6 × ₹8,500",
      startHere: true,
      overview: [
        "A six-month educational program that builds the scientific base of functional nutrition learning: how the body is structured, how it functions, how nutrients move through it, and how commonly assessed markers are read for educational purposes.",
        "You finish able to connect nutrition science with physiology across life stages, and prepared for the academy's applied and advanced programs."
      ],
      curriculum: [
        { t: "Basics of Nutrition", meta: "12 modules", points: [
          "Human nutrition and wellness, goals, growth across life stages, general wellness markers",
          "Nutrition science, carbohydrates, proteins, fats, vitamins, minerals, antioxidants and trace minerals",
          "Food groups, cooking methods and preserving nutrients; food pairing concepts",
          "Body composition, calories, energy balance, assessment methods",
          "Digestion and absorption; metabolic pathways of each macronutrient",
          "Nutrition assessment concepts, undernutrition and dietary guidelines",
          "Nutrition and lifestyle, behavioural aspects of eating",
          "Diet patterns, food labels and kitchen measurements",
          "Institutional diet patterns and feeding concepts (educational overview)",
          "Mental well-being and nutrition; hierarchy of living organisms; nutrition specialities"
        ]},
        { t: "Anatomy & Physiology", meta: "12 chapters", points: [
          "Cells and tissues, structure, function, replication",
          "Integumentary system, skin, hair, nails",
          "Skeletal system and joints; muscular system",
          "Nervous system, CNS, PNS, neurotransmitters, the brain",
          "Endocrine system, hypothalamus, thyroid, adrenals, pancreas and hormone action",
          "Circulatory and lymphatic systems, heart, blood, immunity",
          "Respiratory and digestive systems, organ by organ",
          "Urinary and reproductive systems, kidney function, hormones in pregnancy, fetal development"
        ]},
        { t: "Blood-Report Education, Foundation", meta: "core panels", points: [
          "CBC and the educational significance of each line",
          "Blood glucose tests and how they are read for learning purposes",
          "Renal, liver and thyroid panels, educational overview",
          "Electrolytes, protein profile, iron studies",
          "Reading a report as a pattern rather than a checklist. Not intended for diagnosis."
        ]},
        { t: "Life-Stage Nutrition", meta: "3 tracks", points: [
          "Paediatric nutrition concepts, infant feeding through childhood",
          "Maternal nutrition, preconception to postpartum",
          "Sports and activity nutrition, energy systems through recovery"
        ]},
      ],
      outcomes: [
        "Understand human physiology through a nutrition-education lens",
        "Read core blood panels for educational understanding, not diagnosis",
        "Recognise general patterns associated with nutrient insufficiency",
        "Apply nutrition concepts across different life stages",
        "Meet the learning prerequisites for applied and advanced programs",
        "Receive a course-completion certificate on passing the assessments"
      ],
    },
    {
      id: "blood-markers", type: "cert", seq: 2, level: "Advanced learning program",
      name: "Blood Markers in Nutrition Education",
      abbr: "ACBENC",
      short: "Explore the educational significance of commonly assessed blood markers and their possible relationships with nutrition, lifestyle and body systems. Not intended for diagnosis or medical interpretation.",
      award: "Advanced Certificate Holder in Blood Marker Education & Nutritional Correlations, ACBENC",
      certTitle: "Blood Marker Education & Nutritional Correlations",
      certBody: "an advanced continuing-education program covering 300+ blood markers, their physiological relevance, reference-range education, potential nutritional associations of high and low values, marker interrelationships, guided educational case analysis and appropriate referral considerations.",
      duration: "3 months", durationLong: "3-Month Educational Program · EMI available",
      access: "1-year access", price: 25000, emi: "2 × ₹12,750",
      overview: [
        "A three-month advanced program covering 300+ commonly assessed blood markers: what each measures, how reference ranges are constructed, and which nutrition and lifestyle relationships are described in the literature.",
        "Markers are studied for educational understanding and referral awareness only. The program does not teach diagnosis, prescription or medical interpretation."
      ],
      curriculum: [
        { t: "Core Panels", meta: "modules 1–8", points: [
          "Introduction to blood-marker education and CBC concepts",
          "Blood glucose, test types and educational interpretation",
          "Renal markers, BUN, creatinine, BUN:creatinine ratio, uric acid",
          "Electrolytes and acid–base concepts, sodium, potassium, chloride, CO₂, anion gap",
          "Protein profile, total protein, albumin, globulin, A:G ratio",
          "Minerals and bone metabolism, calcium, phosphorus, ALP isoenzymes",
          "Liver markers, SGOT, SGPT, GGTP, LDH, bilirubin fractions",
          "Iron studies, ferritin, TIBC, transferrin saturation"
        ]},
        { t: "Thyroid & Antibody Education", meta: "module 9", points: [
          "TSH, T3, T4, T3 uptake, reverse T3, FT3:FT4 ratio, educational significance",
          "Thyroid antibody testing, TPO, TgAb, TRAb. Discussed for awareness only."
        ]},
        { t: "Inflammation, CBC & Immunity", meta: "modules 10–13", points: [
          "ESR, CRP, hs-CRP, fibrinogen, homocysteine",
          "Full CBC review, RBC indices, MCV, RDW, reticulocytes",
          "Differential WBC, neutrophils, lymphocytes, monocytes, eosinophils, basophils",
          "Immune markers, lymphocyte subsets, immunoglobulins, complement"
        ]},
        { t: "Hormone & Nutrient Markers", meta: "modules 14–17", points: [
          "Reproductive hormones; total and free testosterone",
          "Nutrient markers, omega ratios, MMA, vitamin D, magnesium, zinc",
          "Cortisol and stress-physiology markers",
          "Lipoprotein fractionation, cholesterol:HDL and general risk-education concepts"
        ]},
        { t: "Extended Panels & Case Work", meta: "modules 18–26", points: [
          "Lipoprotein studies, plasma renin, haemoglobin variants",
          "Pregnancy testing, qualitative and quantitative HCG",
          "Blood gas components; triglyceride and diet relationships",
          "Digestive and microbiome testing, educational overview",
          "Marker interrelationships, guided educational case analysis and referral considerations"
        ]},
      ],
      outcomes: [
        "Explain what 300+ commonly assessed markers measure",
        "Describe how reference ranges are built and reported",
        "Discuss nutrition and lifestyle associations described in the literature",
        "Read markers as interrelated patterns for educational understanding",
        "Recognise when referral to a licensed clinician is required",
        "Receive the ACBENC course-completion certificate on passing the assessments"
      ],
    },
    {
      id: "cafsn", type: "cert", seq: 3, level: "Six-month program",
      name: "Certificate in Applied Functional & Systems Nutrition",
      abbr: "CAFSN",
      short: "An educational program covering nutrition science, systems-biology concepts, food and lifestyle planning, blood-report education and hypothetical case-based learning, 40 modules, plus 20 modules of therapeutic diet framing.",
      award: "CAFSN Certificate Holder",
      certTitle: "Certificate in Applied Functional & Systems Nutrition",
      certBody: "The program includes condition-focused education across 40 health conditions, nutrition-related contributing-factor analysis, evidence-informed nutrition framework education, supplement literacy, food-and-lifestyle planning, blood-marker education, therapeutic diet-framing exercises and guided educational case analysis.",
      duration: "6 months", durationLong: "6-Month Educational Program · 60 modules · EMI available",
      access: "1-year access", price: 75000, emi: "6 × ₹12,750",
      overview: [
        "The applied core of the academy: 40 modules of systems-based nutrition education plus 20 modules of therapeutic diet framing. Learners study the body system by system, digestive, endocrine, immune, neurological, metabolic, and practise building educational food, supplement-literacy and lifestyle frameworks for hypothetical cases.",
        "Health conditions are discussed for educational awareness only. Learners are taught to work within their existing qualifications and to refer to licensed healthcare professionals whenever required."
      ],
      curriculum: [
        { t: "Principles & the Nervous System", meta: "modules 1–3", points: [
          "Principles of functional and personalised nutrition education",
          "Brain–gut relationships and neurotransmitter physiology",
          "Fatty acids, omega-3/6 balance, inflammation and brain health"
        ]},
        { t: "Metabolic Regulation", meta: "modules 4–8", points: [
          "Musculoskeletal structure, bone and muscle nutrition",
          "Blood-sugar regulation, insulin physiology and glycaemic concepts",
          "Cardiovascular physiology and cardiometabolic food frameworks",
          "Environmental exposure and the body's clearance pathways",
          "Drug–nutrient interactions and nutrient depletion awareness"
        ]},
        { t: "Inflammation & Complex Presentations", meta: "modules 9–11", points: [
          "Inflammatory pathways and evidence-informed food frameworks",
          "Respiratory, autoimmune and neurological topics, educational awareness",
          "Nutrigenomics, genes, variants and personalisation concepts"
        ]},
        { t: "Gut, Microbiome & Immunity", meta: "modules 12–16", points: [
          "Gastrointestinal physiology and methylation concepts",
          "Immune-nutrition relationships; structured elimination and reintroduction education",
          "Gut–immune relationships, GERD, IBS and IBD discussed for awareness",
          "Microbiome and brain health, probiotics and prebiotics"
        ]},
        { t: "Hormones & Life Stages", meta: "modules 17–24", points: [
          "Adrenal physiology, sex hormones and hormonal balance concepts",
          "Paediatric neurodevelopment and nutrition education",
          "Fertility and pregnancy nutrition concepts",
          "Stress, sleep and circadian influences on nutrition",
          "Biochemical individuality, epigenetics and cellular ageing"
        ]},
        { t: "Applied Practice & Communication", meta: "modules 25–40", points: [
          "Condition-focused education across 40 health topics",
          "Nutrition-focused assessment concepts",
          "Supplement literacy, safety, interactions and scope",
          "Food-and-lifestyle planning frameworks",
          "Learner communication skills and listening; scope, safety and referral boundaries"
        ]},
        { t: "Therapeutic Diet Framing", meta: "20 modules", points: [
          "How therapeutic diet patterns are constructed and studied",
          "Educational framing of low-FODMAP, elimination, anti-inflammatory and Mediterranean-style patterns",
          "Cultural and vegetarian adaptation of food frameworks",
          "Monitoring, review and appropriate referral considerations",
          "Guided hypothetical case exercises with faculty feedback"
        ]},
      ],
      outcomes: [
        "Discuss nutrition education system by system across the body",
        "Build educational food and lifestyle frameworks for hypothetical cases",
        "Apply supplement literacy safely and within scope",
        "Read blood-report patterns for educational understanding",
        "Practise structured educational case analysis",
        "Receive the CAFSN course-completion certificate on passing the assessments"
      ],
    },
    {
      id: "acsbfn", type: "cert", seq: 4, level: "One-year flagship program",
      name: "Advanced Certificate in Systems Biology & Functional Nutrition",
      abbr: "ACSBFN",
      short: "A comprehensive continuing-education program covering nutrition fundamentals, anatomy and physiology, blood-report education, paediatric, maternity and sports nutrition, 40 functional-nutrition modules, 40 educational case studies and therapeutic diet-framing concepts, 140 modules in total.",
      award: "ACSBFN Certificate Holder",
      certTitle: "Advanced Certificate in Systems Biology & Functional Nutrition",
      certBody: "an advanced continuing-education program encompassing systems biology, human anatomy and physiology, nutrition science, functional blood-chemistry education, gut health and microbiome science, metabolic and endocrine health, immune and inflammation science, paediatric, maternity and sports nutrition, life-stage nutrition, therapeutic diet-framing education, supplement literacy, food-and-lifestyle planning and guided educational case analysis.",
      duration: "1 year", durationLong: "One-Year Educational Program · 140 modules · EMI available",
      access: "18-month access", price: 95000, emi: "10 × ₹9,690",
      flagship: true,
      overview: [
        "The academy's most complete continuing-education program: 140 modules across systems biology and functional nutrition, taught over a year with mentor-led sessions, 40 educational case studies and therapeutic diet-framing exercises.",
        "Learners finish with a portfolio of guided educational case analyses and eligibility for the Advanced Nutrition Masterclasses."
      ],
      curriculum: [
        { t: "Science Foundations", meta: "block 1", points: [
          "Systems biology, how body systems interact",
          "Human anatomy and physiology, organ system by organ system",
          "Nutrition science, macronutrients, micronutrients and metabolism"
        ]},
        { t: "Blood-Report Education", meta: "block 2", points: [
          "Functional blood-chemistry education across major panels",
          "Reference-range education and marker interrelationships",
          "Reading patterns across panels for educational understanding"
        ]},
        { t: "Systems Deep-Dives", meta: "block 3 · 40 modules", points: [
          "Gut health and microbiome science",
          "Metabolic and endocrine health",
          "Immune and inflammation science",
          "Neurological, cardiovascular and musculoskeletal topics"
        ]},
        { t: "Life-Stage Nutrition", meta: "block 4", points: [
          "Paediatric nutrition and growth foundations",
          "Maternity nutrition, preconception to postpartum",
          "Sports nutrition and human performance",
          "Nutrition for healthy ageing"
        ]},
        { t: "Applied Education", meta: "block 5", points: [
          "Therapeutic diet-framing education",
          "Supplement literacy and interaction awareness",
          "Food-and-lifestyle planning frameworks",
          "Scope, safety and referral considerations"
        ]},
        { t: "Educational Case Analysis", meta: "40 case studies", points: [
          "Weekly mentor-led case discussions using fictional or de-identified cases",
          "Structured 11-step educational case framework",
          "Learner case presentations with faculty feedback",
          "Capstone food-and-lifestyle framework, presented to faculty"
        ]},
      ],
      outcomes: [
        "Explain nutrition through a systems-biology framework",
        "Read blood-report patterns for educational understanding",
        "Discuss nutrition concepts across every life stage",
        "Build and present educational food and lifestyle frameworks",
        "Complete 40 guided educational case analyses",
        "Receive the ACSBFN course-completion certificate on passing the assessments"
      ],
    },
    {
      id: "acgen", type: "cert", seq: 5, level: "Gut health program",
      name: "Advanced Certificate in Gut Ecology & Nutrition",
      abbr: "ACGEN",
      short: "An intensive educational program exploring digestive physiology, microbiome science, gut–body relationships and evidence-informed food, nutrition and lifestyle frameworks. Digestive conditions are discussed for educational awareness only.",
      award: "Advanced Certificate Holder in Gut Ecology & Nutrition, ACGEN",
      certTitle: "Advanced Certificate in Gut Ecology & Nutrition",
      certBody: "an advanced continuing-education program covering gastrointestinal physiology, gut microbiome science, intestinal barrier and gut–immune health, H. pylori, SIBO/IMO, microbial imbalances, digestive-marker education, nutrition strategies, supplement literacy and guided case analysis.",
      duration: "45 days", durationLong: "45-Day Intensive Educational Program · EMI available",
      access: "1-year access", price: 35000, emi: "2 × ₹17,850",
      overview: [
        "A 45-day intensive on the digestive system: physiology, microbial ecology, barrier function and the gut's relationships with immunity, metabolism and mood, plus the food, nutrition and lifestyle frameworks described in the literature.",
        "Digestive conditions are discussed for educational awareness only. The program does not teach diagnosis or treatment."
      ],
      curriculum: [
        { t: "Digestive Physiology", meta: "block 1", points: ["The digestive tract, organ by organ", "Secretions, motility and absorption", "Intestinal barrier and gut–immune relationships"] },
        { t: "Microbiome Science", meta: "block 2", points: ["Microbial ecology and diversity", "Microbial imbalance concepts", "Gut–brain and gut–metabolic relationships"] },
        { t: "Topics for Awareness", meta: "block 3", points: ["H. pylori, educational overview", "SIBO / IMO concepts and testing literature", "IBS and IBD discussed for awareness only", "Upper-GI and reflux topics"] },
        { t: "Marker Education & Frameworks", meta: "block 4", points: ["Digestive-marker and stool-testing education", "Evidence-informed food frameworks, fibre, fermented foods, structured elimination and reintroduction", "Supplement literacy, probiotics, prebiotics and botanicals", "Guided educational case analysis and referral considerations"] },
      ],
      outcomes: [
        "Explain digestive physiology and microbial ecology",
        "Discuss gut–immune, gut–brain and gut–metabolic relationships",
        "Describe digestive-marker and testing literature for educational purposes",
        "Build educational food and lifestyle frameworks for hypothetical cases",
        "Recognise red flags requiring medical referral",
        "Receive the ACGEN course-completion certificate on passing the assessments"
      ],
    },
    {
      id: "acfomh", type: "cert", seq: 6, level: "Obesity & metabolic health program",
      name: "Advanced Certificate in Functional Obesity & Metabolic Health",
      abbr: "ACFOMH",
      short: "An intensive educational program exploring obesity biology, metabolic health, insulin and incretin physiology, gut and hormone relationships, weight-regulation concepts, nutrition frameworks and sustainable lifestyle approaches.",
      award: "Advanced Certificate Holder in Functional Obesity & Metabolic Health, ACFOMH",
      certTitle: "Advanced Certificate in Functional Obesity & Metabolic Health",
      certBody: "an advanced continuing-education program covering obesity and metabolic-health science, weight-regulation mechanisms, gut–hormone–metabolic relationships, insulin resistance, GLP-1 and incretin education, metabolic adaptation, weight plateaus, muscle and nutrition science, sustainable weight-management strategies, supplement literacy and guided educational case analysis.",
      duration: "45 days", durationLong: "45-Day Intensive Educational Program · EMI available",
      access: "1-year access", price: 35000, emi: "2 × ₹17,850",
      overview: [
        "A 45-day intensive on weight regulation as physiology rather than willpower: appetite and satiety signalling, insulin and incretin biology, metabolic adaptation, muscle science and the food and lifestyle frameworks described in the literature.",
        "Includes GLP-1 and incretin education for awareness, the program does not teach prescription, dosing or medical management. No weight-loss outcome is promised."
      ],
      curriculum: [
        { t: "Obesity & Metabolic Science", meta: "block 1", points: ["Adipose tissue as an endocrine organ", "Energy balance, appetite and satiety signalling", "Metabolic-health markers, educational overview"] },
        { t: "Insulin & Incretin Physiology", meta: "block 2", points: ["Insulin resistance concepts and staging literature", "GLP-1 and incretin physiology, educational awareness only", "Gut–hormone–metabolic relationships"] },
        { t: "Adaptation & Plateaus", meta: "block 3", points: ["Metabolic adaptation and weight plateaus", "Muscle mass, protein and resistance-training science", "Sleep, circadian rhythm and stress physiology"] },
        { t: "Frameworks & Case Work", meta: "block 4", points: ["Sustainable food and lifestyle frameworks", "Supplement literacy and safety", "Guided educational case analysis", "Referral considerations and scope boundaries"] },
      ],
      outcomes: [
        "Explain weight regulation as endocrine and neurological physiology",
        "Discuss insulin, incretin and gut-hormone relationships",
        "Describe metabolic adaptation and plateau literature",
        "Build sustainable educational food and lifestyle frameworks",
        "Apply supplement literacy and referral boundaries",
        "Receive the ACFOMH course-completion certificate on passing the assessments"
      ],
    },
  ];

  /* ---------------- ADVANCED NUTRITION MASTERCLASSES (8) ---------------- */
  const masteryCommon = {
    duration: "1 week", access: "6-month replay access", price: 5000,
    format: [
      "Recorded advanced educational lectures",
      "Topic-focused food and lifestyle resource library",
      "Blood-report education and guided interpretation exercises",
      "Final educational case assessment",
      "Course-completion certificate and verifiable completion badge"
    ],
    eligible: "Designed for learners who already hold nutrition fundamentals, ACSBFN or a comparable foundation. Eligibility is reviewed before enrolment."
  };
  const masteries = [
    { id: "thyroid", seq: 1, name: "Thyroid–Metabolic Intelligence",
      short: "Explore thyroid physiology, common thyroid-report parameters, nutrition relationships and lifestyle influences. Hashimoto's and Graves' disease are discussed for educational awareness only.",
      focus: ["Thyroid physiology and the hypothalamic–pituitary–thyroid axis", "Common thyroid-report parameters, TSH, FT3, FT4, rT3, antibodies", "Autoimmune thyroid topics discussed for awareness only", "Nutrient cofactors, iodine, selenium, iron, zinc", "Thyroid relationships with digestion and stress physiology", "Educational food and lifestyle frameworks, case by case"] },
    { id: "cardio-metabolic", seq: 2, name: "CardioMetabolic Systems Code",
      short: "Explore insulin physiology, glucose regulation, lipids, blood pressure and cardiovascular–metabolic relationships through an educational nutrition lens.",
      focus: ["Insulin physiology and glucose regulation", "Lipid panels and lipoprotein education", "Blood pressure as a systems signal", "Inflammatory and endothelial marker education", "Cardiometabolic food framework design", "Movement and circadian influences on metabolic health"] },
    { id: "estro", seq: 3, name: "EstroMetabolic Transition",
      short: "Explore perimenopause and menopause physiology, estrogen metabolism, bone health, brain health, body composition and nutrition-related lifestyle considerations.",
      focus: ["Perimenopause and menopause physiology", "Estrogen metabolism pathways and marker education", "Bone, brain and cardiovascular considerations", "Body-composition shifts and nutrition frameworks", "Sleep, mood and thermoregulation topics", "Scope, safety and collaboration with treating clinicians"] },
    { id: "reproductive", seq: 4, name: "Female Hormone & Reproductive Intelligence",
      short: "Explore menstrual physiology, ovarian hormones, PCOS/PMOS concepts, fertility-related nutrition and reproductive health across different life stages.",
      focus: ["Menstrual cycle physiology and hormone testing windows", "Ovarian hormones and androgen physiology", "PCOS and PMOS concepts, educational awareness only", "Preconception nutrition education for both partners", "Thyroid, insulin and prolactin relationships", "Nutrition considerations across reproductive life stages"] },
    { id: "inflammation", seq: 5, name: "The Inflammation–Immunity Matrix",
      short: "Explore inflammatory pathways, immune–nutrition relationships, oxidative stress and evidence-informed food and lifestyle concepts.",
      focus: ["Inflammatory pathways and resolution biology", "Inflammation marker education, hs-CRP, ESR, homocysteine, ferritin patterns", "Immune–nutrition relationships", "Oxidative stress and antioxidant systems", "Evidence-informed food frameworks and structured elimination education", "Guided educational case discussions"] },
    { id: "lymphatic", seq: 6, name: "Lymphatic Flow & Fluid Balance",
      short: "Explore lymphatic physiology, circulation, fluid balance, movement, nutrition and lifestyle concepts supporting general well-being.",
      focus: ["Lymphatic anatomy and physiology", "Circulation and fluid-balance regulation", "Sodium, potassium and hydration concepts", "Movement, breathing and lymphatic flow", "Nutrition and lifestyle concepts for general well-being", "When to refer, swelling and circulatory red flags"] },
    { id: "pmos", seq: 7, name: "PMOS & Female Metabolic Intelligence",
      short: "Explore polyendocrine–metabolic–ovarian physiology, menstrual and ovulatory patterns, insulin–hormone relationships, androgen physiology, inflammation and nutrition-related lifestyle concepts. PMOS and PCOS are discussed for educational awareness only.",
      focus: ["Polyendocrine–metabolic–ovarian physiology", "Menstrual and ovulatory pattern education", "Insulin–hormone relationships", "Androgen physiology and marker education", "Inflammation and metabolic relationships", "Educational nutrition and lifestyle frameworks"] },
    { id: "fasting", seq: 8, name: "The Fasting & Metabolic Rhythm Code",
      short: "Explore fasting physiology, circadian rhythms, meal timing, metabolic flexibility and safety considerations across different life stages.",
      focus: ["Fasting physiology and metabolic flexibility", "Circadian rhythm and meal-timing research", "Fed and fasted metabolic states", "Who fasting is not appropriate for, safety and contraindication awareness", "Life-stage considerations, adolescence, pregnancy, older adults", "Educational frameworks and guided case discussions"] },
  ].map(m => Object.assign({ type: "mastery" }, masteryCommon, m));

  /* ---------------- FOCUSED LEARNING PROGRAMS (9) ---------------- */
  const specs = [
    { id: "maternity", seq: 1, name: "Advanced Maternal Nutrition Across Life Stages", price: 18000, duration: "10 modules",
      short: "Explore general nutrition concepts from preconception through pregnancy, lactation and postpartum, including maternal physiology and nutrient requirements.",
      curriculum: [
        { t: "Preconception & Prenatal Foundations", meta: "modules 1–2", points: ["Nutrients associated with fertility; preparing the body for pregnancy", "Vitamins and minerals; trimester-wise dietary concepts", "Metabolic adaptations, energy needs and healthy weight gain"] },
        { t: "Hormones & Thyroid in Pregnancy", meta: "modules 3–4", points: ["Progesterone, estrogen and hCG physiology", "Thyroid function in pregnancy; iodine and selenium education", "Thyroid topics in pregnancy discussed for awareness only"] },
        { t: "Nausea, Anaemia & Awareness Topics", meta: "modules 5–7", points: ["Pregnancy nausea, physiology and food concepts", "Iron and folate education", "Hypertension, electrolytes and gestational diabetes discussed for awareness", "Preeclampsia, risk-factor education and referral considerations"] },
        { t: "Epigenetics & Birth", meta: "modules 8–9", points: ["Placental development; oxidative stress and antioxidants", "Mitochondrial physiology and CoQ10 research", "Birth methods and nutrition concepts for recovery"] },
        { t: "Postpartum & Infant Nutrition", meta: "module 10", points: ["Lactation nutrition concepts", "First foods, allergen introduction and infant gut development", "Postpartum physical and mental well-being"] },
      ] },
    { id: "pediatric", seq: 2, name: "Advanced Paediatric Nutrition & Growth Foundations", price: 18000, duration: "12 modules",
      short: "Explore age-appropriate nutrition concepts from infancy through childhood, including growth, development, feeding principles and general nutrient requirements.",
      curriculum: [
        { t: "Foundations & Feeding", meta: "modules 1–4", points: ["Nutrition foundations for paediatric well-being", "Infant feeding, breast, bottle, weaning", "Early nutrition and long-term health programming", "Childhood nutrition through the growth years"] },
        { t: "Awareness Topics", meta: "modules 5–10", points: ["Digestive and feeding difficulties, educational awareness", "Macronutrient needs by age", "Chronic childhood conditions discussed for awareness only", "Growth monitoring concepts"] },
        { t: "Special Situations", meta: "modules 11–12", points: ["Particular life stages and their nutrient demands", "Undernutrition, educational overview and referral considerations"] },
      ] },
    { id: "sports", seq: 3, name: "Advanced Sports Nutrition & Human Performance", price: 18000, duration: "12 modules",
      short: "Explore energy systems, macronutrients, hydration, recovery and general nutrition strategies for active individuals.",
      curriculum: [
        { t: "Energy & Macros", meta: "modules 1–3", points: ["Energy systems, ATP, glycogen, fat; aerobic and anaerobic pathways", "Carbohydrate, protein and fat concepts for training", "Micronutrients associated with performance"] },
        { t: "Hydration & Ergogenics", meta: "modules 4–6", points: ["Fluid needs and electrolyte concepts", "Creatine, caffeine, beta-alanine, evidence review", "Food-first ergogenic concepts; digestion in active individuals"] },
        { t: "Timing & Context", meta: "modules 7–9", points: ["Pre, intra and post-training fuelling concepts", "Travel and altitude nutrition", "Female, male and age-specific considerations"] },
        { t: "Body Composition & Recovery", meta: "modules 10–12", points: ["Body-composition assessment methods", "Sleep and recovery physiology", "Personalising plans within scope"] },
      ] },
    { id: "gut-transformation", seq: 4, name: "Gut & Digestive Wellness Program", price: 25000, duration: "8 weeks", featured: true,
      short: "A focused educational program on digestive physiology, microbial balance and the food and lifestyle frameworks described in the literature.",
      curriculum: [
        { t: "Understand", meta: "weeks 1–2", points: ["Digestive symptom mapping and timelines, educational method", "Stool and breath testing literature", "Digestive-marker education"] },
        { t: "Frameworks", meta: "weeks 3–6", points: ["Structured food frameworks, elimination through reintroduction", "Fibre, fermented foods and diversity concepts", "Supplement literacy, probiotics, prebiotics and botanicals"] },
        { t: "Sustain", meta: "weeks 7–8", points: ["Maintenance nutrition and lifestyle concepts", "Relapse-prevention education", "Red flags and when to refer"] },
      ] },
    { id: "obesity-glp1", seq: 5, name: "Obesity Biology & GLP-1 Education", price: 15000, duration: "6 weeks",
      short: "A focused educational program on weight-regulation physiology and the GLP-1 and incretin literature. Discussed for awareness only, not prescription or dosing.",
      focus: ["Weight regulation as hormonal and neurological physiology", "GLP-1 and incretin physiology, educational awareness only", "Muscle preservation and protein science", "Food and lifestyle frameworks alongside medical care", "Plateaus, rebound and maintenance research", "Behaviour and nervous-system concepts"] },
    { id: "beyond-ozempic", seq: 6, name: "Beyond Ozempic, Satiety Biology Education", price: 12000, duration: "4 weeks",
      short: "A focused educational program on satiety physiology and the food, fibre and microbiome research associated with endogenous GLP-1.",
      focus: ["The incretin system explained", "Foods and fibres studied in relation to endogenous GLP-1", "Microbiome and satiety research", "Meal sequencing and timing literature", "Nutrition education alongside medical care", "Educational case discussions"] },
    { id: "signalome", seq: 7, name: "Signalome, Peptide Science & Cellular Signalling", price: 8000, duration: "2 weeks", isNew: true,
      short: "A two-week educational program exploring peptide biology, cellular communication and emerging research.",
      focus: ["Cell-signalling fundamentals", "Peptide classes and their physiology", "Evidence review, safety and scope boundaries", "Where nutrition intersects with signalling pathways", "Guided educational discussions with faculty"] },
    { id: "longevica", seq: 8, name: "Longevica, Nutrition Science for Healthy Ageing", price: 8000, duration: "2 weeks", isNew: true,
      short: "A two-week educational program covering the biology of ageing, nutrition and evidence-informed healthy-ageing strategies.",
      focus: ["Hallmarks of ageing, a practical tour", "Biological-age marker education", "Muscle, bone and brain preservation concepts", "Protein, fasting and healthy-ageing research debates", "Building an educational healthy-ageing framework"] },
    { id: "humanos", seq: 9, name: "HumanOS, Biohacking Science & Human Wellbeing", price: 8000, duration: "2 weeks", isNew: true,
      short: "A two-week educational introduction to measurable lifestyle practices, recovery, sleep and human-performance research.",
      focus: ["Sleep, light and circadian research", "Wearables and what their data can and cannot show", "Cold, heat and hormetic stressor literature", "Cognitive nutrition research", "Separating evidence from hype"] },
  ].map(s => Object.assign({ type: "spec", access: "6-month access" }, s));

  /* ---------------- CONDITIONS (6) ---------------- */
  const framework = [
    { t: "Note the presenting information", d: "Record the concerns as described, in the individual's own words.", q: "Reported concerns are clues, never a diagnosis." },
    { t: "Build the timeline", d: "Map events, exposures and life stages across the years." },
    { t: "Systems review", d: "Consider digestion, metabolism, hormones, thyroid, immunity and neurological function as one connected web." },
    { t: "Blood-report education", d: "Read the reported markers as patterns for educational understanding. Not for diagnosis." },
    { t: "Explore possible contributing factors", d: "Discuss which nutrition and lifestyle factors may plausibly contribute, based on the literature." },
    { t: "Identify lifestyle load", d: "Note the habits, exposures and stressors that may be maintaining the picture." },
    { t: "Prioritise", d: "Sequence educational recommendations by likely leverage rather than changing everything at once." },
    { t: "Draft a food framework", d: "Food first, an educational framework matched to the contributing factors discussed." },
    { t: "Supplement literacy", d: "Consider evidence, interactions and safety. Never a prescription or a shopping list." },
    { t: "Consider the nervous system", d: "Stress, sleep and nervous-system state shape whether any framework is realistic." },
    { t: "Review, monitor, refer", d: "Plan review points, note what would be re-checked, and refer to licensed clinicians whenever required." },
  ];

  const conditions = [
    {
      id: "diabetes", name: "Blood Sugar & Metabolic Health", tagline: "Explore type 2 diabetes and insulin-resistance concepts, metabolic physiology and their general relationships with nutrition and lifestyle.",
      intro: "Insulin physiology often shifts for years before fasting glucose crosses a reported cut-off. This library studies that pattern for educational understanding, how markers are read, which nutrition and lifestyle factors the literature associates with them, and where medical care must lead.",
      roots: ["Insulin resistance & hyperinsulinemia", "Visceral adiposity & fatty liver", "Chronic inflammation", "Circadian disruption & poor sleep", "Sarcopenia, low muscle mass", "Chronic stress & cortisol patterns"],
      cases: [
        { who: "Ramesh, 46 · IT manager", cc: "Fatigue after meals, frequent urination, HbA1c 8.1%", clues: "Weight creeping up since his 20s; 'borderline sugar' flagged 9 years before diagnosis, never followed up.", roots: "Severe insulin resistance, fatty liver (raised SGPT), almost no muscle mass, midnight sleep.", focus: "Protein-anchored therapeutic diet, resistance training, meal sequencing; staged supplement support.", shift: "Learning point: long-standing 'borderline' readings are discussed as an early pattern; any medication decisions remain with the treating physician." },
        { who: "Farida, 52 · homemaker", cc: "Burning feet at night, blurry vision episodes, HbA1c 9.4%", clues: "Gestational diabetes at 31, the earliest signal. Twenty years of high-carb vegetarian meals and afternoon fatigue.", roots: "Long-standing insulin resistance, B12 deficiency worsening neuropathy, low protein intake.", focus: "Protein-first vegetarian plan, B12 & alpha-lipoic support, walking after meals.", shift: "Learning point: how gestational history and long-term eating patterns are considered together; nerve and eye symptoms require medical referral." },
        { who: "Vikram, 38 · founder", cc: "'Pre-diabetes', 3 am waking, belly fat despite gym", clues: "Fasting insulin never tested until intake, it was 3× optimal while glucose still looked 'normal'.", roots: "Hyperinsulinemia, cortisol-driven night waking, alcohol-heavy client dinners.", focus: "Insulin-lowering diet, alcohol framework, sleep & stress work before any supplement.", shift: "Learning point: why fasting insulin is discussed alongside glucose when studying metabolic patterns." },
        { who: "Meenakshi, 61 · retired teacher", cc: "Diabetic 15 years, on 3 medications, still rising HbA1c", clues: "Every medication increase followed a life stressor, never addressed. Diet 'controlled' but 70% refined carbs.", roots: "Beta-cell exhaustion pattern, sarcopenia, chronic constipation hinting at gut dysfunction.", focus: "Gut restoration first, then carbohydrate redistribution and strength work; tight physician coordination.", shift: "Learning point: how stress and life events are mapped on a timeline; medication management stays with the physician." },
        { who: "Arjun, 29 · delivery rider", cc: "Diagnosed type 2 at 29, shocked, 'I'm not even fat'", clues: "TOFI pattern, thin outside, fat inside. Night shifts for 6 years; meals at 2 am.", roots: "Circadian disruption driving insulin resistance, visceral fat on a lean frame, vitamin D 9 ng/mL.", focus: "Meal-timing redesign around shifts, vitamin D repletion, sleep anchoring.", shift: "Learning point: shift work and meal timing as possible contributing factors, independent of body weight." },
      ],
      related: { cert: "acfomh", mastery: "cardio-metabolic", spec: "obesity-glp1" },
    },
    {
      id: "thyroid", name: "Thyroid Health & Nutrition", tagline: "Explore hypothyroidism, Hashimoto's and common thyroid-report parameters through a general nutrition-education framework.",
      intro: "Thyroid reports are frequently reduced to a single number. This library studies the full panel for educational understanding, what each parameter measures, which nutrient cofactors the literature discusses, and why thyroid topics always sit alongside medical care.",
      roots: ["Autoimmunity (Hashimoto's), the leading driver", "Nutrient gaps, iodine, selenium, iron, zinc", "Gut dysfunction & poor T4→T3 conversion", "Chronic stress suppressing the axis", "Environmental toxin load", "Post-partum thyroid shifts"],
      cases: [
        { who: "Deepa, 34 · architect", cc: "Exhaustion, hair falling in clumps, weight gain despite dieting", clues: "TSH 'normal' at 4.1 for 6 years. Antibodies were never tested, TPO came back at 480.", roots: "Undiagnosed Hashimoto's, ferritin 11, chronic calorie restriction slowing conversion.", focus: "Autoimmune-focused diet, iron & selenium repletion, stop the crash dieting.", shift: "Learning point: why antibody testing is discussed alongside TSH for educational understanding; diagnosis and management stay with the treating doctor." },
        { who: "Kavitha, 41 · banker", cc: "Cold hands, constipation, brain fog by 3 pm", clues: "Symptoms began after her second delivery, classic post-partum onset, dismissed for 8 years.", roots: "Subclinical hypothyroidism (TSH 5.8, low FT3), low-carb diet worsening conversion, B12 deficiency.", focus: "Conversion-support nutrition, carbohydrate re-introduction, B12 & zinc.", shift: "Learning point: how postpartum history and digestion are considered in a thyroid-education framework." },
        { who: "Sunil, 47 · professor", cc: "Fatigue, high cholesterol 'resistant' to statins, low mood", clues: "Nobody connected the LDL to the thyroid. rT3 was double the optimal, a brake on his metabolism.", roots: "High reverse T3 from chronic work stress and crash exercise; selenium & vitamin D deficits.", focus: "Stress-axis work first, nutrient repletion, exercise redesigned from punishment to stimulus.", shift: "Learning point: how lipid and thyroid markers may be interrelated, discussed for pattern awareness only." },
        { who: "Ritu, 28 · newlywed", cc: "Irregular cycles, difficulty conceiving, dry skin", clues: "TSH of 3.9 called 'fine', but optimal for conception is nearer 1–2. A fertility clinic was the first to flag it.", roots: "Subclinical hypothyroidism affecting ovulation; iodine-poor diet; undereating.", focus: "Fertility-range thyroid support, food-first iodine & selenium, adequate calories.", shift: "Learning point: thyroid and cycle relationships discussed within fertility education; fertility care stays with the specialist." },
        { who: "Lakshmi, 56 · homemaker", cc: "On thyroxine 12 years, still tired, 'my reports are normal'", clues: "Dose-adjusted by TSH alone for a decade. FT3 had never once been measured.", roots: "Poor T4→T3 conversion, gut dysbiosis, ferritin 18, cortisol dysrhythmia.", focus: "Gut repair, iron repletion, conversion cofactors; physician-coordinated dose review.", shift: "Learning point: why a single marker rarely tells the whole story; dosing decisions remain with the prescribing doctor." },
      ],
      related: { cert: "blood-markers", mastery: "thyroid", spec: "gut-transformation" },
    },
    {
      id: "ibs", name: "Digestive Health & Gut Nutrition", tagline: "Explore digestive physiology, bloating, bowel patterns, IBS concepts, gut ecology and nutrition-related lifestyle considerations.",
      intro: "IBS is a description rather than an explanation. This library studies the physiology behind digestive complaints for educational purposes, microbial balance, motility, food reactions and gut–brain relationships, and where each requires medical assessment.",
      roots: ["SIBO / SIFO, bacterial & fungal overgrowth", "Dysbiosis & low microbial diversity", "Food intolerances & histamine load", "Post-infectious gut damage", "Gut–brain axis dysfunction & visceral hypersensitivity", "Low stomach acid & enzyme insufficiency"],
      cases: [
        { who: "Ananya, 26 · designer", cc: "Bloating within an hour of every meal, 'looks 6 months pregnant by evening'", clues: "Started after a bout of food poisoning in college, post-infectious IBS, never linked.", roots: "Methane-positive SIBO, slowed motility, fear-driven food restriction down to 8 'safe' foods.", focus: "SIBO framework, prokinetic support, structured food re-expansion.", shift: "Learning point: how a post-infection timeline is considered when studying digestive complaints." },
        { who: "Joseph, 44 · chef", cc: "Alternating constipation and urgency, 15 years of antacids", clues: "Heartburn since his 20s treated with acid suppression, while his actual acid was low.", roots: "Hypochlorhydria from long-term PPIs, downstream dysbiosis, B12 and iron depletion.", focus: "Physician-coordinated PPI taper, digestive support, mineral repletion, fermented-food ladder.", shift: "Learning point: the educational discussion around long-term acid-suppression and digestion; changes to medication are for the physician." },
        { who: "Priyanka, 33 · lawyer", cc: "Diarrhea before every court appearance, cramping, exhaustion", clues: "Symptoms track stress with total precision, the gut–brain axis was the primary lesion.", roots: "Visceral hypersensitivity, cortisol spikes, caffeine on an empty stomach, no safety signals to the gut.", focus: "Nervous-system regulation first (breath work, meal rituals), then gentle microbiome rebuilding.", shift: "Learning point: the gut–brain relationship as a possible contributing factor alongside diet." },
        { who: "Imran, 51 · shopkeeper", cc: "Gas, sour belching, undigested food in stool", clues: "Symptoms worsened steadily after gallbladder removal 4 years ago, fat digestion was never supported.", roots: "Bile insufficiency, pancreatic enzyme insufficiency, fat-soluble vitamin depletion.", focus: "Bile & enzyme support, smaller fat loads more often, A/D/E/K repletion.", shift: "Learning point: fat digestion after gallbladder removal as a topic for educational discussion and referral." },
        { who: "Shreya, 38 · HR head", cc: "IBS-C 'forever', skin rashes, headaches after fermented foods", clues: "The rash-plus-gut pattern pointed at histamine, confirmed by a low-histamine trial.", roots: "Histamine intolerance on top of dysbiosis; DAO insufficiency; daily kombucha making it worse.", focus: "Short low-histamine phase, DAO cofactors, targeted probiotic strains, then reintroduction.", shift: "Learning point: how structured food trials are framed educationally, and when allergy or dermatology referral is needed." },
      ],
      related: { cert: "acgen", mastery: "inflammation", spec: "gut-transformation" },
    },
    {
      id: "obesity", name: "Weight Science & Metabolic Regulation", tagline: "Explore appetite regulation, endocrine signalling, insulin physiology, body composition and sustainable nutrition concepts, beyond willpower-based explanations.",
      intro: "Energy balance matters, and so does signalling. This library studies weight regulation as physiology for educational purposes: insulin, leptin, thyroid, cortisol, sleep and muscle mass, plus GLP-1 and incretin education for awareness only. No outcome is promised.",
      roots: ["Hyperinsulinemia blocking fat release", "Leptin resistance & broken satiety signalling", "Low muscle mass & metabolic rate", "Sleep debt & circadian disruption", "Chronic dieting & metabolic adaptation", "Stress eating & reward-pathway loops"],
      cases: [
        { who: "Neha, 35 · marketing lead", cc: "Weight regain after every diet, '5 diets, 40 kilos lost, 50 regained'", clues: "Each crash diet lowered her metabolic rate further; muscle loss was never measured.", roots: "Metabolic adaptation, sarcopenia, leptin resistance, all-or-nothing eating psychology.", focus: "Reverse dieting with protein anchor, strength training, no forbidden foods.", shift: "Learning point: repeated restrictive dieting and muscle preservation, discussed from the research literature." },
        { who: "Rajiv, 48 · accountant", cc: "Central obesity, snoring, 'always hungry at night'", clues: "Untreated sleep apnea was driving night hunger, hunger hormones invert without deep sleep.", roots: "Sleep apnea (referred out), ghrelin/leptin inversion, insulin resistance, desk-bound days.", focus: "Sleep referral first, then meal timing, protein-forward dinners, walk breaks.", shift: "Learning point: sleep as a possible contributing factor in appetite regulation; sleep-disorder assessment requires medical referral." },
        { who: "Fatima, 42 · homemaker", cc: "Weight gain 20 kg since hysterectomy, joint pain, low mood", clues: "Surgical menopause at 38 changed her endocrine landscape overnight; nobody adjusted her nutrition.", roots: "Estrogen loss shifting fat central, thyroid slowdown, vitamin D & omega-3 deficits, grief.", focus: "Menopause-informed nutrition, strength work for joints, targeted repletion, counselling referral.", shift: "Learning point: hormonal transitions after surgery and how they are considered in a lifestyle-education framework." },
        { who: "Aditya, 31 · gamer", cc: "BMI 38, prediabetic, starting GLP-1 with his physician", clues: "Came for GLP-1 'side-kick' support, the drugs suppress appetite but don't teach eating.", roots: "Ultra-processed diet, zero structured meals, muscle mass in lowest decile.", focus: "Protein floors to protect muscle on GLP-1, hydration & fibre framework, gym onboarding.", shift: "Learning point: nutrition education alongside physician-led GLP-1 care, with a focus on protein and muscle preservation." },
        { who: "Sarala, 58 · grandmother", cc: "'Eats like a bird', still gaining; cold, puffy, exhausted", clues: "The classic hypothyroid-obesity overlap, her thyroid had been 'borderline' for 15 years.", roots: "Undertreated hypothyroidism, severe undereating (900 kcal), muscle wasting.", focus: "Eat more, not less, protein-led refeeding; thyroid workup with her physician.", shift: "Learning point: overlapping thyroid and metabolic patterns, and why medical review comes first." },
      ],
      related: { cert: "acfomh", mastery: "fasting", spec: "obesity-glp1" },
    },
    {
      id: "inflammation", name: "Inflammation & Nutritional Biochemistry", tagline: "Explore inflammatory pathways, oxidative stress, immune–nutrition relationships and evidence-informed food and lifestyle concepts.",
      intro: "Inflammation is discussed constantly and measured rarely. This library studies the pathways, the markers used in research and reporting, and the food and lifestyle concepts the literature associates with them, for educational understanding only.",
      roots: ["Gut permeability & endotoxemia", "Visceral fat as an inflammatory organ", "Chronic low-grade infections", "Omega-6:3 imbalance & processed oils", "Poor sleep & unresolved stress", "Environmental toxin exposure"],
      cases: [
        { who: "Mohan, 54 · driver", cc: "Every joint aches by evening; hs-CRP 6.8", clues: "Pain moved around, not one joint's problem but the whole system's. Fried-food lunches daily for 20 years.", roots: "Diet-driven inflammation (omega imbalance), visceral adiposity, fatty liver.", focus: "Oil swap, omega-3 repletion, vegetable-forward therapeutic diet, gentle movement.", shift: "Learning point: how inflammation markers and daily food patterns are discussed together for educational purposes." },
        { who: "Grace, 39 · nurse", cc: "Fatigue, recurring mouth ulcers, 'inflamed everything', ANA borderline", clues: "Night-shift work for 11 years; the immune system never got its repair window.", roots: "Circadian immune disruption, gut permeability, vitamin D 12 ng/mL, early autoimmune activation.", focus: "Shift-worker sleep architecture, gut barrier framework, vitamin D & omega-3s.", shift: "Learning point: circadian disruption and immune relationships; borderline antibody results require medical follow-up." },
        { who: "Bhavesh, 45 · trader", cc: "Chest heaviness episodes, normal angiography, hs-CRP & homocysteine both high", clues: "Cleared cardiologically, but his inflammatory markers said the fire was real and vascular.", roots: "Homocysteine 24 (B-vitamin pathway), sedentary stress, 4 hours of sleep in market season.", focus: "Methylation-support nutrition, sleep boundaries, daily walks; cardiology follow-up kept.", shift: "Learning point: why inflammatory and homocysteine markers are discussed even after cardiac clearance, always alongside the cardiologist." },
        { who: "Devi, 60 · retired clerk", cc: "Diagnosed rheumatoid arthritis, wants food to help alongside treatment", clues: "Flares followed specific foods she'd noticed for years, nobody had ever asked her.", roots: "Gut dysbiosis, nightshade & gluten sensitivity (confirmed by structured elimination), low omega-3 index.", focus: "Elimination–reintroduction done properly, gut restoration, omega-3s, alongside her rheumatologist's plan.", shift: "Learning point: food-and-symptom journalling as an educational tool alongside rheumatology care; medication remains unchanged unless the doctor advises." },
        { who: "Karan, 36 · consultant", cc: "Brain fog, afternoon crashes, 'inflamed but nothing is wrong'", clues: "All 'normal' reports, but ferritin 380 with normal iron said inflammation, and his gut history said why.", roots: "SIBO-driven endotoxemia, ultra-processed travel diet, zero resistance training.", focus: "Gut framework first, travel-proof food system, strength training as anti-inflammatory medicine.", shift: "Learning point: iron status and cognitive complaints as an educational pattern; iron supplementation decisions sit with the clinician." },
      ],
      related: { cert: "cafsn", mastery: "inflammation", spec: "gut-transformation" },
    },
    {
      id: "gynaec", name: "Women's Hormonal & Reproductive Nutrition", tagline: "Explore menstrual physiology, PCOS/PMOS, endometriosis and menopause concepts and their general relationships with nutrition and lifestyle.",
      intro: "Menstrual and reproductive physiology reflects the whole system, insulin, thyroid, stress and digestion all speak through the cycle. This library studies those relationships for educational understanding, alongside the medical care these topics require.",
      roots: ["Insulin resistance driving androgen excess", "Estrogen–progesterone imbalance", "Thyroid involvement in cycle disorders", "Chronic stress & hypothalamic suppression", "Gut–estrogen (estrobolome) dysfunction", "Nutrient depletion, iron, B6, magnesium, zinc"],
      cases: [
        { who: "Sneha, 24 · student", cc: "No period for 7 months, acne, weight gain, diagnosed PCOS", clues: "Symptoms exploded during exam year, stress plus 2 am snacking plus zero movement.", roots: "Insulin-driven PCOS phenotype, disrupted circadian eating, vitamin D deficiency.", focus: "Blood-sugar-stabilising diet, movement she enjoys, sleep anchoring, targeted inositol support.", shift: "Learning point: insulin and androgen relationships in cycle education, alongside gynaecological care." },
        { who: "Rekha, 37 · manager", cc: "Painful heavy periods, bloating, fatigue, endometriosis suspected", clues: "Pain escalating for 10 years, managed only with painkillers; inflammation never addressed.", roots: "High inflammatory load, estrogen dominance pattern, constipation impairing estrogen clearance.", focus: "Anti-inflammatory therapeutic diet, fibre & estrobolome support, omega-3s; gynaecologist care continued.", shift: "Learning point: inflammation and pain patterns discussed for awareness; diagnosis and treatment of endometriosis are medical." },
        { who: "Anita, 49 · principal", cc: "Hot flashes hourly, insomnia, anxiety 'out of nowhere'", clues: "Perimenopause hit alongside a caffeine-and-skipped-lunch work pattern that amplified every symptom.", roots: "Estrogen fluctuation + blood-sugar swings + cortisol chaos, three waves stacking.", focus: "Blood-sugar steadiness first, phytoestrogen-rich foods, magnesium, evening wind-down framework.", shift: "Learning point: sleep and temperature regulation during menopause, studied through a nutrition and lifestyle lens." },
        { who: "Pooja, 31 · pharmacist", cc: "Trying to conceive 2 years; 'all tests normal'", clues: "Luteal phase only 8 days, visible in her cycle data, invisible in one-off labs.", roots: "Low progesterone from chronic undereating and over-exercise; subclinical thyroid slowdown.", focus: "Fuel first, calories up, training rebalanced; seed-to-full-fat dairy nutrition; thyroid support.", shift: "Learning point: luteal-phase education and preconception nutrition concepts, alongside fertility care." },
        { who: "Vasudha, 44 · caterer", cc: "Flooding periods, exhaustion, hair loss, ferritin 6", clues: "Years of heavy bleeding dismissed as 'normal for her' had drained her iron to the floor.", roots: "Fibroid-driven bleeding (gynaecologist managing), iron-deficiency spiral, thyroid strain.", focus: "Aggressive nutritional iron repletion with cofactors, thyroid support; specialist care coordinated.", shift: "Learning point: recognising iron-deficiency patterns in reports and referring for medical evaluation." },
      ],
      related: { cert: "acsbfn", mastery: "pmos", spec: "maternity" },
    },
  ];

  /* ---------------- PEOPLE ---------------- */
  const leaders = [
    { name: "Sana Fatima", role: "Founder & Educational Director", tone: "clay",
      bio: "Sana founded EverHealthy to bridge the gaps between foundational nutrition science and its responsible, real-world application. She leads curriculum development with educational contributions from qualified doctors, clinical nutritionists and specialist educators." },
    { name: "Md. Rauf", role: "Director", tone: "forest",
      bio: "Rauf oversees academy operations, learner coordination and institutional development, supporting the systems and standards behind every EverHealthy program." },
  ];
  const mentors = [
    { name: "Sana Fatima", role: "Functional Nutrition · Founder", tone: "clay" },
    { name: "Dr. Prajna", role: "Educational Mentor", tone: "forest" },
    { name: "Ramya", role: "Nutrition Educator", tone: "berry" },
    { name: "Dr. Sandip", role: "Educational Mentor", tone: "forest" },
    { name: "Dr. Khyati", role: "Paediatrics · Faculty", tone: "clay" },
    { name: "Dr. Yogita", role: "Educational Mentor", tone: "berry" },
    { name: "Dr. Vasuki", role: "Educational Mentor", tone: "forest" },
  ];
  const team = [
    { name: "Zinath", role: "Management Head", tone: "forest" },
    { name: "Shweta", role: "Nutritionist", tone: "clay" },
    { name: "Dr. Poornima Bhat", role: "Faculty Support", tone: "berry" },
  ];

  /* ---------------- LEARNER EXPERIENCES & FAQ ---------------- */
  const testimonials = [
    { quote: "The blood-report education module helped me better understand how common parameters may relate to nutrition and lifestyle. It added valuable structure to my learning.",
      name: "[Verified Learner Name]", role: "[Existing qualification / role, if verified]" },
    { quote: "The assessments and educational case studies encouraged me to apply systems-based thinking while remaining within my existing professional scope.",
      name: "[Verified Learner Name]", role: "[Existing qualification / role, if verified]" },
    { quote: "The alumni learning community, case discussions and mentor sessions continue to support my professional development.",
      name: "[Verified Learner Name]", role: "[Existing qualification / role, if verified]" },
  ];

  const faqs = [
    { q: "Do I need a nutrition or medical background?", a: "Functional Nutrition Foundations is open to learners with a science background or strong self-study discipline. CAFSN, ACSBFN and the Advanced Nutrition Masterclasses assume nutrition fundamentals, eligibility is reviewed before enrolment." },
    { q: "How is course completion assessed?", a: "Through three assessments in sequence: a timed nutrition knowledge MCQ (pass mark 70%, two attempts included), a written educational case analysis assessed by faculty, and a food-and-lifestyle planning capstone presented to faculty." },
    { q: "What exactly does the certificate confirm?", a: "It confirms completion of the academy's educational curriculum and assessments. It is a private continuing-education certificate, not a degree, diploma, statutory certification, professional qualification, licence, registration or authorisation to diagnose, prescribe or treat disease." },
    { q: "Are sessions live or self-paced?", a: "Both. Scheduled live sessions are recorded and indexed, learner-support sessions run weekly, and modules stay available on demand throughout your access window." },
    { q: "What can I do with the learning afterwards?", a: "Learners apply the education within their existing qualifications, competence and applicable law, and collaborate with or refer to appropriately licensed healthcare professionals whenever required. The program does not extend anyone's scope of practice." },
    { q: "What are the fee and refund terms?", a: "Every program can be paid in instalments, shown on each program page. A full refund is available within 7 days of program start if less than one module has been completed." },
  ];

  const support = [
    "Individual nutrition assessment",
    "Personalised meal-planning guidance",
    "Practical lifestyle support",
    "Built around your food preferences and routine",
    "General wellness goals, reviewed with you",
  ];

  /* ---------------- SHARED COMPLIANCE COPY ---------------- */
  const copy = {
    footerAbout: "An independent nutrition education academy offering structured continuing-education programs, assessments and case-based learning in nutrition, systems biology and general wellness.",
    footerDisclaimer: "Educational Disclaimer: Programs and certificates are provided for continuing education and confirm course completion only. They do not constitute a degree, diploma, professional qualification, statutory certification, licence, registration or authority to practise, diagnose, prescribe or treat disease.",
    masterclass: "These masterclasses are offered for continuing education and general knowledge development. Any certificate issued confirms course completion only and is not a degree, diploma, professional qualification, statutory certification, licence or authorisation to diagnose, prescribe or treat disease. Health conditions, blood reports, supplements and nutrition frameworks are discussed for educational purposes only.",
    caseLibrary: "This library is provided solely for continuing education. Case studies are fictional, simulated or appropriately de-identified and are not individual medical advice. Health conditions, laboratory reports, supplements and nutrition approaches are discussed for educational purposes only. The content does not authorise learners to diagnose, prescribe, treat or alter medical care.",
    caseShort: "Cases are provided solely for education. They do not constitute medical advice, diagnosis, treatment or individualised clinical frameworks. Any real case information is used only with appropriate consent and de-identification.",
    assessment: "Assessments evaluate learning within the program only. Passing them does not confer a medical qualification, professional licence, statutory registration or authority to diagnose, prescribe or treat.",
    certificate: "EverHealthy certificates are private continuing-education credentials confirming successful program completion. They are not degrees, diplomas, medical qualifications, professional licences, statutory registrations or independent authorisation to practise.",
    certificateFine: "This is a private course-completion certificate issued by EverHealthy Nutrition Academy. It is not a degree, diploma, statutory certification, professional qualification, licence, registration or independent authorisation to practise, diagnose, prescribe or treat disease.",
    academyDisclaimer: "EverHealthy Nutrition Academy is a private continuing-education provider. Its programs and certificates do not constitute a degree, medical qualification, statutory registration, professional licence or independent authority to diagnose, prescribe or treat disease. All content is provided for educational purposes. Learners must work within their existing qualifications, competence and applicable law, and collaborate with or refer to appropriately licensed healthcare professionals whenever required.",
    testimonialNote: "Learner experiences are published only with the individual's written consent. Names and qualifications are shown once verified.",
  };

  const certsAwarded = [
    "Certificate Holder in Functional Nutrition Foundations",
    "Advanced Certificate Holder in Blood Marker Education & Nutritional Correlations, ACBENC",
    "Certificate Holder in Applied Functional & Systems Nutrition, CAFSN",
    "Advanced Certificate Holder in Systems Biology & Functional Nutrition, ACSBFN",
    "Advanced Certificate Holder in Gut Ecology & Nutrition, ACGEN",
    "Advanced Certificate Holder in Functional Obesity & Metabolic Health, ACFOMH",
  ];

  const fmtPrice = (n) => "₹" + n.toLocaleString("en-IN");

  window.EH = {
    img, progImg, condImg, certs, masteries, specs, conditions, framework,
    leaders, mentors, team, testimonials, faqs, support, copy, certsAwarded, EXAMS, fmtPrice,
    allPrograms: [].concat(certs, masteries, specs),
    program(id) { return this.allPrograms.find(p => p.id === id); },
    condition(id) { return conditions.find(c => c.id === id); },
  };
})();
