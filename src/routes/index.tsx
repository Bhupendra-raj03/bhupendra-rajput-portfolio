import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowDown, ArrowUp, Menu, X } from "lucide-react";

import portrait from "@/assets/bhupendra-portrait.png.asset.json";
import onetapCover from "@/assets/onetap-cover.png.asset.json";
import skillnestCover from "@/assets/skillnest-cover.png.asset.json";
import lucaCover from "@/assets/luca-cover-v2.png.asset.json";
import propfloCover from "@/assets/propflop-cover-v2.png.asset.json";
import cvAsset from "@/assets/Bhupendra_Rajput_CV.pdf.asset.json";

const SITE = "https://bhupendra-rajput-portfolio.lovable.app/";
const TITLE = "Bhupendra Rajput — UX/UI Product Designer";
const DESC =
  "UX/UI product designer for fintech, AI and mobile products and design systems. Live homepages for LUCA Plus and PropFlo AI; concepts OneTap and SkillNest.";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: SITE },
      { rel: "preload", as: "image", href: portrait.url },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Bhupendra Rajput",
          jobTitle: "UX/UI Product Designer",
          url: SITE,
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

type Project = {
  id: string;
  n: string;
  title: string;
  status: string;
  tag: string;
  problem: string;
  contribution: string;
  note?: string;
  cover: string;
  w: number;
  h: number;
  href: string;
  linkLabel: string;
};

export const PROJECTS: Project[] = [
  {
    id: "onetap",
    n: "01",
    title: "OneTap",
    status: "Self-initiated concept",
    tag: "Fintech · UPI payments",
    problem: "When a UPI payment stalls or fails, people can't tell what happened to their money.",
    contribution:
      "Designed processing, success and failure states, refund tracking, contextual recovery and receipt sharing, using clear hierarchy and progressive disclosure.",
    cover: onetapCover.url,
    w: 1920,
    h: 1762,
    href: "https://www.behance.net/gallery/243931823/One-Tap-Payment-First-UPI-Experience",
    linkLabel: "Case study on Behance",
  },
  {
    id: "skillnest",
    n: "02",
    title: "SkillNest",
    status: "Self-initiated concept",
    tag: "Marketplace · Booking",
    problem: "Finding a workshop, judging the trainer and booking it were spread across disconnected steps.",
    contribution:
      "Structured discovery, trainer evaluation and booking/payment: map discovery, filters, trainer profiles and reviews, saved workshops and reminders.",
    cover: skillnestCover.url,
    w: 1920,
    h: 1217,
    href: "https://www.behance.net/gallery/249173749/SkillNest-Workshop-Booking-App-Remake",
    linkLabel: "Case study on Behance",
  },
  {
    id: "luca",
    n: "03",
    title: "LUCA Plus",
    status: "Live homepage · Averybit, 2026",
    tag: "Fintech · B2B e-invoicing",
    problem: "A B2B platform for credit, payments and cash flow had to explain itself quickly to business buyers.",
    contribution: "Designed the complete homepage, implemented in production.",
    note: "Also proposed a banking-adjacent mobile app (onboarding, accounts, dashboard, invoices, cash-flow analytics) — a proposal, not shipped.",
    cover: lucaCover.url,
    w: 941,
    h: 1672,
    href: "https://www.lucaplus.com/",
    linkLabel: "Visit live site",
  },
  {
    id: "propflo",
    n: "04",
    title: "PropFlo AI",
    status: "Live homepage · Averybit, 2026",
    tag: "AI · Real-estate CRM",
    problem: "An AI CRM for developers and channel partners covers a lot of features for one homepage.",
    contribution: "Designed the complete homepage, implemented in production.",
    cover: propfloCover.url,
    w: 941,
    h: 1672,
    href: "https://www.propflo.ai/",
    linkLabel: "Visit live site",
  },
];

const DECISIONS = [
  {
    project: "OneTap",
    title: "Uncertainty is a primary screen",
    body: "Processing, failure and refund states are designed as full screens with a next step, not as error toasts — so recovery is always visible.",
  },
  {
    project: "SkillNest",
    title: "Discovery and booking share one structure",
    body: "Map, filters, trainer profiles and reviews feed straight into booking and payment, with saved workshops and reminders holding intent between visits.",
  },
  {
    project: "LUCA Plus",
    title: "Value before features",
    body: "The homepage leads with what the platform does for a business before listing capabilities, so buyers understand it before comparing details.",
  },
];

