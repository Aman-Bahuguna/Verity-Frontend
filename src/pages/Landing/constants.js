import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"

gsap.registerPlugin(ScrollToPlugin)

export const navigation = [
  { id: "pipeline", label: "Pipeline" },
  { id: "capabilities", label: "Observatory" },
  { id: "manifesto", label: "Principles" },
  { id: "faq", label: "FAQ" },
]

export const studyModes = [
  {
    id: "hybrid",
    label: "Hybrid Study",
    badge: "Course Notes + Literature",
    question: "How does the Frank-Starling law regulate cardiac output?",
    answerSegments: [
      {
        text: "Stroke volume rises proportionally with venous return (preload). Stretching ventricular fibres toward their optimal sarcomere length increases troponin C calcium sensitivity",
        cite: 1,
      },
      {
        text: ", creating an intrinsic beat-to-beat mechanism that matches right and left ventricular output",
        cite: 2,
      },
    ],
    refs: [
      {
        n: 1,
        source: "Human Physiology.pdf · Ch. 9, p. 114",
        kind: "Your upload",
        reliability: "Exact page match",
        excerpt:
          "Within physiological limits, the heart pumps all the blood returned to it by the veins: increased end-diastolic volume stretches ventricular myofibrils, increasing troponin C calcium sensitivity and stroke volume.",
      },
      {
        n: 2,
        source: "PubMed / NIH · PMID 29410283",
        kind: "Peer-reviewed",
        reliability: "Primary journal",
        excerpt:
          "Length-dependent activation of cardiac myofilaments provides an intrinsic beat-to-beat mechanism matching right and left ventricular output to venous return.",
      },
    ],
  },
  {
    id: "uploaded",
    label: "Syllabus Only",
    badge: "Strict File Grounding",
    question: "What does Chapter 4 say about Boltzmann entropy in isolated systems?",
    answerSegments: [
      {
        text: "An isolated system evolves toward macrostates with the highest multiplicity W (S = k_B ln W), ensuring dS >= 0 across spontaneous processes",
        cite: 1,
      },
      {
        text: ". Questions outside your uploaded syllabus trigger an explicit abstention rather than a guess",
        cite: 2,
      },
    ],
    refs: [
      {
        n: 1,
        source: "Thermal Physics.pptx · Slide 62",
        kind: "Your upload",
        reliability: "Page-anchored .md",
        excerpt:
          "By Boltzmann's relation S = k_B ln W, spontaneous processes transition toward macrostates of higher multiplicity W, ensuring dS >= 0 for any isolated system.",
      },
      {
        n: 2,
        source: "Verity Abstention Guard",
        kind: "Verification rule",
        reliability: "Zero hallucination",
        excerpt:
          "Strict Syllabus Only mode halts generation if vector retrieval from your uploaded documents returns no supporting passage above the confidence threshold.",
      },
    ],
  },
  {
    id: "web",
    label: "Academic Web",
    badge: "250M+ Scholarly Indexes",
    question: "How do central bank interest rates reduce demand-pull inflation?",
    answerSegments: [
      {
        text: "Raising policy interest rates increases the real cost of capital for households and firms, shifting aggregate demand leftward",
        cite: 1,
      },
      {
        text: " and reducing interest-sensitive investment within two to four quarters",
        cite: 2,
      },
    ],
    refs: [
      {
        n: 1,
        source: "OpenAlex · Monetary Policy Review",
        kind: "Peer-reviewed",
        reliability: "DOI verified",
        excerpt:
          "Contractionary monetary policy shifts aggregate demand leftward by raising the real cost of capital, cooling overheated spending and anchoring inflation expectations.",
      },
      {
        n: 2,
        source: "Economics Stack Exchange · Curated",
        kind: "Academic Q&A",
        reliability: "Consensus proof",
        excerpt:
          "Empirical transmission studies confirm that a 100 bps policy rate increase reduces interest-sensitive investment and durable consumption within two to four quarters.",
      },
    ],
  },
]

