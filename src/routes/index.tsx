import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, ArrowRight, Mail, Linkedin, FileText, Plus, Minus, Copy, Check } from "lucide-react";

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
          description: "Product designer focused on fintech, AI, SaaS, and marketplace products.",
          url: "https://bhupendra-rajput-portfolio.lovable.app/",
          worksFor: { "@type": "Organization", name: "Averybit Solutions" },
          knowsAbout: ["Product Design", "Fintech UX", "AI Product Design", "Design Systems", "SaaS UX"],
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
const MAILTO = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

type Project = {
  id: string;
  title: string;
  tag: string;
  kind: "Live" | "Concept";
  domain: string;
  summary: string;
  year: string;
  role: string;
  cover: string;
  href: string;
  hrefLabel: string;
};

const PROJECTS: Project[] = [
  {
    id: "luca",
    title: "LUCA Plus",
    tag: "Fintech · B2B Payments",
    kind: "Live",
    domain: "lucaplus.com",
    summary: "Homepage redesign for an e-invoicing & B2B payments platform. Simplified the value proposition, tightened the funnel, and rebuilt trust cues for finance teams.",
    year: "2025",
    role: "Product Designer",
    cover: lucaCover.url,
    href: "https://www.lucaplus.com/",
    hrefLabel: "View live site",
  },
  {
    id: "propflo",
    title: "PropFlo AI",
    tag: "AI · PropTech",
    kind: "Live",
    domain: "propflo.ai",
    summary: "Homepage for an AI CRM for real-estate teams. Turned a dense enterprise story into a clear, benefit-led narrative that ships qualified demos.",
    year: "2025",
    role: "Product Designer",
    cover: propflopCover.url,
    href: "https://www.propflo.ai/",
    hrefLabel: "View live site",
  },
  {
    id: "onetap",
    title: "OneTap",
    tag: "Fintech · UPI",
    kind: "Concept",
    domain: "Case study",
    summary: "A payment-first UPI experience exploring trust, speed, and clarity for high-frequency transactions in India.",
    year: "2025",
    role: "UX · Concept",
    cover: onetapCover.url,
    href: "https://www.behance.net/gallery/243931823/One-Tap-Payment-First-UPI-Experience",
    hrefLabel: "Read case study",
  },
  {
    id: "skillnest",
    title: "SkillNest",
    tag: "Marketplace · Booking",
    kind: "Concept",
    domain: "Case study",
    summary: "A workshop-booking marketplace remake — reducing decision fatigue with better filters, cards, and a clearer path to checkout.",
    year: "2025",
    role: "UX · Concept",
    cover: skillnestCover.url,
    href: "https://www.behance.net/gallery/249173749/SkillNest-Workshop-Booking-App-Remake",
    hrefLabel: "Read case study",
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground grain-overlay">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <FeaturedWork />
        <About />
        <Process />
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
      className="fixed left-0 right-0 top-0 z-[60] h-[2px] origin-left bg-primary"
      aria-hidden
    />
  );
}

/* ---------------- Nav ---------------- */
function Nav() {
  const items = [
    { id: "work", label: "Work" },
    { id: "process", label: "Process" },
    { id: "resume", label: "Resume", href: cvAsset.url },
    { id: "contact", label: "Contact" },
  ];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        className={`flex items-center gap-1 rounded-full border border-border/70 px-2 py-1.5 transition-all ${
          scrolled ? "glass shadow-[0_8px_28px_-16px_rgba(17,24,39,0.25)]" : "bg-surface/70 backdrop-blur"
        }`}
        aria-label="Primary"
      >
        <a href="#hero" className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold">
          <span className="inline-block h-2 w-2 rounded-full bg-primary" aria-hidden />
          <span className="font-display">Bhupendra</span>
        </a>
        <span className="mx-1 hidden h-4 w-px bg-border sm:block" aria-hidden />
        <ul className="hidden items-center gap-0.5 sm:flex">
          {items.map((it) =>
            it.href ? (
              <li key={it.id}>
                <a
                  href={it.href}
                  download="Bhupendra_Rajput_Product_Designer.pdf"
                  className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {it.label}
                </a>
              </li>
            ) : (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {it.label}
                </a>
              </li>
            )
          )}
        </ul>
        <a
          href={MAILTO}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
        >
          Hire me <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </nav>
    </header>
  );
}