const EXPERIENCE = [
  {
    dates: "Aug 2026 – Present",
    role: "Product Design Intern",
    org: "Pixster Studio, Ahmedabad",
    points: [
      "Mobile onboarding, feature discovery and core journeys for iOS and Android, with PMs and engineers in sprints.",
      "Competitor analysis and revised onboarding proposals on value communication, permissions and setup guidance.",
      "Introduced dark-mode Figma variables as a reusable theming foundation.",
      "Interactive and AI-assisted coded prototypes to communicate flows and animation, previewed in Xcode.",
    ],
  },
  {
    dates: "Feb 2026 – Apr 2026",
    role: "UI/UX Design Intern",
    org: "Averybit Solution Pvt Ltd, Indore",
    points: [
      "Designed the LUCA Plus and PropFlo AI homepages, both implemented in production.",
      "Proposed a LUCA Plus mobile experience, structured for handoff (not shipped).",
    ],
  },
  {
    dates: "May 2025 – Nov 2025",
    role: "UI/UX Design Training & Internship",
    org: "Engineer Sahab Education, Indore",
    points: ["User flows, wireframes and high-fidelity prototypes for AI learning concepts, aimed at lowering cognitive load."],
  },
];

const SKILLS = [
  { t: "Design", v: "Journey mapping, information architecture, wireframes, usability testing, interaction design, responsive & mobile UI" },
  { t: "Figma", v: "Components & variants, variables, Auto Layout, dark mode, prototyping & handoff" },
  { t: "Tools", v: "Figma, Illustrator, Photoshop, ChatGPT, Claude Code, Mobbin, MCP-connected workflows, Xcode (prototype preview)" },
];

const WORKFLOW = ["Figma", "Illustrator", "Photoshop", "ChatGPT", "Claude Code", "Mobbin"];

const CERTS = [
  "Figma UI/UX Design — Udemy",
  "Mobile App Design in Figma — Udemy",
  "UI/UX Design with AI — Engineer Sahab Education, 2025",
];

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const wrap = "mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Arrow that rolls out/in on hover and keyboard focus of the parent `group`. */
function RollArrow({ down = false }: { down?: boolean }) {
  const Icon = down ? ArrowDown : ArrowUpRight;
  const out = down
    ? "group-hover:translate-y-full group-focus-visible:translate-y-full"
    : "group-hover:translate-x-full group-hover:-translate-y-full group-focus-visible:translate-x-full group-focus-visible:-translate-y-full";
  const inn = down
    ? "-translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0"
    : "-translate-x-full translate-y-full group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0";
  return (
    <span aria-hidden className="relative inline-block h-4 w-4 shrink-0 overflow-hidden">
      <Icon className={`absolute inset-0 h-4 w-4 transition-transform duration-300 ease-out ${out}`} />
      <Icon className={`absolute inset-0 h-4 w-4 transition-transform duration-300 ease-out ${inn}`} />
    </span>
  );
}

