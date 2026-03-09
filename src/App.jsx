import { useState } from 'react'
import './index.css'

const C = {
  bg: "#F7F3EE",
  surface: "#FFFFFF",
  card: "#FDFAF7",
  ink: "#1A1208",
  warm: "#8B4513",
  accent: "#C4622D",
  accentSoft: "#F0E6DC",
  green: "#2D6A4F",
  greenSoft: "#D8F3DC",
  red: "#9B2335",
  redSoft: "#FDECEA",
  gold: "#B8860B",
  goldSoft: "#FFF8E1",
  blue: "#1A3A5C",
  blueSoft: "#E8F0F8",
  purple: "#4A1866",
  purpleSoft: "#F3EAF8",
  border: "#E8DDD4",
  muted: "#8A7060",
  tag: "#EDE0D4",
};

const tabs = [
  { id: "thesis", label: "Business Thesis", icon: "◈" },
  { id: "pros", label: "Why It Will Win", icon: "▲" },
  { id: "cons", label: "Hard Truths", icon: "▼" },
  { id: "models", label: "Business Models", icon: "⬡" },
  { id: "verdict", label: "Our Verdict", icon: "◉" },
  { id: "moat", label: "Building the Moat", icon: "◆" },
  { id: "risks", label: "Kill Risks", icon: "⚠" },
  { id: "playbook", label: "Go-to-Market", icon: "→" },
];

const pros = [
  {
    title: "Massive, Underserved Market",
    rating: 10,
    color: C.green,
    soft: C.greenSoft,
    icon: "📈",
    reasoning: "India has 1.4 billion people, 77M diabetics, 220M hypertensives, 25M annual births — yet healthcare is catastrophically fragmented. Less than 15% of primary care is digitized. There is no dominant integrated platform. The TAM is genuinely one of the largest in the world for any software product.",
    evidence: [
      "India's digital health market projected at $10.6B by 2025 (FICCI)",
      "Only 1 doctor per 1,457 people vs WHO norm of 1:1,000 — AI bridges this gap",
      "65% of healthcare spend is out-of-pocket — a platform can rationalize this",
      "ABDM creates a government-mandated open infrastructure MAI can build on",
    ]
  },
  {
    title: "Government Tailwind (ABDM / PMJAY)",
    rating: 9,
    color: C.blue,
    soft: C.blueSoft,
    icon: "🏛️",
    reasoning: "The Ayushman Bharat Digital Mission is India's largest ever digital public infrastructure initiative. It mandates interoperability, creates the ABHA ID framework, and establishes open APIs that give MAI a free integration layer the government has already paid to build. This is a rare policy-product alignment.",
    evidence: [
      "ABDM targets 600M ABHA IDs — every one is a potential MAI user",
      "PM-JAY covers 500M people for inpatient care — cashless claims on MAI is immediate value",
      "NHP (National Health Policy) mandates digital-first delivery — MAI is compliant by design",
      "Government cannot build the full-stack; private platforms are explicitly invited",
    ]
  },
  {
    title: "AI Creates Genuine Clinical Value — Not Just UX",
    rating: 9,
    color: C.purple,
    soft: C.purpleSoft,
    icon: "🧠",
    reasoning: "Unlike most digital health apps that are scheduling tools with a healthcare logo, MAI's AI layer (triage, CDS, risk prediction, adherence) addresses real clinical bottlenecks. When AI reduces unnecessary ER visits, catches HbA1c deterioration 3 months early, or flags a preeclampsia signal, the economic and clinical value is quantifiable and defensible.",
    evidence: [
      "AI triage can safely resolve 40-60% of primary care queries without doctor involvement",
      "Predictive HbA1c alerts can reduce diabetic hospitalizations by 25-30% (literature)",
      "Each prevented DKA hospitalization saves ₹40,000-80,000 — a hard ROI for insurers",
      "CDS reduces diagnostic errors — measurable quality metric for hospital SaaS buyers",
    ]
  },
  {
    title: "Network Effects Compound Over Time",
    rating: 9,
    color: C.gold,
    soft: C.goldSoft,
    icon: "🕸️",
    reasoning: "MAI is fundamentally a multi-sided marketplace. Every new patient makes the platform more valuable to doctors. Every doctor attracts more patients. Every lab joining reduces friction. Every pharmacy enables fulfillment. These cross-side network effects compound — and critically, the data flywheel means AI gets smarter as the network grows, creating a compounding moat that is extraordinarily hard to replicate.",
    evidence: [
      "More patients → more training data → better AI → better clinical outcomes → more patients",
      "More doctors → faster appointment availability → higher patient retention",
      "More labs → lower collection costs → higher diagnostic attach rate",
      "Cross-side liquidity makes the platform structurally defensible after scale",
    ]
  },
  {
    title: "Chronic Disease = Recurring Revenue at Scale",
    rating: 8,
    color: C.accent,
    soft: C.accentSoft,
    icon: "♻️",
    reasoning: "Diabetes, hypertension, and pregnancy are not one-time events. A diabetic patient on MAI generates monthly pharmacy refills, quarterly lab tests, and regular consultations for 10-20+ years. LTV of a chronic patient is ₹50,000-2,00,000 over their lifetime on platform. This is SaaS-like recurring revenue built on clinical necessity, not habit.",
    evidence: [
      "CAC amortized over 10+ year patient lifetime makes unit economics exceptional",
      "Medication refill subscription alone generates ₹800-4,000/patient/month",
      "HbA1c testing 4× per year = guaranteed lab revenue per patient",
      "Chronic patients are less price-sensitive; platform switching cost is clinically high",
    ]
  },
  {
    title: "Global Platform, India-First Strategy is Smart",
    rating: 8,
    color: C.green,
    soft: C.greenSoft,
    icon: "🌍",
    reasoning: "Building India-first with a global architecture is strategically intelligent. India's scale, complexity, and diversity is a stress test no other market can replicate. A platform that works for a diabetic farmer in rural Bihar and a tech executive in Bangalore can work anywhere. India success creates the credibility and the playbook for Southeast Asia, Middle East, and Africa — all markets with similar fragmentation profiles.",
    evidence: [
      "Southeast Asia: 600M people, similar healthcare fragmentation to India",
      "Middle East: high chronic disease burden, strong digital health investment appetite",
      "Africa: leapfrog opportunity — mobile-first, no legacy infrastructure to displace",
      "Indian diaspora globally creates immediate TAM extension in UK, US, Gulf",
    ]
  },
  {
    title: "Defensive Data Asset",
    rating: 8,
    color: C.purple,
    soft: C.purpleSoft,
    icon: "🔐",
    reasoning: "Every consultation, every glucose reading, every lab result, every prescription creates a longitudinal health record. Anonymized and aggregated, this becomes one of the most valuable healthcare datasets in the world — for pharma R&D, public health policy, insurance underwriting, and AI model training. This data asset is not replicable by late entrants.",
    evidence: [
      "Pharma companies pay $500M+ for real-world evidence datasets in US/Europe",
      "Indian genomic + clinical data is scientifically distinct and underrepresented globally",
      "Payer analytics on chronic disease control = ₹50-100L/year contracts",
      "Regulatory data for drug approvals in India requires Indian population data",
    ]
  },
];

