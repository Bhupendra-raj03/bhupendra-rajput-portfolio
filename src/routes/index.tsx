import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "motion/react";
import { ArrowUpRight, ArrowRight, Mail, Linkedin, FileText, Copy, Check } from "lucide-react";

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
  index: string;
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

const PROJECTS: Project[] = [
  {
    id: "luca",
    index: "01",
    title: "LUCA Plus",
    tag: "Fintech · B2B Payments",
    kind: "Live",
    year: "2025",
    location: "Melbourne, AU",
    headline: "Rebuilt the homepage of an e-invoicing platform around one buyer question: will this survive my finance team's audit?",
    outcome: "Clearer funnel · Higher demo intent",
    cover: lucaCover.url,
    href: "https://www.lucaplus.com/",
    hrefLabel: "Visit live site",
  },
  {
    id: "propflo",
    index: "02",
    title: "PropFlo AI",
    tag: "AI · Real-estate CRM",
    kind: "Live",
    year: "2025",
    location: "India",
    headline: "Turned an AI CRM's dense enterprise story into a benefit-led narrative that a founder can pitch in 30 seconds.",
    outcome: "Simpler story · Qualified demos",
    cover: propflopCover.url,
    href: "https://www.propflo.ai/",
    hrefLabel: "Visit live site",
  },
  {
    id: "onetap",
    index: "03",
    title: "OneTap",
    tag: "Fintech · UPI · Concept",
    kind: "Concept",
    year: "2025",
    location: "Concept · India",
    headline: "A payment-first UPI experience that treats trust and confirmation as the primary interface — not the after-thought.",
    outcome: "Concept explored on Behance",
    cover: onetapCover.url,
    href: "https://www.behance.net/gallery/243931823/One-Tap-Payment-First-UPI-Experience",
    hrefLabel: "Read case study",
  },
  {
    id: "skillnest",
    index: "04",
    title: "SkillNest",
    tag: "Marketplace · Booking · Concept",
    kind: "Concept",
    year: "2025",
    location: "Concept",
    headline: "A workshop-booking marketplace remake — filters as a narrative that narrows, not a wall that overwhelms.",
    outcome: "Concept explored on Behance",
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
        <MarqueeStrip />
        <FeaturedWork />
        <HowIThink />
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
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inset-0 animate-pulse-glow rounded-full bg-emerald-500/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-display tracking-tight">Bhupendra Rajput</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 sm:flex">
          <a href="#work" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Work</a>
          <a href="#thinking" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Thinking</a>
          <a href="#contact" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Contact</a>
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

/* ---------------- 01 · Hero (editorial spread) ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Byline strip — magazine style */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex items-center justify-between border-b border-border/60 pb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">
          <span>Vol. 01 · 2026</span>
          <span className="hidden sm:inline">Product Design · Fintech · AI · SaaS</span>
          <span>India / Remote</span>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 pt-10 sm:px-8 sm:pt-14 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left rail — small caption */}
          <motion.aside style={{ y }} className="lg:col-span-3 lg:pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">A / Introduction</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              I design products where <span className="text-foreground">clarity, trust, and speed</span> decide whether someone comes back tomorrow — currently at <a href="https://www.averybit.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">Averybit Solutions</a>.
            </p>
          </motion.aside>

          {/* Massive editorial headline */}
          <div className="lg:col-span-9">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-display font-semibold tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.75rem, 10vw, 9.5rem)", lineHeight: 0.9 }}
            >
              Designing <em className="not-italic italic-serif" style={{ fontStyle: "italic", fontFamily: "'Instrument Serif', serif" }}>quiet</em>
              <br />
              products for
              <br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">loud problems.</span>
              </span>
            </motion.h1>
          </div>
        </div>

        {/* Bottom row — portrait + meta */}
        <div className="mt-16 grid gap-8 border-t border-border/60 pt-8 lg:grid-cols-12 lg:gap-8">
          <motion.div style={{ y: yImg }} className="lg:col-span-4">
            <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-sm bg-muted">
              <img
                src={bhupendraPortrait.url}
                alt="Portrait of Bhupendra Rajput"
                width={800}
                height={1000}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Fig. 01 — The designer</p>
          </motion.div>

          <div className="lg:col-span-5 lg:col-start-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">B / What I do</p>
            <p className="mt-4 text-xl leading-snug text-foreground sm:text-2xl">
              I turn dense product problems into interfaces you don't have to think about — homepages that convert, dashboards that don't lie, and flows that respect the user's time.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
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
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">C / At a glance</p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-border/60 pb-2">
                <dt className="text-muted-foreground">Currently</dt>
                <dd className="font-medium">Averybit</dd>
              </div>
              <div className="flex justify-between border-b border-border/60 pb-2">
                <dt className="text-muted-foreground">Focus</dt>
                <dd className="font-medium">Fintech · AI</dd>
              </div>
              <div className="flex justify-between border-b border-border/60 pb-2">
                <dt className="text-muted-foreground">Based</dt>
                <dd className="font-medium">India · Remote</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Status</dt>
                <dd className="font-medium text-emerald-600">Open to roles</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Marquee ---------------- */