function Portfolio() {
  return (
    <div className="min-h-screen bg-background font-sans text-[16px] leading-[1.55] text-foreground sm:text-[17px]">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Decisions />
        <About />
      </main>
      <Contact />
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const link = `inline-flex min-h-11 items-center px-3 text-sm transition-colors hover:text-primary ${focus}`;
  return (
    <header className="sticky top-0 z-50 border-b border-foreground bg-background">
      <div className={`${wrap} grid h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-4`}>
        <a href="#top" className={`min-w-0 truncate text-sm font-bold uppercase tracking-[0.08em] ${focus}`}>
          Bhupendra Rajput
        </a>
        <nav aria-label="Primary" className="hidden items-center md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className={link}>
              {n.label}
            </a>
          ))}
          <a
            href={cvAsset.url}
            download="Bhupendra_Rajput_CV.pdf"
            className={`group ml-3 inline-flex min-h-11 items-center gap-2 border border-foreground px-4 text-sm font-medium transition-colors hover:bg-foreground hover:text-background ${focus}`}
          >
            Resume <RollArrow down />
          </a>
        </nav>
        <button
          ref={btnRef}
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center border border-foreground md:hidden ${focus}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div id="mobile-menu" ref={menuRef} className="border-t border-foreground bg-background md:hidden">
          <nav aria-label="Mobile" className={`${wrap} flex flex-col py-3`}>
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center border-b border-border text-2xl font-bold tracking-tight ${focus}`}
              >
                {n.label}
              </a>
            ))}
            <a
              href={cvAsset.url}
              download="Bhupendra_Rajput_CV.pdf"
              onClick={() => setOpen(false)}
              className={`flex min-h-12 items-center gap-2 text-2xl font-bold tracking-tight ${focus}`}
            >
              Resume <ArrowDown className="h-5 w-5" aria-hidden />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const thumb = PROJECTS[0];
  return (
    <section id="top" aria-labelledby="hero-name" className="border-b border-foreground">
      <div className={`${wrap} grid gap-8 py-8 sm:py-10 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-10 lg:py-12`}>
        <div className="flex min-w-0 flex-col [container-type:inline-size]">
          <p className="rise flex items-center justify-between border-b border-foreground pb-2 text-xs uppercase tracking-[0.14em]">
            <span>UX/UI Product Designer</span>
            <span className="text-muted-foreground">Portfolio · 2026</span>
          </p>
          <h1
            id="hero-name"
            className="rise mt-5 font-bold uppercase leading-[0.86] tracking-[-0.045em] text-[15.5cqw] [animation-delay:80ms]"
          >
            <span className="block">Bhupendra</span>
            <span className="block">
              Rajput<span className="text-primary">.</span>
            </span>
          </h1>
          <div className="rise mt-8 grid gap-6 [animation-delay:160ms] sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-8">
            <p className="max-w-[36ch] text-lg leading-snug sm:text-xl">
              I design fintech, AI and mobile products — and the design systems that keep them consistent.
            </p>
            <dl className="grid gap-3 border-t border-foreground pt-3 text-sm sm:border-t-0 sm:border-l sm:pl-5 sm:pt-0">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Now</dt>
                <dd>Product Design Intern, Pixster Studio</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Location</dt>
                <dd>Open to relocating to Dubai</dd>
              </div>
            </dl>
          </div>
          <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:240ms]">
            <a
              href="#work"
              className={`group inline-flex min-h-12 items-center gap-3 bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-primary ${focus}`}
            >
              See selected work <RollArrow down />
            </a>
            <a
              href="#contact"
              className={`group inline-flex min-h-12 items-center gap-3 border border-foreground px-6 text-sm font-medium transition-colors hover:bg-foreground hover:text-background ${focus}`}
            >
              Contact <RollArrow />
            </a>
          </div>
          <ul aria-label="Daily tools" className="rise mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-10 text-xs uppercase tracking-[0.14em] text-muted-foreground [animation-delay:320ms]">
            {WORKFLOW.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div className="rise grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-4 [animation-delay:200ms] lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_auto]">
          <figure className="group relative min-w-0">
            <div className="aspect-[4/5] max-h-[620px] w-full overflow-hidden bg-muted lg:aspect-auto lg:h-full lg:min-h-[440px]">
              <img
                src={portrait.url}
                width={1142}
                height={1377}
                alt="Portrait of Bhupendra Rajput at his desk"
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_20%] grayscale transition-[filter,transform] duration-[1600ms] ease-out group-hover:scale-[1.02] group-hover:grayscale-0"
              />
            </div>
            <figcaption className="mt-2 flex justify-between text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <span>Fig. 01 — The designer</span>
              <span className="hidden sm:inline">Indore, India</span>
            </figcaption>
          </figure>
          <a
            href={`#work-${thumb.id}`}
            className={`group flex w-28 flex-col gap-2 self-end sm:w-40 lg:w-full lg:flex-row lg:items-center lg:gap-4 lg:border-t lg:border-foreground lg:pt-3 ${focus}`}
          >
            <span className="block aspect-[4/3] w-full overflow-hidden bg-foreground lg:w-28 lg:shrink-0">
              <img src={thumb.cover} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </span>
            <span className="min-w-0 text-xs leading-snug lg:text-sm">
              <span className="block uppercase tracking-[0.14em] text-muted-foreground">Featured · Concept</span>
              <span className="flex items-center gap-1 font-bold">
                {thumb.title} <RollArrow />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ n, k, title }: { n: string; k: string; title: string }) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 border-b border-foreground pb-3">
      <span className="text-xs tabular-nums text-muted-foreground">{n}</span>
      <p className="text-xs uppercase tracking-[0.14em]">{k}</p>
      <h2 className="col-span-2 mt-3 text-[clamp(32px,5vw,64px)] font-bold leading-[0.95] tracking-[-0.035em]">{title}</h2>
    </div>
  );
}