const cons = [
  {
    title: "Multi-Sided Marketplace Cold Start Problem",
    severity: "Critical",
    color: C.red,
    soft: C.redSoft,
    icon: "🐔",
    reasoning: "This is the most dangerous structural challenge. Patients won't come without doctors. Doctors won't join without patients. Labs won't integrate without order volume. Pharmacies won't onboard without prescription volume. Every side of the marketplace needs every other side simultaneously. Solving this in a trust-sensitive domain like healthcare — where one bad experience ends the relationship — is brutally hard.",
    mitigation: "Anchor one side first. Start with doctors (B2B) — give them a free, genuinely useful EMR. Build supply before demand. Lock in 3-4 lab and pharmacy chains as founding partners with guaranteed minimum volumes. Only then open patient-facing acquisition.",
    severity_score: 9
  },
  {
    title: "Regulatory and Compliance Complexity is Relentless",
    severity: "Critical",
    color: C.red,
    soft: C.redSoft,
    icon: "⚖️",
    reasoning: "MAI operates under DPDP Act, ABDM guidelines, MoHFW Telemedicine Policy, Drugs & Cosmetics Act, IT Act, IRDAI (for insurance), and potentially Medical Devices Act as AI becomes more clinical. Each regulation has its own compliance regime. A single violation — a prescription issued without HPID verification, a data breach, an AI recommendation that harms a patient — can trigger regulatory action that shuts operations.",
    mitigation: "Hire a dedicated Chief Compliance Officer from Day 1, not Year 2. Embed compliance in the product architecture (ABDM-first, DPDP by design). Budget ₹1-2Cr annually for legal, audit, and regulatory affairs. Build relationships with NHA and MoHFW proactively.",
    severity_score: 9
  },
  {
    title: "Healthcare Trust Takes Years to Build, Minutes to Destroy",
    severity: "High",
    color: C.accent,
    soft: C.accentSoft,
    icon: "💔",
    reasoning: "A doctor making a wrong AI-assisted diagnosis, a pharmacy dispensing the wrong drug, a lab result lost in transmission, a patient data breach — any of these events on MAI's platform will generate news coverage that sets back adoption by years. Healthcare consumers are not forgiving. Unlike a failed food delivery, a healthcare failure is personal, physical, and permanent.",
    mitigation: "Clinical governance board from founding. Clinician-in-the-loop for all AI recommendations. Liability framework with malpractice insurance for platform-listed doctors. Zero-tolerance error response protocol. 'Slow is fast' in healthcare trust-building.",
    severity_score: 8
  },
  {
    title: "Monetization-Access Tension",
    severity: "High",
    color: C.accent,
    soft: C.accentSoft,
    icon: "⚡",
    reasoning: "India's healthcare access crisis is fundamentally an affordability crisis. The patients who most need MAI — rural, low-income, public healthcare dependent — are the least able to pay platform fees. Premium subscriptions, pharmacy margins, and consultation commissions naturally skew the business toward urban, insured, middle-class patients. This creates a mission-model conflict that will become a reputational and regulatory issue as the platform scales.",
    mitigation: "Design two-tier model from the start: a free/freemium tier for basic care access (cross-subsidized by premium tier and B2B); premium chronic care programs for paying patients. Pursue PMJAY and CSR partnerships to fund underserved access. Impact investors value this positioning.",
    severity_score: 8
  },
  {
    title: "Incumbent Resistance is Structural",
    severity: "High",
    color: C.gold,
    soft: C.goldSoft,
    icon: "🏰",
    reasoning: "Hospitals resist platforms that could disintermediate their OPDs. Diagnostic chains resist losing direct patient relationships. Pharma companies resist losing brand prescription power if MAI's AI promotes generics. Doctors resist platforms that reduce them to a commodity. Each incumbent will lobby, undercut, or build competing offerings. Apollo, Fortis, Manipal, 1mg, PharmEasy, Practo — all have distribution, capital, and regulatory relationships MAI is building from scratch.",
    mitigation: "Partner-not-compete with hospitals in Phase 1. Position as a referral feeder, not a disintermediator. Show hospitals 30% more OPD revenue from platform-referred patients before asking them to integrate. Create lock-in through data depth before attempting disintermediation.",
    severity_score: 7
  },
  {
    title: "Technology Execution is Genuinely Hard",
    severity: "High",
    color: C.blue,
    soft: C.blueSoft,
    icon: "🔧",
    reasoning: "Building a FHIR-compliant, ABDM-integrated, AI-powered, multi-sided healthcare platform with real-time monitoring, multilingual support, and clinical-grade reliability is a 3-5 year engineering problem. The ABDM APIs are still maturing. Indian LIMS systems are not standardized. Healthcare AI requires clinical validation, not just model accuracy. Most health tech startups underestimate this complexity by 3x on time and 2x on cost.",
    mitigation: "Hire a healthcare-specific CTO who has built regulated health systems. Use HAPI FHIR (battle-tested open source). Start with 2 clinical scenarios, not 10. Plan for 18 months to production-ready clinical quality, not 6.",
    severity_score: 7
  },
  {
    title: "Capital Intensity Before Revenue",
    severity: "Medium",
    color: C.purple,
    soft: C.purpleSoft,
    icon: "💸",
    reasoning: "MAI needs to build the platform, acquire all sides of the marketplace, comply with regulation, and build AI — before generating meaningful revenue. Phase 1 alone requires ₹2-3 Crore of infrastructure investment. Doctor and lab onboarding is operationally intensive. The typical digital health startup burns 18-24 months of runway before finding product-market fit. Healthcare investor patience is required — but increasingly rare.",
    mitigation: "Secure 24+ months runway before launch. Prioritize B2B SaaS revenue (hospital EMR, AI CDS) in the first 12 months to generate early cash flow that subsidizes marketplace development. Consider strategic investment from a hospital chain or diagnostic group.",
    severity_score: 6
  },
  {
    title: "AI Liability in Clinical Settings is Legally Unresolved",
    severity: "Medium",
    color: C.gold,
    soft: C.goldSoft,
    icon: "🤖",
    reasoning: "Indian law has not yet clearly defined liability when an AI system contributes to a clinical error. If MAI's triage AI misclassifies a heart attack as indigestion and the patient dies, the legal exposure is undefined. The Medical Council, courts, and DPDP regulator have not issued clear guidance. Operating in this ambiguity at scale — with millions of interactions — is a latent liability that one adverse event could make existential.",
    mitigation: "Position AI as 'decision support', never 'decision maker'. Mandatory doctor sign-off on all clinical outputs. Maintain clear audit trail of AI recommendation vs doctor action. Engage legal counsel on AI liability framework proactively. Contribute to policy development.",
    severity_score: 6
  },
];

