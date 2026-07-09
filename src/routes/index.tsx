import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Linkedin,
  FileText,
  Copy,
  Check,
  Plus,
  Minus,
} from "lucide-react";

import onetapCover from "@/assets/onetap-cover.png.asset.json";
import skillnestCover from "@/assets/skillnest-cover.png.asset.json";
import lucaCover from "@/assets/luca-cover-v2.png.asset.json";
import propflopCover from "@/assets/propflop-cover-v2.png.asset.json";
import bhupendraPortrait from "@/assets/bhupendra-portrait.png.asset.json";
import cvAsset from "@/assets/Bhupendra_Rajput_CV.pdf.asset.json";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    links: [
      { rel: "canonical", href: "https://bhupendra-rajput-portfolio.lovable.app/" },
      { rel: "preload", as: "image", href: bhupendraPortrait.url, fetchpriority: "high" },
    ],
    meta: [{ property: "og:url", content: "https://bhupendra-rajput-portfolio.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Bhupendra Rajput",
          jobTitle: "Product Designer",
          description:
            "Product designer focused on fintech, AI, SaaS, and marketplace products.",
          url: "https://bhupendra-rajput-portfolio.lovable.app/",
          sameAs: [
            "https://www.linkedin.com/in/bhupendra-rajput-4872902b3/",
            "https://www.behance.net/bhupendrarajput03",
          ],
        }),
      },
    ],
  }),
});

const EMAIL = "bhupendrar255@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/bhupendra-rajput-4872902b3/";
const BEHANCE = "https://www.behance.net/bhupendrarajput03";
const MAILTO = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

type Project = {
  id: string;
  title: string;
  tag: string;
  kind: "Live" | "Concept";
  year: string;
  location: string;
  headline: string;
  outcome: string;
  cover: string;
  href: string;
  hrefLabel: string;
};

const LUCA: Project = {
  id: "luca", title: "LUCA Plus", tag: "Fintech · B2B Payments", kind: "Live",
  year: "2025", location: "Melbourne, AU",
  headline:
    "Rebuilt the homepage of an e-invoicing platform around one buyer question: will this survive my finance team's audit?",
  outcome: "Clearer funnel, stronger demo intent",
  cover: lucaCover.url,
  href: "https://www.lucaplus.com/", hrefLabel: "Visit live site",
};
const PROPFLO: Project = {
  id: "propflo", title: "PropFlo AI", tag: "AI · Real-estate CRM", kind: "Live",
  year: "2025", location: "India",
  headline:
    "Turned a dense enterprise story into a benefit-led narrative a founder can pitch in 30 seconds.",
  outcome: "Simpler story, qualified demos",
  cover: propflopCover.url,
  href: "https://www.propflo.ai/", hrefLabel: "Visit live site",
};
const ONETAP: Project = {
  id: "onetap", title: "OneTap", tag: "Fintech · UPI · Concept", kind: "Concept",
  year: "2025", location: "Concept",
  headline:
    "A payment-first UPI experience that treats trust and confirmation as the interface — not the after-thought.",
  outcome: "Concept explored on Behance",
  cover: onetapCover.url,
  href: "https://www.behance.net/gallery/243931823/One-Tap-Payment-First-UPI-Experience",
  hrefLabel: "Read case study",
};
const SKILLNEST: Project = {
  id: "skillnest", title: "SkillNest", tag: "Marketplace · Booking · Concept", kind: "Concept",
  year: "2025", location: "Concept",
  headline:
    "A workshop-booking marketplace remake — filters as a narrative that narrows, not a wall that overwhelms.",
  outcome: "Concept explored on Behance",
  cover: skillnestCover.url,
  href: "https://www.behance.net/gallery/249173749/SkillNest-Workshop-Booking-App-Remake",
  hrefLabel: "Read case study",
};

/* ==================== ROOT ==================== */
function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground grain-overlay">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <FeaturedWork />
        <DesignThinking />
        <Lessons />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------- Scroll progress ---------------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX: width }}
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-foreground"
      aria-hidden
    />
  );
}