export const pipelineActs = [
  {
    num: "01",
    tag: "Ingest & Anchor",
    title: "Binary-verified upload to page-anchored Markdown.",
    summary:
      "Drop PDFs, PowerPoint decks, Word docs, or TXT notes up to 20 MB. Verity verifies file signatures, strips noise, converts every slide and page into clean .md chunks, and caches study cards in MongoDB.",
    artifactTitle: "Thermal_Physics_Ch4.pdf -> .md",
    artifactLines: [
      "<!-- page: 62 | sha256: verified -->",
      "## 4.2 Statistical Multiplicity & Entropy",
      "By Boltzmann's relation S = k_B ln W, spontaneous",
      "processes transition toward macrostates of higher W.",
    ],
    metricLabel: "Cache revisit cost",
    metricValue: "0 daily AI queries",
  },
  {
    num: "02",
    tag: "Retrieve & Cross-Check",
    title: "Parallel retrieval across your vault and 250M+ papers.",
    summary:
      "Your question is routed simultaneously to your private vector embeddings and authoritative scholarly indexes—OpenAlex, PubMed/NIH, arXiv, Stack Exchange, and Wikipedia—scored by provenance.",
    artifactTitle: "Retrieval Fan-Out · 42ms",
    artifactLines: [
      "[VAULT]  Human_Physiology.md :: Ch.9 p.114 (0.94)",
      "[PUBMED] NIH Length-Dependent Activation  (0.91)",
      "[OPENALEX] Cardiovascular Mechanics DOI   (0.88)",
      "[FILTER] Unverified web blogs: discarded",
    ],
    metricLabel: "Indexed scholarship",
    metricValue: "250M+ peer-reviewed works",
  },
  {
    num: "03",
    tag: "Synthesize or Abstain",
    title: "Every claim bound to a proof—or an honest refusal.",
    summary:
      "Claims are only emitted with inline [1] source anchors pointing to the exact quote. If neither your notes nor verified literature support an answer, Verity refuses to fabricate.",
    artifactTitle: "Proof Verification Gate",
    artifactLines: [
      "Claim #1 -> Verified [Human Physiology, p. 114]",
      "Claim #2 -> Verified [PubMed PMID 29410283]",
      "Unsupported speculation -> Blocked (Abstain)",
      "Status: Ready for student review",
    ],
    metricLabel: "Fabricated citations",
    metricValue: "0 tolerated",
  },
]

export const disciplines = [
  {
    name: "Medicine",
    course: "Human Physiology · Ch. 9",
    query: "How does preload affect sarcomere tension?",
    source: "PubMed / NIH + Textbook p. 114",
  },
  {
    name: "Economics",
    course: "Macroeconomics · Ch. 6",
    query: "How do policy rates cool demand-pull inflation?",
    source: "OpenAlex Economics + Ch. 6, p. 88",
  },
  {
    name: "Law",
    course: "Constitutional Law · Unit 2",
    query: "When does vertical stare decisis bind lower courts?",
    source: "Law Stack Exchange + Unit 2, p. 31",
  },
  {
    name: "Physics",
    course: "Thermal Physics · Ch. 4",
    query: "Why is dS >= 0 in isolated thermodynamic systems?",
    source: "Physics SE + Slide 62",
  },
  {
    name: "Chemistry",
    course: "Organic Kinetics · Ch. 7",
    query: "Why do SN2 reactions invert stereocenters?",
    source: "OpenAlex Chem + Lecture Notes p. 41",
  },
  {
    name: "Mathematics",
    course: "Real Analysis · Ch. 3",
    query: "When does uniform convergence preserve continuity?",
    source: "arXiv / Math SE + Ch. 3, p. 54",
  },
  {
    name: "Engineering",
    course: "Control Systems · Ch. 5",
    query: "How does phase margin predict closed-loop stability?",
    source: "IEEE / OpenAlex + Lab Manual p. 19",
  },
  {
    name: "History",
    course: "Modern Europe · Unit 4",
    query: "What triggered the 1848 continental revolutions?",
    source: "Peer-reviewed Archive + Seminar p. 77",
  },
  {
    name: "Literature",
    course: "Comparative Poetics · Unit 1",
    query: "How does free indirect discourse shift narrative authority?",
    source: "JSTOR / OpenAlex + Reader p. 12",
  },
]

export const manifestoPrinciples = [
  {
    num: "01",
    title: "Cite, or abstain.",
    text: "Every claim links to a page, slide, or published passage. When the evidence is not there, Verity says so instead of guessing.",
  },
  {
    num: "02",
    title: "Your material stays yours.",
    text: "Uploaded files, study cards, and vector embeddings live behind HttpOnly encrypted sessions and compound ownership checks.",
  },
  {
    num: "03",
    title: "Plain language, rigorous sources.",
    text: "Explanations are written to be understood immediately; the sources behind them are held to scholarly standards.",
  },
  {
    num: "04",
    title: "The thinking stays with you.",
    text: "Verity points you to the evidence. Reading it, weighing it, and forming an argument remain your craft.",
  },
]