const models = [
  {
    name: "Integrated Marketplace + SaaS Hybrid",
    tag: "RECOMMENDED",
    tagColor: C.green,
    icon: "⬡",
    description: "Combine a multi-sided marketplace (patients ↔ doctors ↔ labs ↔ pharmacies) with B2B SaaS revenue (AI CDS, EMR for hospitals, analytics for payers). The marketplace generates transaction revenue; the SaaS layer generates predictable ARR. This is the most defensible model because it generates revenue from all sides simultaneously.",
    mechanics: [
      "B2C: Patient subscription (₹499-2,999/month) for chronic care programs",
      "B2B: SaaS fee to hospitals for AI-CDS and EMR (₹2-10L/month/client)",
      "Transactional: Consultation commission 15-20%, lab booking 8-12%",
      "Pharmacy: Generic drug margin + refill subscription",
      "Insurance: PMJAY/TPA integration fees + wellness partnership revenue",
      "Data: Anonymized analytics to pharma/public health bodies",
    ],
    pros: ["Multiple revenue streams reduce single-point-of-failure risk", "B2B SaaS provides ARR from early stage", "Marketplace scale creates data moat", "Global replicable playbook"],
    cons: ["Operationally complex to manage all sides", "High CAC on both B2B and B2C", "Risk of channel conflict between hospital SaaS clients and marketplace"],
    verdict: "This is the Amazon model applied to healthcare. Start as a tool (B2B SaaS), build the marketplace on top, then monetize the data layer. It is complex but it is the only model that generates a durable moat.",
    bestFor: "MAI Health's stated ambition",
  },
  {
    name: "Pure B2B SaaS (Clinical Infrastructure)",
    tag: "SAFE",
    tagColor: C.blue,
    icon: "◻",
    description: "Sell AI-powered EMR, care management, and analytics infrastructure to hospitals, clinic chains, and health systems. No patient-facing product. Pure enterprise SaaS with predictable ARR and no marketplace cold-start problem.",
    mechanics: [
      "₹2-15L/month per hospital/clinic chain client",
      "Per-encounter AI-CDS API pricing (₹5-20/encounter)",
      "Annual analytics and population health reporting contracts",
      "Integration services and customization revenue",
    ],
    pros: ["Predictable ARR from Day 1", "No marketplace cold-start", "Faster to revenue", "Easier to staff and operate"],
    cons: ["Hospital sales cycles are 12-24 months", "Doesn't capture patient relationship", "Limited network effects", "Commoditizes over time as ABDM matures"],
    verdict: "Lower risk, lower ceiling. Good for capital efficiency in early years but doesn't build the network effect moat. Can be a Phase 1 revenue bridge.",
    bestFor: "Capital-constrained early stage or strategic anchor revenue",
  },
  {
    name: "Direct-to-Consumer Subscription",
    tag: "RISKY",
    tagColor: C.accent,
    icon: "◷",
    description: "Build a consumer health app with freemium model. Free basic features, premium chronic care subscriptions (₹499-2,999/month). Pure D2C play focused on patient acquisition and retention.",
    mechanics: [
      "Freemium: Free symptom checker, appointment booking",
      "Premium: ₹499-2,999/month chronic disease programs",
      "Family plan: ₹1,499-4,999/month for 4-6 members",
      "Upsell: Diagnostics, pharmacy via in-app marketplace",
    ],
    pros: ["Consumer data and relationship", "Viral growth potential", "VC-friendly metrics (MAU, DAU, LTV)"],
    cons: ["Extremely high CAC in Indian healthcare", "Low WTP in mass market", "Requires doctor supply without B2B incentive", "Difficult to achieve clinical quality at consumer scale"],
    verdict: "This is how most health apps fail. Consumer health WTP in India is low, CAC is high, and without supply-side infrastructure the clinical quality deteriorates. Do not lead with this model.",
    bestFor: "Urban, insured, English-speaking top 5% — too narrow for MAI's ambition",
  },
  {
    name: "Insurance / Payer Partnership Model",
    tag: "COMPLEMENTARY",
    tagColor: C.purple,
    icon: "◈",
    description: "Partner with insurance companies (PMJAY, Arogya Sanjeevani, private TPAs) as the digital care delivery arm. MAI manages the clinical pathway; insurer manages the payment. Revenue comes from per-member-per-month (PMPM) fees or outcome-based contracts.",
    mechanics: [
      "PMPM fee: ₹50-150/insured member/month for chronic disease management",
      "Outcome-based: Shared savings on hospitalizations prevented",
      "Claims data analytics: ₹25-100L/year per insurer",
      "Wellness program delivery: ₹10-25L/insurer/year",
    ],
    pros: ["Large, concentrated buyer (one TPA = millions of lives)", "Guaranteed revenue vs marketplace uncertainty", "Insurer has acquisition channel — no consumer CAC", "Outcome-based model aligns incentives correctly"],
    cons: ["TPA/insurer sales cycles are long and political", "Low per-unit fees require enormous scale", "Insurer may internalize capability after initial build", "IRDAI regulatory complexity"],
    verdict: "Strong as a revenue channel alongside the marketplace, not as a standalone model. One large PMJAY partnership can provide capital efficiency while marketplace scales.",
    bestFor: "Year 2-3 revenue scaling alongside B2B SaaS",
  },
  {
    name: "Franchise / White-Label Platform",
    tag: "GLOBAL PLAY",
    tagColor: C.gold,
    icon: "◎",
    description: "License the entire MAI Health platform stack to governments, hospital chains, and national health systems in other countries. India is the proving ground; international licensing generates high-margin, low-marginal-cost revenue.",
    mechanics: [
      "Country/state government license: ₹5-50Cr upfront + ₹1-5Cr/year maintenance",
      "Hospital chain white-label: ₹10-30L/month per chain",
      "SE Asia / Middle East / Africa expansion via local JV partners",
      "WHO / multilateral agency deployment contracts",
    ],
    pros: ["High-margin licensing revenue", "India success is globally credible", "Multiplies TAM by 5-10x", "Low marginal cost to replicate"],
    cons: ["Requires India success first", "Government contracting is slow and political", "Needs local regulatory adaptation per country", "Complex IP and data sovereignty issues"],
    verdict: "This is MAI's Year 4-5 opportunity, not Year 1. Build India first, prove outcomes, then license the playbook internationally. The global architecture should be designed for this from Day 1.",
    bestFor: "Post-Series B international expansion strategy",
  },
];