/* ---------------- Section wrapper ---------------- */
function Section({
  id,
  eyebrow,
  number,
  title,
  children,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  number: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative border-t border-border/60 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
        {(eyebrow || title) && (
          <header className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
              <span>{number}</span>
              {eyebrow && <span>— {eyebrow}</span>}
            </div>
            {title && <h2 className="text-section max-w-2xl">{title}</h2>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

/* ---------------- 01 · Hero ---------------- */
function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-32 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-70" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28 lg:pb-32">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-muted-foreground"
            >
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inset-0 animate-pulse-glow rounded-full bg-emerald-500/70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for full-time · India / Remote
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-hero mt-6"
            >
              Product Designer<br />
              for <em className="not-italic bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">fintech, AI</em><br />
              & SaaS products.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I'm <span className="font-medium text-foreground">Bhupendra Rajput</span>, currently designing at{" "}
              <span className="font-medium text-foreground">Averybit Solutions</span>. I turn complex product problems into clear, trusted interfaces.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                See featured work <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={cvAsset.url}
                download="Bhupendra_Rajput_Product_Designer.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Download resume <FileText className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-muted">
              <img
                src={bhupendraPortrait.url}
                alt="Portrait of Bhupendra Rajput"
                width={800}
                height={1000}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-5 text-white">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono uppercase tracking-widest">Averybit · India</span>
                  <span className="font-mono">2026</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
        >
          {[
            { k: "1+ yr", v: "Experience" },
            { k: "2", v: "Live products" },
            { k: "2", v: "Concept projects" },
            { k: "Fintech · AI · SaaS", v: "Focus areas" },
          ].map((s) => (
            <div key={s.v} className="bg-surface p-5 sm:p-6">
              <div className="font-display text-xl leading-none sm:text-2xl">{s.k}</div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- 02 · Featured Work ---------------- */
function FeaturedWork() {
  const live = PROJECTS.filter((p) => p.kind === "Live");
  const concepts = PROJECTS.filter((p) => p.kind === "Concept");

  return (
    <Section id="work" number="01" eyebrow="Featured work" title="Products shipped. Concepts explored.">
      <div className="space-y-16">
        <Group label="Live products" note="In production">
          <div className="grid gap-6 sm:grid-cols-2">
            {live.map((p, i) => (
              <ProjectCard key={p.id} project={p} priority={i === 0} />
            ))}
          </div>
        </Group>
        <Group label="Concept explorations" note="Self-initiated">
          <div className="grid gap-6 sm:grid-cols-2">
            {concepts.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </Group>
      </div>
    </Section>
  );
}

function Group({ label, note, children }: { label: string; note: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
        <h3 className="font-display text-lg">{label}</h3>
        <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">{note}</span>
      </div>
      {children}
    </div>
  );
}

function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} — ${project.hrefLabel}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:-translate-y-1 hover:shadow-[0_20px_60px_-30px_rgba(17,24,39,0.35)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={project.cover}
          alt={`${project.title} — ${project.tag}`}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest text-foreground backdrop-blur">
          <span className={`h-1.5 w-1.5 rounded-full ${project.kind === "Live" ? "bg-emerald-500" : "bg-accent"}`} />
          {project.kind}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="font-display text-xl leading-tight">{project.title}</h4>
            <p className="mt-1 text-xs font-mono uppercase tracking-widest text-muted-foreground">{project.tag}</p>
          </div>
          <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="mt-3 flex items-center justify-between border-t border-border/70 pt-3 text-xs text-muted-foreground">
          <span>{project.role} · {project.year}</span>
          <span className="font-medium text-foreground">{project.hrefLabel} →</span>
        </div>
      </div>
    </a>
  );
}

/* ---------------- 03 · About ---------------- */
function About() {
  return (
    <Section id="about" number="02" eyebrow="About">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Currently</p>
          <p className="mt-2 font-display text-2xl leading-tight">
            Product Designer at <a href="https://www.averybit.com" target="_blank" rel="noopener noreferrer" className="underline decoration-primary/40 underline-offset-4 hover:decoration-primary">Averybit Solutions</a>
          </p>
          <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">Design philosophy</p>
          <p className="mt-2 text-sm text-muted-foreground">Clarity over cleverness. Trust over trend.</p>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-foreground sm:text-xl">
            I design products where <em className="not-italic text-primary">clarity, trust, and speed</em> matter — fintech dashboards, AI workflows, SaaS onboarding. My work sits at the intersection of research and craft: I spend time understanding the user's real job, then remove everything that isn't helping them do it.
          </p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            I care about the small stuff — empty states, error copy, the second a user hesitates. If it ships without those, it's not done.
          </p>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- 04 · Process ---------------- */
const STAGES: Array<{ id: string; title: string; body: string; tools: string[] }> = [
  {
    id: "understand",
    title: "Understand",
    body: "Align on business goal, user job, and constraints before touching Figma. I write a one-page brief so ambiguity gets caught in words, not pixels.",
    tools: ["Notion", "Loom", "Whiteboard"],
  },
  {
    id: "research",
    title: "Research",
    body: "Talk to users, audit competitors, and map the current experience. I use AI to synthesise faster — never to skip the listening.",
    tools: ["Notion", "ChatGPT", "Claude", "Maze"],
  },
  {
    id: "simplify",
    title: "Simplify",
    body: "Reduce the problem to its smallest testable version. Cut features, merge flows, remove decisions. The best design is often less.",
    tools: ["FigJam", "Excalidraw"],
  },
  {
    id: "prototype",
    title: "Prototype",
    body: "Build in fidelity that matches the question. Wireframes for structure, high-fi for behaviour, motion prototypes for feel.",
    tools: ["Figma", "Framer", "Figma Make"],
  },
  {
    id: "validate",
    title: "Validate",
    body: "Test with 5 real users, watch where they pause, and iterate. Design decisions get evidence, not opinions.",
    tools: ["Maze", "Loom", "UserTesting"],
  },
  {
    id: "ship",
    title: "Ship",
    body: "Pair with engineering, spec edge cases, and QA against the prototype. Measure adoption after launch — the design isn't done at handoff.",
    tools: ["Figma", "Linear", "GitHub"],
  },
];

function Process() {
  const [open, setOpen] = useState<string | null>("understand");
  return (
    <Section id="process" number="03" eyebrow="Process" title="How I move from problem to shipped.">
      <ol className="relative border-l border-border pl-6 sm:pl-8">
        {STAGES.map((s, i) => {
          const isOpen = open === s.id;
          return (
            <li key={s.id} className="relative pb-3">
              <span className="absolute -left-[33px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-surface text-[10px] font-mono text-muted-foreground sm:-left-[41px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : s.id)}
                aria-expanded={isOpen}
                className="group flex w-full items-center justify-between gap-4 rounded-xl border border-transparent px-2 py-4 text-left transition-colors hover:border-border hover:bg-surface"
              >
                <span className="font-display text-xl sm:text-2xl">{s.title}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors group-hover:text-foreground">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 px-2 pb-6 pt-1 sm:grid-cols-[1fr_auto]">
                      <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{s.body}</p>
                      <div className="flex flex-wrap items-start gap-1.5 sm:justify-end">
                        {s.tools.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-mono text-muted-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {i < STAGES.length - 1 && <div className="ml-2 h-px w-full bg-border/60" />}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/* ---------------- 05 · Design Lessons ---------------- */
const LESSONS: Array<{ id: string; lesson: string; project: string; body: string; href: string }> = [
  {
    id: "onetap",
    lesson: "Trust is a feature.",
    project: "OneTap",
    body: "Designing a UPI flow taught me that in fintech, a moment of visual hesitation costs a transaction. I now design confirmation, receipts, and micro-copy with the same weight as the main flow.",
    href: PROJECTS.find((p) => p.id === "onetap")!.href,
  },
  {
    id: "luca",
    lesson: "The homepage is a sales pitch, not an index.",
    project: "LUCA Plus",
    body: "Working on a B2B fintech homepage taught me to lead with the buyer's problem in the first sentence and defer detail to secondary pages. Attention is the scarcest thing on the internet.",
    href: PROJECTS.find((p) => p.id === "luca")!.href,
  },
  {
    id: "propflo",
    lesson: "AI has to prove itself in the interface.",
    project: "PropFlo AI",
    body: "For AI products, jargon kills adoption. I learned to show — not tell — the value: a real screenshot, a real output, a real time-saved number in the hero.",
    href: PROJECTS.find((p) => p.id === "propflo")!.href,
  },
  {
    id: "skillnest",
    lesson: "Filters are a design problem, not a feature list.",
    project: "SkillNest",
    body: "Rebuilding a booking marketplace showed me most 'discovery' problems are actually decision-fatigue problems. I now design filtering as a narrative that narrows, not a wall that overwhelms.",
    href: PROJECTS.find((p) => p.id === "skillnest")!.href,
  },
];

function Lessons() {
  const [open, setOpen] = useState<string | null>(LESSONS[0].id);
  return (
    <Section id="lessons" number="04" eyebrow="Design lessons" title="Four projects, four things I now design differently.">
      <div className="divide-y divide-border border-y border-border">
        {LESSONS.map((l) => {
          const isOpen = open === l.id;
          return (
            <div key={l.id}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : l.id)}
                aria-expanded={isOpen}
                className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left sm:gap-8 sm:py-8"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{l.project}</span>
                <span className="font-display text-lg leading-snug sm:text-2xl">{l.lesson}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-4 pb-8 sm:grid-cols-[1fr_auto] sm:items-end">
                      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">{l.body}</p>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                      >
                        See project <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------- 06 · Contact ---------------- */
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
    <Section id="contact" number="05" eyebrow="Contact">
      <div className="rounded-3xl border border-border bg-surface p-8 sm:p-14">
        <h2 className="text-section max-w-3xl">
          Let's build products <br className="hidden sm:block" />
          people love using.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I'm currently taking on full-time roles and select design collaborations. If you're building in fintech, AI, or SaaS — I'd love to hear from you.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={MAILTO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-4 w-4" /> Email me
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a
            href={cvAsset.url}
            download="Bhupendra_Rajput_Product_Designer.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <FileText className="h-4 w-4" /> Resume
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-dashed border-border px-4 py-3 text-sm font-mono text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            aria-label="Copy email address"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : EMAIL}
          </button>
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8">
        <div className="font-mono uppercase tracking-widest">© 2026 Bhupendra Rajput</div>
        <div className="flex items-center gap-4">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">LinkedIn</a>
          <a href="https://www.behance.net/bhupendrarajput03" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Behance</a>
          <a href={MAILTO} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Email</a>
        </div>
      </div>
    </footer>
  );
}