/* ---------------- Nav ---------------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inset-0 animate-pulse-glow rounded-full bg-emerald-500/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-display tracking-tight">Bhupendra Rajput</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 sm:flex">
          <a href="#work" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Work</a>
          <a href="#thinking" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Thinking</a>
          <a href="#contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Contact</a>
          <a
            href={cvAsset.url}
            download="Bhupendra_Rajput_Product_Designer.pdf"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Resume
          </a>
        </nav>
        <a
          href={MAILTO}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
        >
          Email <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}

/* ==================== 01 · HERO (unified editorial composition) ==================== */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Byline strip */}
        <div className="flex items-center justify-between border-b border-border/60 pb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">
          <span>Bhupendra Rajput</span>
          <span className="hidden sm:inline">Product Designer · Fintech · AI · SaaS</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Open to roles
          </span>
        </div>

        {/* Main composition — portrait + headline together */}
        <div className="grid gap-8 pt-8 sm:pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-14">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-muted">
              <img
                src={bhupendraPortrait.url}
                alt="Portrait of Bhupendra Rajput"
                width={800}
                height={1000}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <div className="absolute left-3 top-3 rounded-full bg-background/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur">
                Bhupendra · IN
              </div>
            </div>
          </motion.div>

          {/* Headline + credibility */}
          <div className="lg:col-span-8 lg:pt-2">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-display font-semibold tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)", lineHeight: 0.92 }}
            >
              Designing{" "}
              <em
                className="not-italic"
                style={{ fontStyle: "italic", fontFamily: "'Instrument Serif', serif" }}
              >
                quiet
              </em>{" "}
              products for loud problems.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I turn dense product problems into interfaces you don't have to think about —
              homepages that convert, dashboards that don't lie, and flows that respect the user's time.
            </motion.p>

            {/* Credibility strip — replaces isolated numbers */}
            <div className="mt-8 grid gap-4 border-t border-border/60 pt-6 sm:grid-cols-2">
              <div className="space-y-1.5 text-sm">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Background</p>
                <p className="text-foreground">
                  Previously <span className="font-medium">UI/UX Designer at Averybit Solutions</span>. Currently exploring Product Design opportunities.
                </p>
              </div>
              <div className="space-y-1.5 text-sm">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">What I've shipped</p>
                <p className="text-foreground">
                  Live fintech and AI platforms — plus two concept explorations across UPI and marketplace design.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                See the work <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={cvAsset.url}
                download="Bhupendra_Rajput_Product_Designer.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Resume <FileText className="h-4 w-4" />
              </a>
              <span className="font-mono text-xs text-muted-foreground">
                1+ yr · Fintech · AI · SaaS · Marketplace · Enterprise
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================== 02 · FEATURED WORK (four unique layouts) ==================== */
function FeaturedWork() {
  return (
    <section id="work" className="relative border-t border-border/60 pt-16 sm:pt-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <header className="mb-10 flex items-end justify-between gap-6 border-b border-border/60 pb-5 sm:mb-14">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">02 / Selected work</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Four products.{" "}
              <em className="not-italic text-muted-foreground">Two shipped, two explored.</em>
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm text-muted-foreground sm:block">
            Each project uses the layout the story deserves — not the same card, four times.
          </p>
        </header>

        {/* 01 — LUCA · Editorial split */}
        <LucaSpread />
        {/* 02 — PropFlo · Wide immersive */}
        <PropfloWide />
        {/* 03 — OneTap · Phone-first */}
        <OneTapPhone />
        {/* 04 — SkillNest · Narrative */}
        <SkillNestNarrative />
      </div>
    </section>
  );
}

