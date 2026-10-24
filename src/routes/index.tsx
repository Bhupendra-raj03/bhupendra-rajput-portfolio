import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown, Mail, Linkedin, Copy, Check, Menu, X } from "lucide-react";

import onetapCover from "@/assets/onetap-cover.png.asset.json";
import skillnestCover from "@/assets/skillnest-cover.png.asset.json";
import storyboard from "@/assets/storyboard.png.asset.json";
import cvAsset from "@/assets/Bhupendra_Rajput_CV.pdf.asset.json";

const SITE = "https://bhupendra-rajput-portfolio.lovable.app/";
const TITLE = "Bhupendra Rajput — UX/UI Product Designer";
const DESC =
  "UX/UI product designer for fintech and AI products, design systems and Figma. Concept case studies: OneTap and SkillNest.";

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
      { rel: "preload", as: "image", href: storyboard.url },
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

const PROJECTS = [
  {
    id: "onetap",
    title: "OneTap",
    tag: "Fintech · UPI",
    summary:
      "A payment-first UPI concept that designs processing, success and failure states, refund tracking, contextual recovery and receipt sharing as core screens — aiming for clarity and trust when a payment is uncertain.",
    role: "Self-initiated concept · Information hierarchy, progressive disclosure",
    cover: onetapCover.url,
    href: "https://www.behance.net/gallery/243931823/One-Tap-Payment-First-UPI-Experience",
  },
  {
    id: "skillnest",
    title: "SkillNest",
    tag: "Marketplace · Booking",
    summary:
      "A workshop-booking concept covering discovery, trainer evaluation and booking/payment structure — with map discovery, filters, trainer profiles and reviews, saved workshops and reminders.",
    role: "Self-initiated concept · Information architecture, booking flow",
    cover: skillnestCover.url,
    href: "https://www.behance.net/gallery/249173749/SkillNest-Workshop-Booking-App-Remake",
  },
];

const EXPERIENCE = [
  {
    role: "Product Design Intern",
    org: "Pixster Studio",
    place: "Ahmedabad",
    dates: "Aug 2026 – Present",
    points: [
      "Design end-to-end mobile onboarding, feature discovery and core journeys for iOS and Android, working with PMs and engineers in sprint cycles.",
      "Ran competitor analysis and presented revised onboarding proposals covering value communication, permissions and setup guidance.",
      "Introduced dark-mode Figma variables as a reusable theming foundation on my own initiative.",
      "Build interactive and AI-assisted coded prototypes to communicate flows and animation, previewed in Xcode.",
    ],
  },
  {
    role: "UI/UX Design Intern",
    org: "Averybit Solution Pvt Ltd",
    place: "Indore",
    dates: "Feb 2026 – Apr 2026",
    points: [
      "Designed the complete homepages for LUCA Plus and PropFlo AI, both implemented in production.",
      "Proposed a banking-adjacent mobile experience for LUCA Plus — onboarding, account creation, dashboard, invoices and cash-flow analytics — structured for handoff. This was a proposal, separate from the live homepage.",
    ],
  },
  {
    role: "UI/UX Design Training & Internship",
    org: "Engineer Sahab Education",
    place: "Indore",
    dates: "May 2025 – Nov 2025",
    points: [
      "Created user flows, wireframes and high-fidelity prototypes for AI learning concepts, aimed at reducing cognitive load.",
    ],
  },
];

const SKILLS = [
  {
    t: "Design",
    items: ["Journey mapping", "Information architecture", "Wireframes", "Usability testing", "Interaction design", "Responsive & mobile UI"],
  },
  {
    t: "Figma",
    items: ["Components & variants", "Variables", "Auto Layout", "Dark mode", "Prototyping & handoff"],
  },
  {
    t: "Tools",
    items: ["Figma", "Illustrator", "Photoshop", "ChatGPT", "Claude Code", "Mobbin", "MCP-connected workflows", "Xcode (prototype preview)"],
  },
];