const moatElements = [
  { title: "Data Flywheel", desc: "Every patient interaction makes AI smarter. After 1M patients, the clinical AI quality becomes unreplicable without 5+ years of equivalent data. Late entrants cannot buy this — they can only wait.", strength: 10, icon: "🌀" },
  { title: "Multi-sided Network Lock-in", desc: "When a doctor has all their patients on MAI, their prescriptions routing to MAI pharmacies, their orders to MAI labs — switching to a competitor means rebuilding every relationship simultaneously. Clinical inertia is the deepest moat.", strength: 9, icon: "🕸️" },
  { title: "ABDM Infrastructure Depth", desc: "Being an early HIP+HIU on ABDM means accumulating longitudinal health records for patients over years. A new entrant in Year 3 starts with zero PHR depth. MAI's patients have 3 years of complete health history on platform.", strength: 9, icon: "🏛️" },
  { title: "Doctor Trust & Workflow Habit", desc: "Once a doctor writes 500 prescriptions on MAI's EMR and their clinical workflow is embedded in the system, the switching cost is enormous — not just technically but psychologically. Medical professionals resist workflow disruption.", strength: 8, icon: "👨‍⚕️" },
  { title: "Clinical AI Validation", desc: "MAI's AI models, once validated in peer-reviewed publications and regulatory submissions, become a formal credential. Competitors cannot claim the same validated accuracy. This creates a reputational and regulatory barrier.", strength: 8, icon: "🧬" },
  { title: "Regulatory Pre-approval", desc: "ABDM registration, CDSCO clearances, and IRDAI integrations take 18-36 months. Every day MAI operates compliantly while competitors are still applying is permanent competitive advantage.", strength: 7, icon: "✅" },
];

const goToMarket = [
  { phase: "0-6 Months", title: "Build the Supply Side", color: C.blue, steps: ["Recruit 500 HPID-verified doctors in 3 cities (Mumbai, Bengaluru, Delhi) with free, genuinely useful EMR", "Onboard SRL + Dr Lal PathLabs as founding lab partners with guaranteed volume commitments", "Sign 5 pharmacy chains (Apollo Pharmacy, MedPlus, 1mg) as founding pharmacy network", "Complete ABDM HIP/HIU registration and ABHA onboarding flow", "Launch B2B AI-CDS pilot with 2 hospital clients for early ARR"] },
  { phase: "6-12 Months", title: "Activate Marketplace", color: C.green, steps: ["Open patient-facing app to 50,000 pilot users in pilot cities (organic + doctor referral)", "Launch Diabetes and Hypertension chronic care programs at ₹999/month", "First pharmacy fulfillment loop live — prescription to doorstep delivery", "AI triage engine live for symptom assessment; CDS active for doctors in consults", "First insurance partnership with 1 TPA for chronic disease member management"] },
  { phase: "12-24 Months", title: "Scale and Prove", color: C.accent, steps: ["Expand to 10 cities; 5 lakh patients; 5,000 doctors", "Pregnancy pathway live — ANC tracking, high-risk AI, delivery coordination", "AI models published or submitted for peer review (legitimacy signal)", "Series A fundraise: target ₹50-100Cr with healthcare-specialist VC", "Enterprise SaaS contracts with 5+ hospital chains signed"] },
  { phase: "24-48 Months", title: "National Scale + Global Proof", color: C.purple, steps: ["National rollout: 50 cities, 50 lakh patients, 50,000 doctors", "PMJAY integration for 500M beneficiary population access", "First international deployment: UAE or Singapore pilot", "Data analytics revenue from 2 pharma companies live", "IPO or Series B preparation with proven unit economics"] },
];