function ProjectChip({ p }: { p: Project }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${p.kind === "Live" ? "bg-emerald-500" : "bg-accent"}`} />
      {p.kind} · {p.year} · {p.location}
    </div>
  );
}

function ProjectCTA({ p }: { p: Project }) {
  return (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium text-foreground transition-colors hover:border-foreground"
    >
      {p.hrefLabel} <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

/* 01 — LUCA Plus · Editorial split (text-left / image-right) */
function LucaSpread() {
  return (
    <article className="grid gap-8 border-b border-border/60 py-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
      <div className="lg:col-span-5">
        <div className="flex items-center gap-3">
          <span className="font-display text-5xl font-semibold text-muted-foreground/40">01</span>
          <ProjectChip p={LUCA} />
        </div>
        <h3 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
          {LUCA.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {LUCA.headline}
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border/60 pt-5 text-sm">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Role</dt>
            <dd className="mt-1">Homepage & IA</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Outcome</dt>
            <dd className="mt-1">{LUCA.outcome}</dd>
          </div>
        </dl>
        <div className="mt-6"><ProjectCTA p={LUCA} /></div>
      </div>
      <a
        href={LUCA.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${LUCA.title} — ${LUCA.hrefLabel}`}
        className="group relative block overflow-hidden rounded-sm bg-muted lg:col-span-7"
      >
        <div className="aspect-[16/11] w-full">
          <img
            src={LUCA.cover}
            alt={`${LUCA.title} — ${LUCA.tag}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </a>
    </article>
  );
}

/* 02 — PropFlo AI · Wide immersive full-bleed showcase */
function PropfloWide() {
  return (
    <article className="border-b border-border/60 py-12 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-display text-5xl font-semibold text-muted-foreground/40">02</span>
            <ProjectChip p={PROPFLO} />
          </div>
          <h3 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {PROPFLO.title}
          </h3>
        </div>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {PROPFLO.headline}
        </p>
      </div>

      <a
        href={PROPFLO.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${PROPFLO.title} — ${PROPFLO.hrefLabel}`}
        className="group relative mt-8 block overflow-hidden rounded-sm bg-muted"
      >
        <div className="aspect-[21/10] w-full">
          <img
            src={PROPFLO.cover}
            alt={`${PROPFLO.title} — ${PROPFLO.tag}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>
        <div className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background opacity-0 transition-all group-hover:opacity-100 group-hover:-translate-y-0.5">
          {PROPFLO.hrefLabel} <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </a>

      <dl className="mt-6 grid grid-cols-2 gap-6 text-sm sm:grid-cols-4">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Role</dt>
          <dd className="mt-1">Product marketing UX</dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Sector</dt>
          <dd className="mt-1">AI · Real-estate</dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Outcome</dt>
          <dd className="mt-1">{PROPFLO.outcome}</dd>
        </div>
        <div className="text-right sm:text-left">
          <ProjectCTA p={PROPFLO} />
        </div>
      </dl>
    </article>
  );
}

/* 03 — OneTap · Phone-first presentation */
function OneTapPhone() {
  return (
    <article className="grid gap-10 border-b border-border/60 py-12 lg:grid-cols-12 lg:items-center lg:py-20">
      {/* Phone mock */}
      <div className="flex justify-center lg:col-span-5 lg:justify-start">
        <a
          href={ONETAP.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${ONETAP.title} — ${ONETAP.hrefLabel}`}
          className="group relative"
        >
          <div className="relative w-[240px] rounded-[2.2rem] border-[10px] border-foreground bg-foreground shadow-[0_30px_60px_-25px_rgba(17,24,39,0.35)] sm:w-[280px]">
            <div className="absolute left-1/2 top-1.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-foreground" />
            <div className="overflow-hidden rounded-[1.5rem] bg-muted">
              <div className="aspect-[9/19]">
                <img
                  src={ONETAP.cover}
                  alt={`${ONETAP.title} — ${ONETAP.tag}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>
          <div className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground lg:text-left">
            Fig. 03 — Payment-first UPI concept
          </div>
        </a>
      </div>

      {/* Copy */}
      <div className="lg:col-span-7">
        <div className="flex items-center gap-3">
          <span className="font-display text-5xl font-semibold text-muted-foreground/40">03</span>
          <ProjectChip p={ONETAP} />
        </div>
        <h3 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
          {ONETAP.title}
        </h3>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {ONETAP.headline}
        </p>
        <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
          {[
            "Confirmation designed as the interface, not a modal.",
            "Receipts, trust signals, and micro-copy weighted like the main flow.",
            "One-tap primary action — everything else defers.",
            "Concept explored end-to-end on Behance.",
          ].map((s) => (
            <li key={s} className="flex gap-2 text-muted-foreground">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground" /> {s}
            </li>
          ))}
        </ul>
        <div className="mt-6"><ProjectCTA p={ONETAP} /></div>
      </div>
    </article>
  );
}

/* 04 — SkillNest · Narrative presentation */
function SkillNestNarrative() {
  return (
    <article className="py-12 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3">
            <span className="font-display text-5xl font-semibold text-muted-foreground/40">04</span>
            <ProjectChip p={SKILLNEST} />
          </div>
          <h3 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            {SKILLNEST.title}
          </h3>
          <blockquote className="mt-6 border-l-2 border-foreground/40 pl-5">
            <p
              className="text-2xl leading-snug text-foreground sm:text-3xl"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              "Filters aren't a feature list — they're a narrative that narrows."
            </p>
          </blockquote>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {SKILLNEST.headline}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Role</p>
              <p className="mt-1">End-to-end concept</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Outcome</p>
              <p className="mt-1">{SKILLNEST.outcome}</p>
            </div>
            <ProjectCTA p={SKILLNEST} />
          </div>
        </div>
        <a
          href={SKILLNEST.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${SKILLNEST.title} — ${SKILLNEST.hrefLabel}`}
          className="group relative block overflow-hidden rounded-sm bg-muted lg:col-span-5"
        >
          <div className="aspect-[4/5] w-full">
            <img
              src={SKILLNEST.cover}
              alt={`${SKILLNEST.title} — ${SKILLNEST.tag}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </a>
      </div>
    </article>
  );
}

/* ==================== 03 · DESIGN THINKING (one interactive workflow) ==================== */
const STAGES = [
  {
    id: "problem", label: "Problem",
    note: "A one-page brief. Ambiguity gets caught in words, before pixels.",
    tools: ["Notion"],
  },
  {
    id: "research", label: "Research",
    note: "Talk to users, audit competitors. AI helps me synthesise — it never listens for me.",
    tools: ["Notion", "ChatGPT", "Claude"],
  },
  {
    id: "structure", label: "Structure",
    note: "Reduce to the smallest testable version. IA, flows, edge-cases mapped on one canvas.",
    tools: ["FigJam"],
  },
  {
    id: "prototype", label: "Prototype",
    note: "Fidelity that matches the question. Motion where feel matters, not for decoration.",
    tools: ["Figma", "Framer", "Figma Make"],
  },
  {
    id: "validation", label: "Validation",
    note: "Five real users. I watch the pauses. Decisions get evidence, not opinions.",
    tools: ["Figma", "Framer"],
  },
  {
    id: "iteration", label: "Iteration",
    note: "Cut what tested weakly. Sharpen what tested strong. Ship in slices, not stages.",
    tools: ["Figma"],
  },
  {
    id: "launch", label: "Launch",
    note: "Ship with engineering. Measure after launch — design isn't done at handoff.",
    tools: ["Replit", "Linear"],
  },
];

function DesignThinking() {
  const [open, setOpen] = useState<string>("prototype");
  return (
    <section id="thinking" className="relative border-t border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-border/60 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">03 / Process</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              How I solve <em className="not-italic text-muted-foreground">product problems.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Seven stages. Tap any stage to see how I work through it, and the tools that show up.
          </p>
        </header>

        <ol className="divide-y divide-border/60 border-y border-border/60">
          {STAGES.map((s, i) => {
            const isOpen = open === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? "" : s.id)}
                  className="group flex w-full items-center gap-4 py-5 text-left transition-colors hover:bg-muted/40 sm:gap-6 sm:py-6"
                  aria-expanded={isOpen}
                >
                  <span className="w-8 font-mono text-xs text-muted-foreground sm:w-12">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`flex-1 font-display tracking-[-0.02em] transition-colors ${
                      isOpen ? "text-foreground" : "text-muted-foreground/80 group-hover:text-foreground"
                    }`}
                    style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.4rem)", lineHeight: 1.05 }}
                  >
                    {s.label}
                  </span>
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:inline">
                    {s.tools.slice(0, 2).join(" · ")}
                    {s.tools.length > 2 ? " …" : ""}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground">
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 pl-8 pr-2 sm:grid-cols-12 sm:pl-16">
                        <p className="text-lg leading-snug text-foreground sm:col-span-8 sm:text-xl">
                          {s.note}
                        </p>
                        <div className="sm:col-span-4">
                          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Tools</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {s.tools.map((t) => (
                              <span
                                key={t}
                                className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-mono text-foreground"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ==================== 04 · LESSONS (compact editorial rows) ==================== */
const LESSONS: Array<{
  id: string; project: string; sector: string;
  mistake: string; lesson: string; result: string; href: string;
}> = [
  {
    id: "onetap", project: "OneTap", sector: "UPI · Concept",
    mistake: "Optimised the payment for speed and forgot people were about to move money.",
    lesson: "Trust is a feature.",
    result: "Confirmation, receipts, and micro-copy now carry the same design weight as the main flow.",
    href: ONETAP.href,
  },
  {
    id: "luca", project: "LUCA Plus", sector: "Fintech",
    mistake: "The first draft explained every feature on the homepage. Nobody read past the fold.",
    lesson: "A homepage is a pitch, not an index.",
    result: "Lead with the buyer's problem in the first sentence. Defer detail to secondary pages.",
    href: LUCA.href,
  },
  {
    id: "propflo", project: "PropFlo AI", sector: "AI · CRM",
    mistake: "Described the AI in adjectives — smart, powerful, intelligent. It converted like a brochure.",
    lesson: "AI has to prove itself in the interface.",
    result: "Show, don't tell — real screenshots, real outputs, real time-saved numbers in the hero.",
    href: PROPFLO.href,
  },
  {
    id: "skillnest", project: "SkillNest", sector: "Marketplace",
    mistake: "Gave users every filter I could think of. They stopped after opening two.",
    lesson: "Filters are a design problem, not a feature list.",
    result: "Now designed as a narrative that narrows — one question at a time.",
    href: SKILLNEST.href,
  },
];

function Lessons() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="lessons" className="relative border-t border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-border/60 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">04 / Lessons</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Four projects. <em className="not-italic text-muted-foreground">Four things I design differently now.</em>
            </h2>
          </div>
          <p className="max-w-xs text-right text-sm text-muted-foreground">
            One line each. Expand to see the change in practice.
          </p>
        </header>

        {/* Column header — desktop only */}
        <div className="hidden border-b border-border/60 pb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:grid sm:grid-cols-12 sm:gap-6">
          <span className="sm:col-span-3">Project</span>
          <span className="sm:col-span-4">Mistake</span>
          <span className="sm:col-span-4">Learning</span>
          <span className="sm:col-span-1 text-right">More</span>
        </div>

        <ul className="divide-y divide-border/60">
          {LESSONS.map((l) => {
            const isOpen = open === l.id;
            return (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : l.id)}
                  className="grid w-full grid-cols-1 items-start gap-3 py-5 text-left transition-colors hover:bg-muted/40 sm:grid-cols-12 sm:gap-6 sm:py-6"
                  aria-expanded={isOpen}
                >
                  <div className="sm:col-span-3">
                    <p className="font-display text-lg font-semibold sm:text-xl">{l.project}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{l.sector}</p>
                  </div>
                  <p className="text-sm leading-snug text-muted-foreground sm:col-span-4 sm:text-base">
                    {l.mistake}
                  </p>
                  <p className="text-sm leading-snug text-foreground sm:col-span-4 sm:text-base">
                    <span
                      className="italic"
                      style={{ fontFamily: "'Instrument Serif', serif", fontSize: "1.15em" }}
                    >
                      "{l.lesson}"
                    </span>
                  </p>
                  <div className="sm:col-span-1 sm:text-right">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border">
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-4 pb-6 sm:grid-cols-12 sm:gap-6">
                        <p className="sm:col-span-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                          Result
                        </p>
                        <p className="text-base leading-relaxed text-muted-foreground sm:col-span-8">
                          {l.result}
                        </p>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sm:col-span-1 inline-flex items-center gap-1.5 text-sm font-medium text-foreground sm:justify-end"
                        >
                          Project <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ==================== 05 · CONTACT (compact single composition) ==================== */
function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <section id="contact" className="relative border-t border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">05 / Contact</p>
            <h2
              className="mt-3 font-display font-semibold tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.25rem, 7vw, 6rem)", lineHeight: 0.95 }}
            >
              Let's build{" "}
              <em
                className="not-italic"
                style={{ fontStyle: "italic", fontFamily: "'Instrument Serif', serif" }}
              >
                something
              </em>{" "}
              worth using.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Open to full-time Product Design roles and select collaborations in{" "}
              <span className="text-foreground">fintech, AI, and SaaS</span>. I usually reply within a day.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-border bg-surface p-5 sm:p-6">
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Email</dt>
                  <dd>
                    <button
                      type="button"
                      onClick={copy}
                      className="inline-flex items-center gap-2 font-medium text-foreground hover:text-foreground/80"
                      aria-label="Copy email address"
                    >
                      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? "Copied" : EMAIL}
                    </button>
                  </dd>
                </div>
                <div className="flex items-center justify-between border-b border-border/60 pb-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Location</dt>
                  <dd className="font-medium">India · Remote-friendly</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Status</dt>
                  <dd className="inline-flex items-center gap-2 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Open to roles
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={MAILTO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" /> Email
                </a>
                <a
                  href={cvAsset.url}
                  download="Bhupendra_Rajput_Product_Designer.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <FileText className="h-4 w-4" /> Resume
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8">
        <div className="font-mono uppercase tracking-[0.25em]">© 2026 · Bhupendra Rajput</div>
        <div className="flex items-center gap-6 font-mono uppercase tracking-[0.2em]">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">LinkedIn</a>
          <a href={BEHANCE} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Behance</a>
          <a href={MAILTO} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Email</a>
        </div>
      </div>
    </footer>
  );
}