const EDUCATION = "B.Tech Computer Science · Malwa Institute of Science & Technology, Indore · 2021–2026";
const CERTS = [
  "Figma UI/UX Design — Udemy",
  "Mobile App Design in Figma — Udemy",
  "UI/UX Design with AI — Engineer Sahab Education, 2025",
];

const LESSONS = [
  {
    project: "OneTap",
    decision: "Designed pending, failed and refund states as core screens.",
    context: "I first assumed payments were mainly about speed; uncertainty turned out to matter more.",
    learning: "Trust is built in moments of uncertainty, not only in success.",
  },
  {
    project: "SkillNest",
    decision: "Replaced a wall of filters with guided, relevant choices.",
    context: "Adding every filter made discovery feel heavier, not easier.",
    learning: "Good UX helps people choose confidently instead of showing every option.",
  },
  {
    project: "LUCA Plus",
    decision: "Led the homepage with one clear value message before features.",
    context: "My first draft tried to explain every feature at once.",
    learning: "A homepage should create understanding before it explains details.",
  },
];

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const wrap = "mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12";

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans text-base leading-[1.6] sm:text-[17px]">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Experience />
        <About />
        <Lessons />
        <Contact />
      </main>
      <footer className={`${wrap} border-t border-border py-8 text-sm text-muted-foreground`}>
        © {new Date().getFullYear()} Bhupendra Rajput
      </footer>
    </div>
  );
}

function ResumeLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={cvAsset.url}
      download="Bhupendra_Rajput_CV.pdf"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
    >
      Resume <ArrowDown className="h-4 w-4" aria-hidden />
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <header className="sticky top-0 z-50 h-16 border-b border-border bg-background/90 backdrop-blur">
      <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
        <a href="#top" className="min-w-0 truncate font-display text-lg font-semibold">
          Bhupendra Rajput
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="inline-flex min-h-11 items-center rounded-xl px-4 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
          <ResumeLink className="ml-2 bg-foreground text-background" />
        </nav>
        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-b border-border bg-background md:hidden">
          <div className={`${wrap} flex flex-col gap-1 py-4`}>
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 text-base hover:bg-muted"
              >
                {n.label}
              </a>
            ))}
            <ResumeLink className="mt-2 bg-foreground text-background" />
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="paper-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className={`${wrap} relative grid items-center gap-10 py-12 lg:min-h-[calc(100vh-64px)] lg:max-h-[836px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:py-10`}>
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted-foreground">Bhupendra Rajput</p>
          <h1 className="mt-3 font-display font-semibold leading-[1.02] tracking-tight text-[clamp(40px,5vw,72px)]">
            Product <span className="text-primary">Designer</span>
          </h1>
          <p className="mt-6 max-w-[38ch] text-muted-foreground">
            UX/UI product designer for fintech and AI products, working in Figma with design
            systems at the core. Open to relocating to Dubai.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              View work <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <ResumeLink className="border border-border bg-card" />
          </div>
          <p className="handnote mt-8 text-xl text-muted-foreground">↳ a little bit about my desk</p>
        </div>
        <figure className="min-w-0">
          <div className="float-soft rounded-[20px] border border-border bg-card p-3 shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--foreground)_35%,transparent)] sm:p-5">
            <img
              src={storyboard.url}
              width={1920}
              height={757}
              alt="Pixel-art illustration of Bhupendra standing beside a sports car, surrounded by stickers of things he likes: anime, music, coffee, film and design."
              className="h-auto w-full object-contain"
              fetchPriority="high"
            />
          </div>
          <figcaption className="handnote mt-3 text-right text-lg text-muted-foreground">
            storyboard — the things that keep me curious
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function SectionHead({ k, title, sub }: { k: string; title: string; sub?: string }) {
  return (
    <div className="mb-6 sm:mb-8">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">{k}</p>
      <h2 className="mt-2 font-display text-[32px] font-semibold leading-tight sm:text-[44px]">{title}</h2>
      {sub && <p className="mt-3 max-w-[60ch] text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="py-12 sm:py-20">
      <div className={wrap}>
        <SectionHead
          k="Selected work"
          title="Concept case studies"
          sub="Two self-initiated projects that show how I think end to end. Both are concepts, not shipped products."
        />
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {PROJECTS.map((p) => (
            <article
              key={p.id}
              className="group flex flex-col rounded-[20px] border border-border bg-card p-5 transition-transform duration-200 hover:-translate-y-[3px] sm:p-6"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted">
                <img src={p.cover} alt={`${p.title} cover`} loading="lazy" className="h-full w-full object-contain" />
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Concept</span>
                <span className="text-xs text-muted-foreground">{p.tag}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.summary}</p>
              <p className="mt-3 text-sm text-muted-foreground">{p.role}</p>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-xl border border-border px-4 text-sm font-medium transition-colors duration-200 hover:bg-muted"
              >
                Read case study on Behance <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="border-t border-border py-12 sm:py-20">
      <div className={wrap}>
        <SectionHead k="Experience" title="Where I've worked" />
        <ol className="space-y-4 sm:space-y-6">
          {EXPERIENCE.map((e) => (
            <li
              key={e.org}
              className="grid gap-3 rounded-[20px] border border-border bg-card p-5 sm:p-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-8"
            >
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold">{e.role}</h3>
                <p className="mt-1">{e.org}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {e.place} · {e.dates}
                </p>
              </div>
              <ul className="min-w-0 list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-border py-12 sm:py-20">
      <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12`}>
        <div>
          <SectionHead k="About" title="Clear over clever" />
          <p className="text-muted-foreground">
            I'm Bhupendra, a UX/UI product designer. At Averybit I designed the live homepages for LUCA Plus,
            a B2B e-invoicing platform, and PropFlo AI, a real-estate CRM. I now design mobile onboarding and
            core journeys at Pixster Studio. OneTap and SkillNest are self-initiated concepts where I explore
            payment trust and marketplace discovery.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">{EDUCATION}</p>
          <div className="mt-6">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">Certifications</p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {CERTS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="grid gap-4 sm:gap-6">
          {SKILLS.map((s) => (
            <div key={s.t} className="rounded-[20px] border border-border bg-card p-5 sm:p-6">
              <h3 className="font-display text-xl font-semibold">{s.t}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="rounded-full bg-muted px-3 py-1 text-sm">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Lessons() {
  return (
    <section id="lessons" className="border-t border-border py-12 sm:py-20">
      <div className={wrap}>
        <SectionHead k="Lessons" title="What the projects taught me" />
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {LESSONS.map((l) => (
            <article key={l.project} className="flex flex-col rounded-[20px] border border-border bg-card p-5 sm:p-6">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">{l.project}</p>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="text-xs font-medium text-primary">Decision</dt>
                  <dd className="mt-1">{l.decision}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-primary">Context</dt>
                  <dd className="mt-1 text-muted-foreground">{l.context}</dd>
                </div>
              </dl>
              <p className="handnote mt-auto pt-6 text-xl leading-snug">“{l.learning}”</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — email stays visible */
    }
  };
  const btn =
    "inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium transition-colors duration-200 hover:bg-muted";
  return (
    <section id="contact" className="border-t border-border py-12 sm:py-20">
      <div className={wrap}>
        <div className="rounded-[20px] border border-border bg-card p-5 sm:p-10">
          <SectionHead k="Contact" title="Let's talk about your product" />
          <p className="break-all font-display text-xl sm:text-2xl">{EMAIL}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={copy} className={btn} aria-live="polite">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy email"}
            </button>
            <a href={`mailto:${EMAIL}`} className={`${btn} bg-primary text-primary-foreground hover:bg-primary/90`}>
              <Mail className="h-4 w-4" /> Send email
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className={btn}>
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href={BEHANCE} target="_blank" rel="noreferrer" className={btn}>
              Behance <ArrowUpRight className="h-4 w-4" />
            </a>
            <ResumeLink className="border border-border bg-card" />
          </div>
        </div>
      </div>
    </section>
  );
}
