import { gsap } from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import {
  Upload,
  Search,
  ShieldCheck,
} from "lucide-react"

gsap.registerPlugin(ScrollToPlugin)

export const navigation = [
  { id: "features", label: "Why Verity" },
  { id: "how-it-works", label: "Method" },
  { id: "philosophy", label: "Principles" },
  { id: "faq", label: "FAQ" },
]

export const features = [
  {
    title: "Answers with a paper trail.",
    label: "Verified provenance & proofs",
    text: "Every answer shows exactly where the information was picked from—citing peer-reviewed journals, PubMed, Stack Exchange, encyclopedic references, or the exact page of your uploaded textbook.",
  },
  {
    title: "For every field of study.",
    label: "All academic streams",
    text: "Whether you study Medicine, Economics, Law, History, Literature, Physics, Chemistry, Mathematics, or Engineering—Verity routes your question to authoritative sources for your discipline.",
  },
  {
    title: "Grounded. Verified. Trustworthy.",
    label: "Zero guesswork",
    text: "If verified sources or your uploaded material don't support an answer, Verity says so openly. No hallucinations. No fabricated references.",
  },
  {
    title: "Keep the inquiry going.",
    label: "Conversational follow-ups",
    text: "Ask follow-up doubts naturally. Verity retains context across turns while keeping every new claim anchored to verifiable evidence.",
  },
  {
    title: "Your syllabus, turned into study cards.",
    label: "Token-optimized .md indexing",
    text: "Upload PDFs, PowerPoint slides, or Word notes from any course. Verity converts them to clean page-anchored Markdown, maps topics, and builds plain-language Q&A cards.",
  },
  {
    title: "Built to grow with your curiosity.",
    label: "Modular RAG architecture",
    text: "Switch seamlessly between Reliable Academic Web proofs, Hybrid study mode, and strict Syllabus-Only mode inside one calm study desk.",
  },
]

export const steps = [
  {
    title: "Ask or bring your notes.",
    text: "Start immediately in Academic Chat across any subject, or upload your own textbooks, slides, and handouts.",
    icon: Upload,
  },
  {
    title: "Search trusted scholarship.",
    text: "Verity retrieves passages from peer-reviewed journals, PubMed, Stack Exchange communities, Wikipedia, and your uploaded pages.",
    icon: Search,
  },
  {
    title: "Verify every proof.",
    text: "Read a clear, plain-language explanation paired with the exact quote, reliability badge, and source link it was picked from.",
    icon: ShieldCheck,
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

export const sampleAnswer = disciplineSamples[0].answer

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
      duration: 1.3,
      scrollTo: { y: `#${id}`, offsetY: id === "home" ? 0 : 68, autoKill: true },
      ease: "power3.inOut",
    })
  }
}
