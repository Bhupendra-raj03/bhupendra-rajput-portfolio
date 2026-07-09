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
  caseHref?: string;
  caseLabel?: string;
};

const LUCA: Project = {
  id: "luca", title: "LUCA Plus", tag: "Fintech · B2B Payments", kind: "Live",
  year: "2025", location: "Melbourne, AU",
  headline:
    "Rebuilt the homepage of an e-invoicing platform around one buyer question: will this survive my finance team's audit?",
  outcome: "Clearer funnel, stronger demo intent",
  cover: lucaCover.url,
  href: "https://www.lucaplus.com/", hrefLabel: "Visit live site",
  caseHref: "/case/luca-plus",
  caseLabel: "Read case study",
};
const PROPFLO: Project = {
  id: "propflo", title: "PropFlo AI", tag: "AI · Real-estate CRM", kind: "Live",
  year: "2025", location: "India",
  headline:
    "Simplifying enterprise software and organizing complexity.",
  outcome: "Simpler story, qualified demos",
  cover: propflopCover.url,
  href: "https://www.propflo.ai/", hrefLabel: "Visit live site",
  caseHref: "/case/propflo",
  caseLabel: "Read case study",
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

const PROJECT_META: Record<string, { role: string; sector: string }> = {
  luca: { role: "Homepage & IA", sector: "Fintech · B2B" },
  propflo: { role: "Product marketing UX", sector: "AI · Real-estate" },
  onetap: { role: "End-to-end concept", sector: "Fintech · UPI" },
  skillnest: { role: "End-to-end concept", sector: "Marketplace · Booking" },
};

/* ==================== ROOT ==================== */
function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground grain-overlay">
      <ScrollProgress />
      <CustomCursor />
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

/* ---------------- Custom cursor (desktop only) ---------------- */
function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    const onChange = () => setEnabled(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let rx = window.innerWidth / 2;
    let ry = window.innerHeight / 2;
    let tx = rx;
    let ty = ry;
    let raf = 0;

    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }
      const el = e.target as HTMLElement | null;
      const interactive = el?.closest("a,button,[role='button']") as HTMLElement | null;
      setHovering(!!interactive);
      const withLabel = el?.closest("[data-cursor]") as HTMLElement | null;
      setLabel(withLabel?.getAttribute("data-cursor") ?? "✦ UX / Product");
    };
    const loop = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(18px, 18px)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] h-1.5 w-1.5 rounded-full bg-foreground mix-blend-difference"
      />
      <div
        ref={ringRef}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[70] rounded-full border border-foreground mix-blend-difference transition-[width,height,opacity] duration-200 ease-out ${
          label ? "h-16 w-16 opacity-100" : hovering ? "h-12 w-12 opacity-100" : "h-8 w-8 opacity-70"
        }`}
      />
      <div
        ref={labelRef}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[71] whitespace-nowrap rounded-full bg-foreground px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-background shadow-lg transition-opacity duration-200 ${
          label ? "opacity-100" : "opacity-0"
        }`}
      >
        {label ?? ""}
      </div>
    </>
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
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-2.5 text-sm font-semibold">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inset-0 animate-pulse-glow rounded-full bg-emerald-500/60 shrink-0" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="truncate font-display tracking-tight">Bhupendra Rajput</span>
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
          href={cvAsset.url}
          download="Bhupendra_Rajput_Product_Designer.pdf"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-foreground px-3.5 py-2 text-sm font-medium text-background transition-transform hover:-translate-y-0.5 sm:px-4"
        >
          Resume Now <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}