export const disciplineSamples = [
  {
    id: "medicine",
    stream: "Medicine & Biology",
    course: "Human Physiology · Chapter 9 · Page 114",
    question: "How does the Frank-Starling law regulate cardiac output?",
    keywords: /frank|starling|heart|cardiac|stroke|preload|ventric/i,
    answer:
      "The Frank-Starling law states that stroke volume increases in response to an increase in venous return (preload). Stretching cardiac muscle fibers toward their optimal sarcomere length increases contractile force, matching output to inflow.",
    citationLabel: "Human Physiology · Ch. 9, p. 114 & PubMed NIH",
    excerpt:
      "Within physiological limits, the heart pumps all the blood returned to it by the veins: increased end-diastolic volume stretches ventricular myofibrils, increasing troponin C calcium sensitivity and stroke volume.",
  },
  {
    id: "economics",
    stream: "Economics & Commerce",
    course: "Macroeconomics · Chapter 6 · Page 88",
    question: "How do central bank interest rates reduce demand-pull inflation?",
    keywords: /inflation|interest|central bank|monetary|demand|rate/i,
    answer:
      "Raising policy interest rates increases borrowing costs for households and firms, moderating consumption and investment. Lower aggregate demand eases upward pressure on prices across the economy.",
    citationLabel: "Macroeconomics · Ch. 6, p. 88 & OpenAlex Economics",
    excerpt:
      "Contractionary monetary policy shifts aggregate demand leftward by raising the real cost of capital, cooling overheated spending and anchoring inflation expectations.",
  },
  {
    id: "humanities",
    stream: "History, Law & Humanities",
    course: "Constitutional & Common Law · Unit 2 · Page 31",
    question: "What is the role of Stare Decisis in legal systems?",
    keywords: /stare|decisis|precedent|law|court|common/i,
    answer:
      "Stare decisis ('to stand by things decided') obligates courts to follow legal precedents established by higher courts in similar prior cases, ensuring predictability, fairness, and stability in the law.",
    citationLabel: "Comparative Law · Unit 2, p. 31 & Law SE",
    excerpt:
      "Vertical stare decisis binds lower courts to the ratio decidendi of appellate courts within the same jurisdiction, promoting consistency across judicial decisions.",
  },
  {
    id: "science",
    stream: "Physics, Chem & Engineering",
    course: "Chemical & Thermal Physics · Chapter 4 · Page 62",
    question: "Why does entropy never decrease in an isolated system?",
    keywords: /entropy|thermodynamic|isolated|second law|heat/i,
    answer:
      "Because macroscopic states with disordered energy distribution correspond to vastly more microscopic arrangements (microstates), an isolated system naturally evolves toward thermal equilibrium—maximum entropy.",
    citationLabel: "Thermal Physics · Ch. 4, p. 62 & Physics SE",
    excerpt:
      "By Boltzmann's relation S = k_B ln W, spontaneous processes transition toward macrostates of higher multiplicity W, ensuring dS >= 0 for any isolated system.",
  },
]

export const faqs = [
  {
    question: "Where does Verity source its academic answers?",
    answer:
      "Every response is anchored either to your own uploaded course files—citing exact page or slide numbers—or to trusted scholarly indexes including OpenAlex peer-reviewed journals, PubMed/NIH, arXiv preprints, university Stack Exchange networks, and Wikipedia references.",
  },
  {
    question: "Which file formats and fields of study are supported?",
    answer:
      "You can upload PDF, DOCX, PPTX, and TXT documents up to 20 MB each. Verity supports every major stream: Medicine & Biology, Economics & Commerce, Law, Humanities, Physics, Chemistry, Mathematics, and Engineering.",
  },
  {
    question: "What happens if an answer is not in my uploaded notes?",
    answer:
      "In strict Uploaded File Only mode, Verity refuses to guess—flagging an unverified claim instead of hallucinating. You can switch to Hybrid or Reliable Academic Web mode anytime to supplement your notes with cited literature.",
  },
  {
    question: "Are my uploaded textbooks and lecture notes private?",
    answer:
      "Yes. Uploaded files, generated study cards, and vector embeddings are strictly isolated to your account behind HttpOnly encrypted sessions and compound ownership checks. Other users can never query or view your material.",
  },
  {
    question: "How does Markdown indexing save study time and daily quota?",
    answer:
      "On upload, Verity verifies binary file signatures and converts slides or PDFs into clean, page-anchored Markdown (.md). Topics and study cards are cached in MongoDB so revisiting any chapter is instant and uses zero daily AI queries.",
  },
]

export function goTo(id) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.getElementById(id)?.scrollIntoView()
  } else {
    gsap.to(window, {
      duration: 1.15,
      scrollTo: { y: `#${id}`, offsetY: id === "home" ? 0 : 88, autoKill: true },
      ease: "power3.inOut",
    })
  }
}