const killRisks = [
  { risk: "ABDM API changes break core integrations", probability: "Medium", impact: "High", action: "Maintain fallback architecture; participate in ABDM developer council; version-lock APIs with escape hatches" },
  { risk: "Government builds competing NHA-owned platform", probability: "Low", impact: "Critical", action: "Position as preferred implementation partner, not competitor. NHA building the rails; MAI runs the trains." },
  { risk: "Funded competitor (Practo/1mg/Apollo 247) copies the integrated model", probability: "High", impact: "Medium", action: "Speed of execution and data depth are the only answers. They can copy features; they cannot copy 3 years of longitudinal health data." },
  { risk: "AI error causes patient harm and regulatory shutdown", probability: "Low", impact: "Critical", action: "Clinician-in-the-loop as non-negotiable architecture. AI is 'support', never 'decision'. Clinical governance board. ₹5Cr liability insurance from Day 1." },
  { risk: "Doctor supply-side fails to reach critical mass", probability: "Medium", impact: "Critical", action: "Free EMR with genuine clinical utility is the only reliable acquisition. Do not rely on financial incentives alone — they attract the wrong doctors." },
  { risk: "Funding dries up before marketplace liquidity", probability: "Medium", impact: "Critical", action: "B2B SaaS revenue from Month 6 to extend runway. Never be more than 18 months from profitability on the B2B side alone." },
];