/* ==================== 01 · HERO (unified editorial composition) ==================== */
function Hero() {
  return (
    <section id="top" data-cursor="✦ Hello" className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* Byline strip */}
        <div className="flex items-center justify-between border-b border-border/60 pb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">
          <span>Product Designer</span>
          <span className="hidden sm:inline">Fintech · AI · SaaS</span>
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
            <div className="mt-10 grid gap-6 border-t border-border/60 pt-8 sm:mt-14 sm:grid-cols-2 sm:gap-10 sm:pt-10">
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

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                See the work <ArrowRight className="h-4 w-4" />
              </a>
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
    <section id="work" data-cursor="Selected work" className="relative border-t border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <header className="mb-10 flex items-end justify-between gap-6 border-b border-border/60 pb-5 sm:mb-14">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">02 / Selected work</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Real client work.{" "}
              <em className="not-italic text-muted-foreground">Plus the case studies behind the thinking.</em>
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm text-muted-foreground sm:block">
            Two live products I've shipped for clients, and two self-initiated case studies that show how I think end-to-end.
          </p>
        </header>

        {/* Row 1 — Real, live products */}
        <div className="mb-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/5 px-2.5 py-1 text-emerald-700 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Real products · Live
          </span>
          <span className="hidden sm:inline">Shipped for clients</span>
        </div>
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          <WorkCard p={LUCA} />
          <WorkCard p={PROPFLO} />
        </div>

        <div className="my-12 h-px bg-border/60 sm:my-16" />

        {/* Row 2 — Concept projects */}
        <div className="mb-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/5 px-2.5 py-1 text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Concept projects · Self-initiated
          </span>
          <span className="hidden sm:inline">How I think end-to-end</span>
        </div>
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          <WorkCard p={ONETAP} />
          <WorkCard p={SKILLNEST} />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-8 sm:mt-14 sm:flex-row sm:items-center">
          <p className="max-w-md text-sm text-muted-foreground">
            More explorations, process shots, and archived case studies live on Behance.
          </p>
          <a
            href={BEHANCE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            See more on Behance <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Work card (unified for both categories) ---------------- */
function WorkCard({ p }: { p: Project }) {
  const meta = PROJECT_META[p.id] ?? { role: "—", sector: "—" };
  const chips = [p.kind, ...meta.sector.split(" · "), meta.role.split(" ")[0]].slice(0, 4);
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-surface transition-all hover:-translate-y-1 hover:shadow-xl"
    >
      <a
        href={p.caseHref ?? p.href}
        target={p.caseHref ? "_self" : "_blank"}
        rel="noopener noreferrer"
        data-cursor={p.caseLabel ?? p.hrefLabel}
        className="relative block overflow-hidden bg-muted"
      >
        <div className="aspect-[16/11] w-full">
          <img
            src={p.cover}
            alt={`${p.title} — ${p.tag}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <span
          className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur ${
            p.kind === "Live"
              ? "bg-background/90 text-emerald-700 dark:text-emerald-400"
              : "bg-background/90 text-foreground"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${p.kind === "Live" ? "bg-emerald-500" : "bg-accent"}`} />
          {p.kind === "Live" ? "Real · Live" : "Concept"}
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground backdrop-blur">
          {p.title}
        </span>
      </a>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
            {p.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {p.headline}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <span
              key={c}
              className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
            >
              {c}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
          {p.caseHref ? (
            <a
              href={p.caseHref}
              className="inline-flex items-center gap-1.5 border-b border-foreground/30 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              {p.caseLabel ?? "Read case study"} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border-b border-foreground/30 pb-0.5 text-sm font-medium text-foreground transition-colors hover:border-foreground"
            >
              View on Behance <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {p.caseHref && (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {p.hrefLabel} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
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
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium text-foreground transition-colors hover:border-foreground"
      >
        {p.hrefLabel} <ArrowUpRight className="h-4 w-4" />
      </a>
      {p.caseHref && (
        <a
          href={p.caseHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-sm font-medium text-muted-foreground transition-colors hover:border-muted-foreground/40 hover:text-foreground"
        >
          {p.caseLabel ?? "Case study"} <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

/* Unified editorial spread — used for every project so the four cards align
   on the same rhythm. `reverse` flips image/text sides on desktop. */
function ProjectSpread({
  p, index, reverse = false, last = false,
}: { p: Project; index: number; reverse?: boolean; last?: boolean }) {
  const meta = PROJECT_META[p.id] ?? { role: "—", sector: "—" };
  return (
    <article
      className={`grid gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20 ${
        last ? "" : "border-b border-border/60"
      }`}
    >
      <a
        href={p.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${p.title} — ${p.hrefLabel}`}
        data-cursor={p.hrefLabel}
        className={`group relative block overflow-hidden rounded-sm bg-muted lg:col-span-7 ${
          reverse ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="aspect-[16/11] w-full">
          <img
            src={p.cover}
            alt={`${p.title} — ${p.tag}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </a>

      <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
        <div className="flex items-center gap-3">
          <span className="font-display text-5xl font-semibold text-muted-foreground/40">
            {String(index).padStart(2, "0")}
          </span>
          <ProjectChip p={p} />
        </div>
        <h3 className="mt-3 font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
          {p.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {p.headline}
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-border/60 pt-5 text-sm">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Role</dt>
            <dd className="mt-1 text-foreground">{meta.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Sector</dt>
            <dd className="mt-1 text-foreground">{meta.sector}</dd>
          </div>
          <div className="col-span-2">
            <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Outcome</dt>
            <dd className="mt-1 text-foreground">{p.outcome}</dd>
          </div>
        </dl>
        <div className="mt-6"><ProjectCTA p={p} /></div>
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
    <section id="thinking" data-cursor="How I think" className="relative border-t border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-border/60 pb-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">03 / Process</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              How I solve <em className="not-italic text-muted-foreground">product problems.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Seven stages. Tap any stage to see how I work through it.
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
                      <div className="pb-8 pl-8 pr-2 sm:pl-16">
                        <p className="max-w-3xl text-lg leading-snug text-foreground sm:text-xl">
                          {s.note}
                        </p>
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
  mistake: string; discovered: string; changed: string; lesson: string; href: string;
}> = [
  {
    id: "onetap", project: "OneTap", sector: "UPI · Concept",
    mistake:
      "I designed payments around successful transactions and overlooked what users experience when things go wrong.",
    discovered:
      "During research, users weren't anxious about paying money — they were anxious about uncertainty. Pending states, failed payments, and vague refund timelines created far more stress than the payment flow itself. Users repeatedly reopened apps just to confirm whether money had actually been transferred.",
    changed:
      "I stopped treating confirmation screens and error states as edge cases. They became part of the core experience. Every important state should clearly explain what happened, what will happen next, and what the user should do.",
    lesson: "Trust isn't created after a successful payment. It's created when something goes wrong.",
    href: ONETAP.href,
  },
  {
    id: "luca", project: "LUCA Plus", sector: "Fintech",
    mistake: "I tried to explain every feature of the platform on the homepage.",
    discovered:
      "Business users don't arrive to study a product. They arrive with one question: \"Can this solve my problem?\" Adding more sections didn't increase clarity. It buried the value proposition.",
    changed:
      "I now design homepages like product pitches. The first screen should communicate value immediately, while supporting details belong deeper in the experience.",
    lesson: "A homepage should sell the next click, not explain the entire product.",
    href: LUCA.href,
  },
  {
    id: "propflo", project: "PropFlo AI", sector: "AI · CRM",
    mistake:
      "Initially, I described the AI using marketing language instead of demonstrating its value.",
    discovered:
      "Users don't trust phrases like AI-powered, intelligent, or smart. They trust tangible outcomes. Real dashboards, workflows, automation examples, and product screenshots build credibility far more effectively than promotional copy.",
    changed:
      "Now I design AI products by showing evidence before making claims. Demonstration builds confidence better than description.",
    lesson: "Show intelligence. Don't describe it.",
    href: PROPFLO.href,
  },
  {
    id: "skillnest", project: "SkillNest", sector: "Marketplace",
    mistake:
      "My first solution focused on giving users every possible filter and option.",
    discovered:
      "Research showed the real problem wasn't a lack of filters. People struggled because discovery felt overwhelming. They wanted relevant recommendations, trusted trainers, reminders, and a booking flow that reduced decision fatigue — not more controls.",
    changed:
      "I stopped equating flexibility with better UX. Instead of designing for every possibility, I began designing for confident decision-making through progressive disclosure, personalization, and trust signals.",
    lesson: "Good UX doesn't show every option. It helps users reach the right one with confidence.",
    href: SKILLNEST.href,
  },
];

function Lessons() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="lessons" className="relative border-t border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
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

        <ul className="divide-y divide-border/60 border-y border-border/60">
          {LESSONS.map((l, i) => {
            const isOpen = open === l.id;
            return (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : l.id)}
                  className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-5 text-left transition-colors hover:bg-muted/40 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.4fr)_auto] sm:gap-8 sm:py-6"
                  aria-expanded={isOpen}
                >
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                      {l.project}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      {l.sector}
                    </p>
                  </div>
                  <p
                    className="hidden text-base leading-snug text-foreground sm:block"
                    style={{ fontFamily: "'Instrument Serif', serif", fontSize: "1.35rem" }}
                  >
                    "{l.lesson}"
                  </p>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-foreground">
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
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
                      <div className="grid gap-8 pb-10 pt-2 sm:grid-cols-12 sm:gap-10 sm:pl-12">
                        {/* Lesson pull-quote (mobile only, since desktop shows it in the row) */}
                        <p
                          className="text-foreground sm:hidden"
                          style={{ fontFamily: "'Instrument Serif', serif", fontSize: "1.6rem", lineHeight: 1.15 }}
                        >
                          "{l.lesson}"
                        </p>

                        <LessonBlock label="Mistake" body={l.mistake} className="sm:col-span-4" />
                        <LessonBlock label="What I discovered" body={l.discovered} className="sm:col-span-4" />
                        <LessonBlock label="How my thinking changed" body={l.changed} className="sm:col-span-4" />

                        <div className="sm:col-span-12">
                          <div className="mt-2 border-t border-border/60 pt-5">
                            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                              Lesson
                            </p>
                            <p
                              className="mt-2 max-w-3xl text-foreground"
                              style={{ fontFamily: "'Instrument Serif', serif", fontSize: "1.75rem", lineHeight: 1.2 }}
                            >
                              "{l.lesson}"
                            </p>
                            <a
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-5 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium text-foreground transition-colors hover:border-foreground"
                            >
                              See the project <ArrowUpRight className="h-4 w-4" />
                            </a>
                          </div>
                        </div>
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

function LessonBlock({
  label, body, className = "",
}: { label: string; body: string; className?: string }) {
  return (
    <div className={className}>
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-base leading-relaxed text-muted-foreground">{body}</p>
    </div>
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
    <section id="contact" data-cursor="Let's talk" className="relative border-t border-border/60 py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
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