function ProjectLink({ p, dark = false }: { p: Project; dark?: boolean }) {
  return (
    <a
      href={p.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${p.title}: ${p.linkLabel} (opens in new tab)`}
      className={`group inline-flex min-h-11 items-center gap-2 border-b text-sm font-medium transition-colors ${dark ? "border-foreground hover:text-primary" : "border-foreground hover:text-primary"} ${focus}`}
    >
      {p.linkLabel} <RollArrow />
    </a>
  );
}

function ProjectFacts({ p }: { p: Project }) {
  return (
    <dl className="grid gap-3 text-sm">
      <div>
        <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Problem</dt>
        <dd className="mt-1">{p.problem}</dd>
      </div>
      <div>
        <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">My contribution</dt>
        <dd className="mt-1">{p.contribution}</dd>
      </div>
      {p.note && <p className="border-l-2 border-primary pl-3 text-muted-foreground">{p.note}</p>}
    </dl>
  );
}

function Work() {
  const [active, setActive] = useState(0);
  const cur = PROJECTS[active];
  return (
    <section id="work" aria-labelledby="work-title" className="py-14 sm:py-20">
      <div className={wrap}>
        <div id="work-title">
          <SectionHead n="02" k="Selected work" title="Four projects, two live" />
        </div>

        {/* Desktop/tablet: index + stable preview */}
        <div className="mt-8 hidden gap-10 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <ol aria-label="Project index" className="border-t border-foreground">
            {PROJECTS.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.id} id={`work-${p.id}`} className="border-b border-foreground">
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls="work-preview"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`grid w-full grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-2 py-5 text-left transition-colors ${focus} ${on ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    <span className={`text-xs tabular-nums ${on ? "text-primary" : ""}`}>{p.n}</span>
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-[clamp(26px,3.2vw,44px)] font-bold leading-none tracking-[-0.03em]">{p.title}</span>
                      <span aria-hidden className={`h-2 w-2 shrink-0 bg-primary transition-opacity duration-200 ${on ? "opacity-100" : "opacity-0"}`} />
                    </span>
                    <span className="col-start-2 mt-2 text-xs uppercase tracking-[0.12em]">
                      {p.status} · {p.tag}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div id="work-preview" aria-live="polite" className="min-w-0 self-start md:sticky md:top-20">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
              {PROJECTS.map((p, i) => (
                <img
                  key={p.id}
                  src={p.cover}
                  width={p.w}
                  height={p.h}
                  alt={i === active ? `${p.title} project artwork` : ""}
                  aria-hidden={i !== active}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
              <div className="min-h-[11rem] min-w-0">
                <p className="mb-3 text-xs uppercase tracking-[0.14em]">
                  <span className="text-primary">{cur.n}</span> — {cur.title} · {cur.status}
                </p>
                <ProjectFacts p={cur} />
              </div>
              <ProjectLink p={cur} />
            </div>
          </div>
        </div>

        {/* Mobile: stacked, nothing hover-dependent */}
        <ol className="mt-6 grid gap-12 md:hidden">
          {PROJECTS.map((p) => (
            <li key={p.id} id={`m-work-${p.id}`} className="border-t border-foreground pt-4">
              <p className="flex items-baseline gap-3">
                <span className="text-xs tabular-nums text-primary">{p.n}</span>
                <span className="text-3xl font-bold tracking-[-0.03em]">{p.title}</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                {p.status} · {p.tag}
              </p>
              <div className="mt-4 aspect-[4/3] overflow-hidden bg-muted">
                <img src={p.cover} width={p.w} height={p.h} alt={`${p.title} project artwork`} loading="lazy" className="h-full w-full object-contain" />
              </div>
              <div className="mt-4">
                <ProjectFacts p={p} />
              </div>
              <div className="mt-3">
                <ProjectLink p={p} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Decisions() {
  return (
    <section aria-labelledby="decisions-title" className="border-t border-foreground py-14 sm:py-20">
      <div className={wrap}>
        <div id="decisions-title">
          <SectionHead n="03" k="Decisions" title="The thinking behind the work" />
        </div>
        <ol className="mt-2">
          {DECISIONS.map((d, i) => (
            <li
              key={d.project}
              className="grid gap-2 border-b border-border py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,5fr)] md:gap-8"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                <span className="tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span> · {d.project}
              </p>
              <h3 className="text-2xl font-bold leading-tight tracking-[-0.02em]">{d.title}</h3>
              <p className="text-muted-foreground">{d.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-foreground py-14 sm:py-20">
      <div className={wrap}>
        <div id="about-title">
          <SectionHead n="04" k="About & experience" title="Clear over clever" />
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="text-lg leading-snug">
              I'm Bhupendra, a UX/UI product designer. At Averybit I designed the live homepages for LUCA Plus and
              PropFlo AI; at Pixster Studio I design mobile onboarding and core journeys. OneTap and SkillNest are my
              own concepts on payment trust and marketplace discovery.
            </p>
            <dl className="mt-8 border-t border-foreground text-sm">
              <div className="border-b border-border py-3">
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Education</dt>
                <dd className="mt-1">B.Tech Computer Science, Malwa Institute of Science & Technology, Indore · 2021–2026</dd>
              </div>
              {SKILLS.map((s) => (
                <div key={s.t} className="border-b border-border py-3">
                  <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{s.t}</dt>
                  <dd className="mt-1">{s.v}</dd>
                </div>
              ))}
            </dl>
            <details className="group border-b border-border text-sm">
              <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between text-xs uppercase tracking-[0.14em] ${focus}`}>
                Certifications ({CERTS.length})
                <span aria-hidden className="text-lg transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <ul className="pb-3">
                {CERTS.map((c) => (
                  <li key={c} className="py-1">
                    {c}
                  </li>
                ))}
              </ul>
            </details>
          </div>

          <ol aria-label="Experience" className="min-w-0 border-t border-foreground">
            {EXPERIENCE.map((e) => (
              <li key={e.org} className="grid gap-2 border-b border-foreground py-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
                <p className="text-xs uppercase tracking-[0.12em] tabular-nums text-muted-foreground">{e.dates}</p>
                <div className="min-w-0">
                  <h3 className="text-xl font-bold tracking-[-0.02em]">{e.role}</h3>
                  <p className="text-muted-foreground">{e.org}</p>
                  <ul className="mt-3 grid gap-1.5 text-[15px]">
                    {e.points.map((pt) => (
                      <li key={pt} className="grid grid-cols-[1rem_minmax(0,1fr)]">
                        <span aria-hidden className="text-primary">–</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState("ok");
    } catch {
      setState("fail");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 3000);
  };
  const ifocus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background";
  const pill = `group inline-flex min-h-11 items-center gap-2 border border-background/40 px-4 text-sm font-medium transition-colors hover:border-background hover:bg-background hover:text-foreground ${ifocus}`;
  return (
    <footer id="contact" aria-labelledby="contact-title" className="bg-foreground text-background">
      <div className={`${wrap} py-16 sm:py-24`}>
        <p className="flex justify-between border-b border-background/40 pb-3 text-xs uppercase tracking-[0.14em]">
          <span>05 · Contact</span>
          <span className="text-background/70">Open to roles</span>
        </p>
        <h2 id="contact-title" className="mt-8 text-[clamp(44px,9vw,140px)] font-bold leading-[0.88] tracking-[-0.045em]">
          Let's make it <span className="text-inverse-accent">clear.</span>
        </h2>
        <a
          href={`mailto:${EMAIL}`}
          className={`group mt-10 inline-flex max-w-full items-center gap-3 break-all border-b border-background text-[clamp(20px,3vw,36px)] font-bold tracking-[-0.02em] ${ifocus}`}
        >
          {EMAIL} <RollArrow />
        </a>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={copy} className={pill}>
            {state === "ok" ? "Copied" : "Copy email"}
          </button>
          <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in new tab)" className={pill}>
            LinkedIn <RollArrow />
          </a>
          <a href={BEHANCE} target="_blank" rel="noreferrer" aria-label="Behance (opens in new tab)" className={pill}>
            Behance <RollArrow />
          </a>
          <a href={cvAsset.url} download="Bhupendra_Rajput_CV.pdf" className={pill}>
            Resume <RollArrow down />
          </a>
          <p role="status" className="text-sm text-background/80">
            {state === "ok" && "Email copied to clipboard."}
            {state === "fail" && "Couldn't copy — the address is shown above."}
          </p>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-background/40 pt-5 text-xs uppercase tracking-[0.14em] text-background/70">
          <span>© {new Date().getFullYear()} Bhupendra Rajput</span>
          <a href="#top" className={`inline-flex min-h-11 items-center gap-2 hover:text-background ${ifocus}`}>
            Back to top <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