function App() {
  const [activeTab, setActiveTab] = useState("thesis");

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Georgia', 'Times New Roman', serif", color: C.ink }}>
      {/* Header */}
      <div style={{ background: C.ink, padding: "32px 48px", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: "4px", color: C.muted, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 6 }}>Strategic Business Analysis</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: "#F7F3EE", letterSpacing: "-0.5px" }}>MAI Health</div>
            <div style={{ fontSize: 13, color: "#9A8A7A", marginTop: 2, fontFamily: "sans-serif" }}>AI-Driven Integrated Healthcare Platform · India-First Strategy</div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
            {["Pros & Cons", "Business Models", "Go-to-Market", "Moat Strategy"].map(t => (
              <span key={t} style={{ padding: "5px 12px", borderRadius: 3, fontSize: 11, fontFamily: "sans-serif", background: "#2A1E0E", color: "#C4A882", border: "1px solid #3A2E1E" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: C.surface, borderBottom: `2px solid ${C.border}`, position: "sticky", top: 84, zIndex: 99 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", overflowX: "auto" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              padding: "16px 22px", border: "none", cursor: "pointer", background: "transparent",
              fontFamily: "sans-serif", fontSize: 13, fontWeight: activeTab === t.id ? 700 : 400,
              color: activeTab === t.id ? C.accent : C.muted, whiteSpace: "nowrap",
              borderBottom: activeTab === t.id ? `3px solid ${C.accent}` : "3px solid transparent",
              transition: "all 0.15s",
            }}>
              <span style={{ marginRight: 6 }}>{t.icon}</span>{t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 48px" }}>

        {/* ── THESIS ── */}
        {activeTab === "thesis" && (
          <div>
            <div style={{ marginBottom: 48 }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: C.muted, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 12 }}>The Core Thesis</div>
              <h1 style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.25, marginBottom: 24, letterSpacing: "-1px", margin: 0 }}>India's healthcare system is broken by design.<br /><span style={{ color: C.accent }}>MAI Health is the connective tissue it's missing.</span></h1>
            </div>

            <div style={{ borderLeft: `4px solid ${C.accent}`, paddingLeft: 24, marginBottom: 48 }}>
              <p style={{ fontSize: 18, lineHeight: 1.8, color: C.ink, margin: 0 }}>
                India has 1.4 billion people, a crushing disease burden, catastrophic healthcare fragmentation, and — for the first time — a government-mandated digital health infrastructure (ABDM) that creates the interoperability layer every integrated platform needs. MAI Health's thesis is that AI can do what no human organization can: hold together the entire care journey across patients, doctors, labs, pharmacies, and hospitals into a single intelligent system.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginBottom: 48 }}>
              {[
                { label: "The Problem", icon: "⚡", color: C.red, items: ["Patient visits 4+ providers with no shared record", "Doctor writes prescription with no lab history access", "Lab results never reach the prescribing doctor", "Pharmacy dispenses with no comorbidity awareness", "AI has no data to act on because data is siloed"] },
                { label: "MAI's Solution", icon: "◈", color: C.accent, items: ["Single ABHA-linked longitudinal health record", "AI triage routes to right care before first touch", "FHIR-based data flows connect every touchpoint", "Clinical decision support at every interaction", "Chronic disease managed proactively, not reactively"] },
                { label: "Why Now", icon: "→", color: C.green, items: ["ABDM creates open health infrastructure (2021+)", "AI matured enough for clinical-grade deployment", "Post-COVID digital health acceptance is permanent", "PMJAY cashless infrastructure is live and scaling", "India's smartphone penetration hit 700M+ users"] },
              ].map(col => (
                <div key={col.label} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 4, padding: 28 }}>
                  <div style={{ fontSize: 22, marginBottom: 12 }}>{col.icon}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: col.color, letterSpacing: "2px", textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 16 }}>{col.label}</div>
                  {col.items.map(i => (
                    <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                      <span style={{ color: col.color, marginTop: 3, fontFamily: "sans-serif", fontSize: 12 }}>▸</span>
                      <span style={{ fontSize: 14, lineHeight: 1.6, color: C.ink }}>{i}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div style={{ background: C.ink, borderRadius: 4, padding: 36, color: "#F7F3EE" }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: "#9A8A7A", textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 16 }}>The Honest Assessment</div>
              <p style={{ fontSize: 16, lineHeight: 1.9, margin: 0, color: "#E8DCCF" }}>
                MAI Health is attempting one of the hardest things in technology: a multi-sided healthcare marketplace with an AI layer in a highly regulated, trust-sensitive domain in a developing market. The companies that have succeeded globally at this — Epic Systems, Athenahealth, Ping An Good Doctor — took 10-20 years and hundreds of millions of dollars. MAI is starting from scratch in India in 2024. <strong style={{ color: "#F7F3EE" }}>The opportunity is real. The difficulty is equally real. The question is not whether the market exists — it manifestly does — but whether MAI's team, capital structure, and execution strategy are designed for a marathon, not a sprint.</strong>
              </p>
            </div>
          </div>
        )}

        {/* ── PROS ── */}
        {activeTab === "pros" && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: C.muted, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 8 }}>Why MAI Health Will Win</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>7 Structural Advantages</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {pros.map((p, i) => (
                <div key={p.title} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ display: "flex", gap: 0 }}>
                    <div style={{ width: 8, background: p.color, flexShrink: 0 }} />
                    <div style={{ padding: "28px 32px", flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                          <span style={{ fontSize: 28 }}>{p.icon}</span>
                          <div>
                            <div style={{ fontSize: 11, color: p.color, letterSpacing: "2px", textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 4 }}>Advantage {i + 1}</div>
                            <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>{p.title}</h3>
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                          <div style={{ fontSize: 11, fontFamily: "sans-serif", color: C.muted }}>Strength</div>
                          <div style={{ display: "flex", gap: 3 }}>
                            {[...Array(10)].map((_, n) => (
                              <div key={n} style={{ width: 12, height: 12, borderRadius: 2, background: n < p.rating ? p.color : C.border }} />
                            ))}
                          </div>
                          <div style={{ fontSize: 16, fontWeight: 700, color: p.color, fontFamily: "sans-serif" }}>{p.rating}/10</div>
                        </div>
                      </div>
                      <p style={{ fontSize: 15, lineHeight: 1.8, color: C.ink, marginBottom: 20, margin: "0 0 20px 0" }}>{p.reasoning}</p>
                      <div style={{ background: p.soft, borderRadius: 3, padding: "16px 20px" }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: p.color, letterSpacing: "2px", fontFamily: "sans-serif", marginBottom: 10 }}>EVIDENCE</div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                          {p.evidence.map(e => (
                            <div key={e} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 13, color: C.ink }}>
                              <span style={{ color: p.color, flexShrink: 0, fontFamily: "sans-serif" }}>✓</span> {e}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── CONS ── */}
        {activeTab === "cons" && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: C.muted, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 8 }}>The Hard Truths</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>8 Challenges That Kill Companies Like This</h2>
              <p style={{ fontSize: 15, color: C.muted, marginTop: 10, fontFamily: "sans-serif" }}>Every con below comes with a mitigation. Knowing the problem is half the solution.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {cons.map((c, i) => (
                <div key={c.title} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ display: "flex" }}>
                    <div style={{ width: 8, background: c.color, flexShrink: 0 }} />
                    <div style={{ padding: "28px 32px", flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                          <span style={{ fontSize: 28 }}>{c.icon}</span>
                          <div>
                            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                              <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 2, fontFamily: "sans-serif", background: c.color, color: "#FFF" }}>{c.severity}</span>
                            </div>
                            <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>{c.title}</h3>
                          </div>
                        </div>
                        <div style={{ display: "flex", gap: 3, flexShrink: 0, marginTop: 8 }}>
                          {[...Array(10)].map((_, n) => (
                            <div key={n} style={{ width: 10, height: 10, borderRadius: 1, background: n < c.severity_score ? c.color : C.border }} />
                          ))}
                        </div>
                      </div>
                      <p style={{ fontSize: 15, lineHeight: 1.8, color: C.ink, margin: "0 0 20px 0" }}>{c.reasoning}</p>
                      <div style={{ background: C.greenSoft, borderRadius: 3, padding: "16px 20px", borderLeft: `3px solid ${C.green}` }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: C.green, letterSpacing: "2px", fontFamily: "sans-serif", marginBottom: 8 }}>MITIGATION STRATEGY</div>
                        <p style={{ fontSize: 13, lineHeight: 1.7, color: C.ink, margin: 0 }}>{c.mitigation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── MODELS ── */}
        {activeTab === "models" && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: C.muted, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 8 }}>Business Model Analysis</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>5 Models — One Clear Winner</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {models.map((m, i) => (
                <div key={m.name} style={{
                  background: C.card,
                  border: m.tag === "RECOMMENDED" ? `2px solid ${C.green}` : `1px solid ${C.border}`,
                  borderRadius: 4, overflow: "hidden",
                  boxShadow: m.tag === "RECOMMENDED" ? `0 4px 24px ${C.green}22` : "none"
                }}>
                  <div style={{ background: m.tag === "RECOMMENDED" ? C.greenSoft : C.bg, padding: "20px 32px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span style={{ fontSize: 24 }}>{m.icon}</span>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, padding: "3px 12px", borderRadius: 2, fontFamily: "sans-serif", background: m.tagColor, color: "#FFF", display: "inline-block", marginBottom: 6 }}>{m.tag}</div>
                        <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>{m.name}</h3>
                      </div>
                    </div>
                    <div style={{ fontSize: 12, fontFamily: "sans-serif", color: C.muted, textAlign: "right" }}>
                      <div style={{ fontWeight: 600, color: C.ink }}>Best for:</div>
                      <div>{m.bestFor}</div>
                    </div>
                  </div>
                  <div style={{ padding: "28px 32px" }}>
                    <p style={{ fontSize: 15, lineHeight: 1.8, margin: "0 0 24px 0" }}>{m.description}</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 24 }}>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: C.accent, letterSpacing: "2px", fontFamily: "sans-serif", marginBottom: 12 }}>REVENUE MECHANICS</div>
                        {m.mechanics.map(mech => (
                          <div key={mech} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start", fontSize: 13, color: C.ink }}>
                            <span style={{ color: C.accent, flexShrink: 0, fontFamily: "sans-serif" }}>▸</span> {mech}
                          </div>
                        ))}
                      </div>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: C.green, letterSpacing: "2px", fontFamily: "sans-serif", marginBottom: 12 }}>ADVANTAGES</div>
                        {m.pros.map(p => (
                          <div key={p} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start", fontSize: 13, color: C.ink }}>
                            <span style={{ color: C.green, flexShrink: 0, fontFamily: "sans-serif" }}>✓</span> {p}
                          </div>
                        ))}
                      </div>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: C.red, letterSpacing: "2px", fontFamily: "sans-serif", marginBottom: 12 }}>RISKS</div>
                        {m.cons.map(c => (
                          <div key={c} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "flex-start", fontSize: 13, color: C.ink }}>
                            <span style={{ color: C.red, flexShrink: 0, fontFamily: "sans-serif" }}>✗</span> {c}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ background: C.ink, borderRadius: 3, padding: "16px 24px", color: "#F7F3EE" }}>
                      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "2px", fontFamily: "sans-serif", color: "#C4A882" }}>VERDICT  </span>
                      <span style={{ fontSize: 14, lineHeight: 1.7 }}>{m.verdict}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── VERDICT ── */}
        {activeTab === "verdict" && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: C.muted, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 8 }}>Final Recommendation</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>What Model Should MAI Health Use?</h2>
            </div>

            <div style={{ background: C.ink, borderRadius: 4, padding: "40px 48px", marginBottom: 40, color: "#F7F3EE" }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: "#9A8A7A", textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 16 }}>The Recommended Model</div>
              <div style={{ fontSize: 30, fontWeight: 700, marginBottom: 20, letterSpacing: "-0.5px", color: "#F7F3EE" }}>
                Integrated Marketplace + SaaS Hybrid,<br />
                <span style={{ color: "#C4622D" }}>executed in 3 deliberately sequenced phases.</span>
              </div>
              <p style={{ fontSize: 16, lineHeight: 1.9, color: "#E8DCCF", maxWidth: 760, margin: 0 }}>
                The fatal mistake most healthcare platforms make is trying to be everything to everyone from Day 1. MAI should resist this. The model is right. The sequencing — B2B SaaS first, marketplace second, data monetization third — is what determines survival.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginBottom: 40 }}>
              {[
                { phase: "Phase 1: Tool", period: "Year 1-2", color: C.blue, soft: C.blueSoft, title: "Be Indispensable to Doctors First", logic: "Give doctors the best free clinical tool they have ever used. Not a sales tool. Not a marketing platform. A genuinely useful EMR + AI-CDS + e-prescription workflow. When doctors cannot imagine practicing without MAI, you own the supply side. Revenue: B2B SaaS to 5 hospital clients to fund operations.", revenue: "₹0.5-2Cr ARR (B2B SaaS)" },
                { phase: "Phase 2: Marketplace", period: "Year 2-3", color: C.accent, soft: C.accentSoft, title: "Activate Patients Through Doctor Network", logic: "With 3,000+ doctors live, open the patient-facing app. Let doctors invite their patients. This is not a consumer acquisition play — it is an enterprise-led B2C growth motion. Each doctor is a distribution channel with 200-500 patients. Revenue: Chronic care programs, lab booking, pharmacy fulfillment.", revenue: "₹5-20Cr ARR" },
                { phase: "Phase 3: Intelligence Layer", period: "Year 3-5", color: C.green, soft: C.greenSoft, title: "Monetize the Data and Network Depth", logic: "With 5 lakh patients and 3 years of longitudinal health records, MAI has an asset no competitor can replicate. Insurer PMPM contracts, pharma analytics, white-label licensing to other health systems. This is when MAI transitions from a platform to an intelligence infrastructure. Revenue: SaaS + Data + Insurance partnerships.", revenue: "₹50-200Cr ARR" },
              ].map(p => (
                <div key={p.phase} style={{ background: p.soft, borderRadius: 4, padding: 28, border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: p.color, letterSpacing: "2px", fontFamily: "sans-serif", marginBottom: 4 }}>{p.phase}</div>
                  <div style={{ fontSize: 12, color: C.muted, fontFamily: "sans-serif", marginBottom: 12 }}>{p.period}</div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, lineHeight: 1.4 }}>{p.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: C.ink, marginBottom: 16 }}>{p.logic}</p>
                  <div style={{ background: C.surface, borderRadius: 3, padding: "10px 14px", fontFamily: "sans-serif", fontSize: 12, fontWeight: 700, color: p.color }}>Target: {p.revenue}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 4, padding: 28 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>The 5 Non-Negotiables for MAI to Succeed</div>
                {[
                  ["Clinical quality before growth", "One serious AI-related clinical error before you have trust capital is fatal."],
                  ["Doctor-first supply-side strategy", "Patient growth without doctor network is a dead end. Build supply first."],
                  ["ABDM compliance as competitive advantage", "Not just a checkbox — being the most ABDM-integrated platform is a moat."],
                  ["B2B SaaS revenue from Month 6", "Never be dependent on marketplace GMV for survival. Early ARR buys time."],
                  ["Hire a CMO and CCO before scaling", "A Chief Medical Officer and Chief Compliance Officer are not Year 3 hires."],
                ].map(([title, desc]) => (
                  <div key={title} style={{ display: "flex", gap: 12, marginBottom: 14, alignItems: "flex-start" }}>
                    <span style={{ color: C.accent, fontFamily: "sans-serif", marginTop: 2, flexShrink: 0 }}>◆</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 3 }}>{title}</div>
                      <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.6, fontFamily: "sans-serif" }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 4, padding: 28 }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Comparable Global Playbooks</div>
                {[
                  { co: "Ping An Good Doctor (China)", lesson: "AI-first integrated marketplace. Reached 400M registered users. Proof that this model works at national scale in a large, underserved Asian market." },
                  { co: "Practo (India) — What to Avoid", lesson: "Started as doctor discovery, couldn't achieve full integration. Revenue plateaued. Never built the data moat. MAI must go further, faster on integration depth." },
                  { co: "Epic Systems (USA)", lesson: "Started as a pure EMR tool for hospitals. Became irreplaceable workflow infrastructure. Then built the data network. 30-year journey — but the sequencing is instructive." },
                  { co: "M-Pesa (Kenya)", lesson: "Built on government infrastructure (mobile network), created a marketplace, then monetized the data layer. The 'infrastructure on infrastructure' model is MAI's closest analogue." },
                ].map(({ co, lesson }) => (
                  <div key={co} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: `1px solid ${C.border}` }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: C.accent, marginBottom: 4 }}>{co}</div>
                    <div style={{ fontSize: 12, color: C.ink, lineHeight: 1.6, fontFamily: "sans-serif" }}>{lesson}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── MOAT ── */}
        {activeTab === "moat" && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: C.muted, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 8 }}>Competitive Defensibility</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>Building the Moat: 6 Layers of Defensibility</h2>
              <p style={{ fontSize: 15, color: C.muted, marginTop: 10, fontFamily: "sans-serif" }}>Features can be copied. These cannot.</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {moatElements.map(m => (
                <div key={m.title} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 4, padding: 28 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                    <div style={{ fontSize: 30 }}>{m.icon}</div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 11, fontFamily: "sans-serif", color: C.muted, marginBottom: 4 }}>Moat Depth</div>
                      <div style={{ display: "flex", gap: 3 }}>
                        {[...Array(10)].map((_, n) => (
                          <div key={n} style={{ width: 10, height: 10, borderRadius: 1, background: n < m.strength ? C.accent : C.border }} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 12 }}>{m.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: C.ink, margin: 0, fontFamily: "sans-serif" }}>{m.desc}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 32, background: C.accentSoft, borderRadius: 4, padding: 32, border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>The Compounding Moat Diagram</div>
              <div style={{ fontFamily: "monospace", fontSize: 13, color: C.ink, lineHeight: 2.2 }}>
                <div>More Patients → More Data → Better AI → Better Clinical Outcomes</div>
                <div style={{ paddingLeft: 40, color: C.accent }}>↓                                                    ↓</div>
                <div>More Doctors attracted → Faster appointments → Higher retention</div>
                <div style={{ paddingLeft: 40, color: C.accent }}>↓                                                    ↓</div>
                <div>More Labs + Pharmacies → Lower friction → Higher attach rate</div>
                <div style={{ paddingLeft: 40, color: C.accent }}>↓                                                    ↓</div>
                <div>Richer PHR per patient → Higher switching cost → Deeper lock-in</div>
                <div style={{ paddingLeft: 40, color: C.accent }}>↓                                                    ↓</div>
                <div style={{ color: C.green, fontWeight: 700 }}>Defensible data asset → Insurance + Pharma revenue → Self-funding flywheel</div>
              </div>
            </div>
          </div>
        )}

        {/* ── KILL RISKS ── */}
        {activeTab === "risks" && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: C.muted, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 8 }}>Existential Risk Register</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>The 6 Things That Kill Companies Like MAI</h2>
              <p style={{ fontSize: 15, color: C.muted, marginTop: 10, fontFamily: "sans-serif" }}>Know these by name. Assign an owner to each. Review quarterly.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {killRisks.map((r, i) => (
                <div key={r.risk} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 4, padding: "24px 32px", display: "grid", gridTemplateColumns: "2.5fr 1fr 1fr 2.5fr", gap: 24, alignItems: "start" }}>
                  <div>
                    <div style={{ fontSize: 11, color: C.muted, fontFamily: "sans-serif", marginBottom: 6 }}>RISK {i + 1}</div>
                    <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.4 }}>{r.risk}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: C.muted, fontFamily: "sans-serif", letterSpacing: "1px", marginBottom: 6 }}>PROBABILITY</div>
                    <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 2, fontFamily: "sans-serif", background: r.probability === "High" ? C.redSoft : r.probability === "Medium" ? C.goldSoft : C.greenSoft, color: r.probability === "High" ? C.red : r.probability === "Medium" ? C.gold : C.green }}>{r.probability}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: C.muted, fontFamily: "sans-serif", letterSpacing: "1px", marginBottom: 6 }}>IMPACT</div>
                    <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 2, fontFamily: "sans-serif", background: r.impact === "Critical" ? C.redSoft : r.impact === "High" ? C.accentSoft : C.goldSoft, color: r.impact === "Critical" ? C.red : r.impact === "High" ? C.accent : C.gold }}>{r.impact}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: C.muted, fontFamily: "sans-serif", letterSpacing: "1px", marginBottom: 6 }}>MITIGATION</div>
                    <div style={{ fontSize: 13, color: C.ink, lineHeight: 1.6, fontFamily: "sans-serif" }}>{r.action}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── GO TO MARKET ── */}
        {activeTab === "playbook" && (
          <div>
            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: C.muted, textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 8 }}>Execution Playbook</div>
              <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>Go-to-Market: 48-Month Roadmap</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {goToMarket.map((g, i) => (
                <div key={g.phase} style={{ display: "flex", gap: 0 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginRight: 24, flexShrink: 0 }}>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", background: g.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: "#FFF", fontWeight: 700, fontFamily: "sans-serif" }}>{i + 1}</div>
                    {i < goToMarket.length - 1 && <div style={{ width: 2, flex: 1, background: C.border, marginTop: 8 }} />}
                  </div>
                  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 4, padding: "28px 32px", flex: 1, marginBottom: i < goToMarket.length - 1 ? 0 : 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: g.color, letterSpacing: "2px", fontFamily: "sans-serif", marginBottom: 4 }}>{g.phase}</div>
                        <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>{g.title}</h3>
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      {g.steps.map((s, si) => (
                        <div key={s} style={{ display: "flex", gap: 10, alignItems: "flex-start", background: `${g.color}08`, borderRadius: 3, padding: "12px 14px", border: `1px solid ${g.color}22` }}>
                          <span style={{ color: g.color, fontFamily: "sans-serif", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{si + 1}.</span>
                          <span style={{ fontSize: 13, color: C.ink, lineHeight: 1.6, fontFamily: "sans-serif" }}>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 40, background: C.ink, borderRadius: 4, padding: "32px 40px", color: "#F7F3EE" }}>
              <div style={{ fontSize: 11, letterSpacing: "3px", color: "#9A8A7A", textTransform: "uppercase", fontFamily: "sans-serif", marginBottom: 12 }}>The Single Most Important Insight</div>
              <p style={{ fontSize: 18, lineHeight: 1.8, margin: 0, color: "#E8DCCF" }}>
                MAI Health is not a healthcare startup. <strong style={{ color: "#F7F3EE" }}>It is a data infrastructure company that generates revenue by delivering better healthcare.</strong> The clinical pathways are the product. The FHIR records are the asset. The AI is the differentiator. The marketplace is the distribution. Every strategic decision should be evaluated against one question: <em style={{ color: "#C4A882" }}>"Does this make our longitudinal health data deeper, richer, and more defensible?"</em> If yes, do it. If not, reconsider.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App