function MarqueeStrip() {
  const items = [
    "Fintech interfaces",
    "AI product design",
    "SaaS onboarding",
    "Design systems",
    "Homepage conversion",
    "B2B dashboards",
    "Trust & clarity",
    "Motion & craft",
  ];
  return (
    <div className="mt-24 border-y border-border/60 bg-surface py-6 overflow-hidden sm:mt-32">
      <div className="flex whitespace-nowrap animate-marquee will-change-transform">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-6 font-display text-2xl text-foreground/80 sm:text-3xl">
            {t}
            <span className="text-primary" aria-hidden>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 02 · Featured Work (editorial spreads) ---------------- */
function FeaturedWork() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <header className="mb-16 grid gap-6 border-b border-border/60 pb-8 sm:mb-24 sm:grid-cols-12">
          <div className="sm:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">02 / The work</p>
          </div>
          <div className="sm:col-span-9">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              Four products. <em className="not-italic text-muted-foreground">Two shipped, two explored.</em>
            </h2>
          </div>
        </header>

        <div className="space-y-32 sm:space-y-40">
          {PROJECTS.map((p, i) => (
            <ProjectSpread key={p.id} project={p} flip={i % 2 === 1} eager={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectSpread({ project, flip, eager }: { project: Project; flip: boolean; eager: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.02]);

  return (
    <article ref={ref} className="grid gap-8 lg:grid-cols-12 lg:gap-10 lg:items-center">
      {/* Image */}
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} — ${project.hrefLabel}`}
        className={`group relative block overflow-hidden rounded-sm bg-muted lg:col-span-7 ${
          flip ? "lg:col-start-6" : ""
        }`}
      >
        <motion.div style={{ scale }} className="aspect-[16/11] w-full">
          <img
            src={project.cover}
            alt={`${project.title} — ${project.tag}`}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </motion.div>
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-background/95 px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-foreground backdrop-blur">
          <span className={`h-1.5 w-1.5 rounded-full ${project.kind === "Live" ? "bg-emerald-500" : "bg-accent"}`} />
          {project.kind}
        </div>
        <div className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background opacity-0 transition-all group-hover:opacity-100 group-hover:-translate-y-0.5">
          {project.hrefLabel} <ArrowUpRight className="h-3.5 w-3.5" />
        </div>
      </a>

      {/* Meta */}
      <motion.div
        style={{ y }}
        className={`lg:col-span-4 ${flip ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-9"}`}
      >
        <div className="flex items-baseline gap-4">
          <span className="font-display text-6xl font-semibold text-muted-foreground/40 sm:text-7xl">{project.index}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{project.tag}</span>
        </div>
        <h3 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
          {project.title}
        </h3>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {project.headline}
        </p>
        <dl className="mt-8 space-y-2 border-t border-border/60 pt-5 text-sm">
          <div className="flex justify-between">
            <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Where</dt>
            <dd>{project.location}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Outcome</dt>
            <dd className="text-right">{project.outcome}</dd>
          </div>
        </dl>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium text-foreground transition-colors hover:border-foreground"
        >
          {project.hrefLabel} <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>
    </article>
  );
}

/* ---------------- 03 · How I Think (visual framework) ---------------- */
const FLOW: Array<{ id: string; label: string; note: string; tools: string[] }> = [
  { id: "problem", label: "Problem", note: "One-page brief. Ambiguity caught in words, not pixels.", tools: ["Notion", "Loom"] },
  { id: "research", label: "Research", note: "Talk to users, audit competitors. AI synthesises — never listens for me.", tools: ["ChatGPT", "Claude", "Maze"] },
  { id: "insight", label: "Insight", note: "Reduce to the smallest testable version. Cut features, merge flows.", tools: ["FigJam", "Excalidraw"] },
  { id: "prototype", label: "Prototype", note: "Fidelity that matches the question. Motion where feel matters.", tools: ["Figma", "Framer", "Figma Make"] },
  { id: "validation", label: "Validation", note: "5 real users. Watch the pauses. Decisions get evidence.", tools: ["Maze", "UserTesting"] },
  { id: "outcome", label: "Outcome", note: "Ship with engineering. Measure after launch — design isn't done at handoff.", tools: ["Linear", "GitHub"] },
];

function HowIThink() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(FLOW.length - 1, Math.max(0, Math.floor(v * FLOW.length)));
    setActive(idx);
  });

  return (
    <section id="thinking" ref={ref} className="relative border-t border-border/60" style={{ height: `${FLOW.length * 90}vh` }}>
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-16 sm:px-8">
          <header className="mb-10 grid gap-4 sm:mb-16 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">03 / How I think</p>
            </div>
            <div className="sm:col-span-9">
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                A page from the <em className="not-italic text-muted-foreground">design notebook.</em>
              </h2>
            </div>
          </header>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left — flow rail */}
            <ol className="lg:col-span-5 space-y-1">
              {FLOW.map((s, i) => {
                const isActive = active === i;
                const isPast = i < active;
                return (
                  <li key={s.id} className="relative flex items-center gap-4">
                    <span className={`font-mono text-xs w-6 ${isActive ? "text-foreground" : "text-muted-foreground/60"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 border-b py-4 font-display transition-all ${
                        isActive
                          ? "border-foreground text-4xl sm:text-5xl text-foreground"
                          : isPast
                          ? "border-border text-2xl text-muted-foreground/70"
                          : "border-border text-2xl text-muted-foreground/50"
                      }`}
                    >
                      {s.label}
                    </span>
                    {i < FLOW.length - 1 && (
                      <span className="font-mono text-xs text-muted-foreground/50" aria-hidden>↓</span>
                    )}
                  </li>
                );
              })}
            </ol>

            {/* Right — current stage detail */}
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
              <motion.div
                key={FLOW[active].id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  Stage {String(active + 1).padStart(2, "0")} of {String(FLOW.length).padStart(2, "0")}
                </p>
                <p className="mt-4 text-2xl leading-snug text-foreground sm:text-3xl">
                  {FLOW[active].note}
                </p>
                <div className="mt-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Tools used here</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {FLOW[active].tools.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-mono text-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 04 · Design Lessons (notebook pages) ---------------- */
const LESSONS: Array<{ id: string; number: string; project: string; mistake: string; lesson: string; change: string; href: string }> = [
  {
    id: "onetap",
    number: "L / 01",
    project: "OneTap · UPI",
    mistake: "I optimised the payment for speed and forgot people were about to move money.",
    lesson: "Trust is a feature.",
    change: "I now design confirmation, receipts, and micro-copy with the same weight as the main flow.",
    href: PROJECTS.find((p) => p.id === "onetap")!.href,
  },
  {
    id: "luca",
    number: "L / 02",
    project: "LUCA Plus · Fintech",
    mistake: "The first draft explained every feature on the homepage. Nobody read past the fold.",
    lesson: "The homepage is a sales pitch, not an index.",
    change: "I lead with the buyer's problem in the first sentence and defer detail to secondary pages.",
    href: PROJECTS.find((p) => p.id === "luca")!.href,
  },
  {
    id: "propflo",
    number: "L / 03",
    project: "PropFlo AI · CRM",
    mistake: "I described the AI in adjectives — 'smart', 'powerful', 'intelligent'. It converted like a brochure.",
    lesson: "AI has to prove itself in the interface.",
    change: "I show — not tell — the value: a real screenshot, a real output, a real time-saved number in the hero.",
    href: PROJECTS.find((p) => p.id === "propflo")!.href,
  },
  {
    id: "skillnest",
    number: "L / 04",
    project: "SkillNest · Marketplace",
    mistake: "I gave users every filter I could think of. They stopped after opening two.",
    lesson: "Filters are a design problem, not a feature list.",
    change: "I now design filtering as a narrative that narrows, not a wall that overwhelms.",
    href: PROJECTS.find((p) => p.id === "skillnest")!.href,
  },
];

function Lessons() {
  return (
    <section id="lessons" className="relative border-t border-border/60 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <header className="mb-16 grid gap-4 sm:mb-24 sm:grid-cols-12">
          <div className="sm:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">04 / Lessons</p>
          </div>
          <div className="sm:col-span-9">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl lg:text-7xl">
              Four projects. <em className="not-italic text-muted-foreground">Four things I now design differently.</em>
            </h2>
          </div>
        </header>

        <div className="space-y-24 sm:space-y-32">
          {LESSONS.map((l, i) => (
            <article key={l.id} className="grid gap-8 border-t border-border/60 pt-10 sm:grid-cols-12 sm:pt-14">
              <div className="sm:col-span-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{l.number}</p>
                <p className="mt-2 font-mono text-xs text-foreground">{l.project}</p>
              </div>
              <div className="sm:col-span-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">The mistake</p>
                <p className="mt-2 text-lg leading-snug text-muted-foreground sm:text-xl">{l.mistake}</p>

                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">What I learned</p>
                <blockquote className="mt-2">
                  <p className="font-display text-3xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                    "{l.lesson}"
                  </p>
                </blockquote>

                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">How it changed my thinking</p>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{l.change}</p>

                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium text-foreground transition-colors hover:border-foreground"
                >
                  See the project <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              {/* unused iterator variable */}
              <span className="hidden" aria-hidden>{i}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 05 · Contact ---------------- */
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
    <section id="contact" className="relative border-t border-border/60 py-24 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">05 / Contact</p>
        <h2
          className="mt-6 font-display font-semibold tracking-[-0.04em]"
          style={{ fontSize: "clamp(2.75rem, 9vw, 8.5rem)", lineHeight: 0.92 }}
        >
          Let's build <em className="not-italic" style={{ fontStyle: "italic", fontFamily: "'Instrument Serif', serif" }}>something</em>
          <br />
          worth using.
        </h2>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
              I'm taking on full-time roles and select design collaborations. If you're building in <span className="text-foreground">fintech, AI, or SaaS</span> — send a note.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={cvAsset.url}
                download="Bhupendra_Rajput_Product_Designer.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                <FileText className="h-4 w-4" /> Resume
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
                href={MAILTO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
            </div>
            <button
              type="button"
              onClick={copy}
              className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Copy email address"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied to clipboard" : EMAIL}
            </button>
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
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8">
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
