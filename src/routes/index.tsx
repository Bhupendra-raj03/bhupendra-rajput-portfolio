import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Mail, Linkedin, ExternalLink, Download, MapPin } from "lucide-react";

import lucaPoster from "@/assets/luca-poster.png.asset.json";
import propflopCover from "@/assets/propflop-cover-v2.png.asset.json";
import onetapCover from "@/assets/onetap-cover.png.asset.json";
import skillnestCover from "@/assets/skillnest-cover.png.asset.json";
import bhupendraPortrait from "@/assets/bhupendra-portrait.png.asset.json";
import cvAsset from "@/assets/Bhupendra_Rajput_CV.pdf.asset.json";

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    links: [
      { rel: "canonical", href: "https://bhupendra-rajput-portfolio.lovable.app/" },
    ],
    meta: [
      { property: "og:url", content: "https://bhupendra-rajput-portfolio.lovable.app/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Bhupendra Rajput",
          jobTitle: "UI/UX Designer",
          description:
            "UI/UX designer focused on fintech, AI products, and design systems.",
          url: "https://bhupendra-rajput-portfolio.lovable.app/",
          knowsAbout: ["UI/UX Design", "Fintech UX", "AI Product Design", "Design Systems"],
          sameAs: ["https://www.linkedin.com/in/bhupendra-rajput"],
        }),
      },
    ],
  }),
});

/* ============================================================
   Palette (page-local, dark)
   ============================================================ */
const BG = "#0A0A0B";
const HERO_BG = "#3A1414"; // deep maroon like reference
const SURFACE = "#111114";
const BORDER = "rgba(255,255,255,0.08)";
const MUTED = "rgba(255,255,255,0.55)";
const AMBER = "#F5C97B";

/* ============================================================
   Data
   ============================================================ */
type Project = {
  id: string;
  cover: string;
  tags: string[];
  title: string;
  desc: string;
  metrics: { value: string; label: string }[];
  href: string;
};

const PROJECTS: Project[] = [
  {
    id: "luca",
    cover: lucaPoster.url,
    tags: ["FINTECH", "HOMEPAGE", "3 MIN READ"],
    title: "Turning a Complex Fintech Product Into a Clear Homepage",
    desc: "LUCA Plus helps businesses manage cash flow and supplier payments. I redesigned the homepage to communicate value in seconds, establish trust, and guide first-time visitors toward action without overwhelming them.",
    metrics: [
      { value: "Live", label: "Shipped to production" },
      { value: "1 Hero", label: "One promise, one story" },
    ],
    href: "https://www.lucaplus.com/",
  },
  {
    id: "propflo",
    cover: propflopCover.url,
    tags: ["REAL ESTATE CRM", "SAAS WEB", "4 MIN READ"],
    title: "Simplifying a Feature-Heavy CRM for First-Time Visitors",
    desc: "PropFlo AI is a real-estate CRM built for developers, sales teams, and channel partners. I structured the homepage around progressive disclosure, social proof, and clear conversion paths — turning a complex platform into an approachable product story.",
    metrics: [
      { value: "Live", label: "Real product website" },
      { value: "5 Pillars", label: "Structured content system" },
    ],
    href: "https://www.propflo.ai/",
  },
  {
    id: "onetap",
    cover: onetapCover.url,
    tags: ["FINTECH", "PAYMENTS UX", "5 MIN READ"],
    title: "Designing Trust Into Every Payment Moment",
    desc: "OneTap is a self-initiated payments concept exploring how micro-interactions, clarity, and honest failure states can make everyday transactions feel effortless without losing the confidence users need in a financial moment.",
    metrics: [
      { value: "25+", label: "High-fidelity screens" },
      { value: "12+", label: "Flow states mapped" },
    ],
    href: "https://www.behance.net/gallery/243931823/One-Tap-Payment-First-UPI-Experience",
  },
  {
    id: "skillnest",
    cover: skillnestCover.url,
    tags: ["MARKETPLACE", "MOBILE APP", "5 MIN READ"],
    title: "Rebuilding Workshop Discovery Around Real Intent",
    desc: "SkillNest is a concept mobile app for discovering and booking skill-based workshops. I rebuilt the information architecture around user intent — learn tonight, this weekend, a new skill — so discovery feels like a conversation, not a taxonomy.",
    metrics: [
      { value: "1 IA", label: "Rebuilt around intent" },
      { value: "Solo", label: "Research → UI → prototype" },
    ],
    href: "https://www.behance.net/gallery/249173749/SkillNest-Workshop-Booking-App-Remake",
  },
];

const SERVICES = [
  {
    title: "Product UX/UI",
    items: ["Homepage & landing experiences", "SaaS dashboards and CRM", "Fintech flows and payment UX", "Onboarding and activation"],
  },
  {
    title: "AI Product Design",
    items: ["Turning AI outputs into usable UI", "Prompt & control surfaces", "Trust and honest failure states", "Progressive disclosure patterns"],
  },
  {
    title: "Design Systems",
    items: ["Tokens, components, documentation", "Handoff-ready specs", "Reusable section systems for marketing", "Cross-team consistency"],
  },
  {
    title: "Research & Strategy",
    items: ["User interviews and synthesis", "Competitive audits", "Information architecture", "Turning research into interface decisions"],
  },
];

/* ============================================================
   Page
   ============================================================ */
function Portfolio() {
  return (
    <div style={{ background: BG, color: "#fff" }} className="min-h-screen overflow-x-hidden">
      <TopNav />
      <Hero />
      <Work />
      <Services />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

/* ============================================================
   Top nav — floating pill
   ============================================================ */
function TopNav() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-1.5rem)] max-w-[880px] -translate-x-1/2 sm:top-6">
      <nav
        className="flex items-center gap-2 rounded-full border px-2 py-2 backdrop-blur-xl sm:gap-3 sm:px-3"
        style={{
          borderColor: BORDER,
          background: "rgba(10,10,11,0.72)",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("home")}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold"
          style={{ background: AMBER, color: "#111" }}
          aria-label="Bhupendra Rajput — home"
        >
          BR
        </button>

        {/* Available for work */}
        <div className="hidden items-center gap-2 pl-1 pr-2 text-xs sm:flex" style={{ color: MUTED }}>
          <span className="relative grid place-items-center">
            <span className="absolute h-2.5 w-2.5 animate-ping rounded-full" style={{ background: "#22c55e", opacity: 0.6 }} />
            <span className="h-2 w-2 rounded-full" style={{ background: "#22c55e" }} />
          </span>
          Available for work
        </div>

        {/* Links */}
        <div className="ml-auto flex items-center gap-0.5 text-sm sm:gap-1">
          {[
            { l: "Home", id: "home" },
            { l: "Work", id: "work" },
            { l: "About", id: "about" },
            { l: "Contact", id: "contact" },
          ].map((n) => (
            <button
              key={n.id}
              onClick={() => scrollTo(n.id)}
              className="rounded-full px-2.5 py-1.5 text-[13px] transition hover:text-white sm:px-3"
              style={{ color: "rgba(255,255,255,0.75)" }}
            >
              {n.l}
            </button>
          ))}
        </div>

        {/* Resume CTA */}
        <a
          href={cvAsset.url}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1 hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition hover:brightness-110 sm:inline-flex"
          style={{ background: AMBER, color: "#111" }}
        >
          View Resume
          <ArrowUpRight size={14} strokeWidth={2.5} />
        </a>
      </nav>
    </header>
  );
}

/* ============================================================
   Hero — giant outlined name + portrait + tagline
   ============================================================ */
function Hero() {
  return (
    <section id="home" className="relative overflow-hidden" style={{ background: HERO_BG }}>
      {/* Ambient blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(245,201,123,0.35), transparent 60%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(0,0,0,0.6), transparent 65%)" }}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col items-center justify-center px-4 pb-16 pt-32 sm:px-8 sm:pt-40">
        {/* Giant outline word */}
        <h1
          aria-label="Bhupendra Rajput — UI/UX Designer"
          className="relative select-none text-center font-black leading-[0.85] tracking-tight"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3.5rem, 18vw, 18rem)",
            color: "transparent",
            WebkitTextStroke: "1px rgba(255,255,255,0.12)",
            letterSpacing: "-0.04em",
          }}
        >
          BHUPENDRA
        </h1>

        {/* Portrait floating over the name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[42%]"
        >
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-8 rounded-full blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(245,201,123,0.25), transparent 65%)" }}
            />
            <img
              src={bhupendraPortrait.url}
              alt="Portrait of Bhupendra Rajput"
              className="relative h-[220px] w-[220px] rounded-full object-cover object-top sm:h-[320px] sm:w-[320px] md:h-[420px] md:w-[420px]"
              style={{ boxShadow: "0 40px 100px -30px rgba(0,0,0,0.7)" }}
            />
          </div>
        </motion.div>

        {/* Tagline */}
        <p
          className="mt-6 text-center text-[11px] font-medium uppercase tracking-[0.35em] sm:text-sm"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          A UI / UX Designer &nbsp;·&nbsp; Fintech &amp; AI Products
        </p>

        {/* Fact strip */}
        <dl className="mt-10 grid w-full max-w-3xl grid-cols-2 gap-y-4 text-center text-xs sm:grid-cols-4 sm:text-sm">
          {[
            ["Experience", "1+ yr"],
            ["Previously", "Averybit"],
            ["Location", "India · Remote"],
            ["Status", "Open to roles"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="uppercase tracking-[0.18em]" style={{ color: "rgba(255,255,255,0.4)" }}>{k}</dt>
              <dd className="mt-1 font-medium text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ============================================================
   Work — project cards like the reference
   ============================================================ */
function Work() {
  return (
    <section id="work" className="relative py-24 sm:py-32" style={{ background: BG }}>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="mb-14 flex items-end justify-between gap-6">
          <h2
            className="font-black leading-[0.9] tracking-tight"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
          >
            Work
          </h2>
          <p className="max-w-md text-sm sm:text-base" style={{ color: MUTED }}>
            Selected projects across live products and self-initiated case studies. Each one solves a real problem for a real audience.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href="mailto:bhupendrarajput.design@gmail.com?subject=Full%20project%20list"
            className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition hover:bg-white/5"
            style={{ borderColor: BORDER, color: "#fff" }}
          >
            Ask for the full project list
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
      className="group block overflow-hidden rounded-3xl border transition hover:border-white/20"
      style={{ borderColor: BORDER, background: SURFACE }}
    >
      <div className="grid md:grid-cols-[1.15fr_1fr]">
        {/* Cover */}
        <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
          <img
            src={project.cover}
            alt={`${project.title} cover`}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          />
        </div>

        {/* Body */}
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:p-10">
          <div>
            <div className="flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: "rgba(255,255,255,0.55)" }}>
              {project.tags.map((t) => (
                <span key={t} className="rounded-full border px-2.5 py-1" style={{ borderColor: BORDER }}>
                  {t}
                </span>
              ))}
            </div>
            <h3
              className="mt-5 font-bold leading-[1.1]"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2.6vw, 2.25rem)" }}
            >
              {project.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed sm:text-[15px]" style={{ color: MUTED }}>
              {project.desc}
            </p>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-4 border-t pt-6" style={{ borderColor: BORDER }}>
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div
                  className="font-bold"
                  style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 2vw, 2rem)", color: AMBER }}
                >
                  {m.value}
                </div>
                <div className="mt-1 text-xs" style={{ color: MUTED }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: AMBER }}>
            View Project
            <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </motion.a>
  );
}

/* ============================================================
   Services — "What I can do for you"
   ============================================================ */
function Services() {
  return (
    <section className="relative py-24 sm:py-32" style={{ background: "#0E0E10" }}>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em]" style={{ color: MUTED }}>
          What I can do for you
        </p>
        <h2
          className="mt-4 max-w-3xl font-black leading-[1.02] tracking-tight"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 4rem)" }}
        >
          I design product experiences that turn complexity into clarity.
        </h2>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl border p-6" style={{ borderColor: BORDER, background: SURFACE }}>
              <h3 className="text-lg font-semibold text-white" style={{ fontFamily: "var(--font-display)" }}>
                {s.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm" style={{ color: MUTED }}>
                {s.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <span style={{ color: AMBER }}>—</span>
                    <span>{it}</span>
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

/* ============================================================
   About — intro + stat cards
   ============================================================ */
function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32" style={{ background: BG }}>
      <div className="mx-auto grid max-w-[1240px] gap-14 px-4 sm:px-8 md:grid-cols-[1fr_1.1fr]">
        <div>
          <img
            src={bhupendraPortrait.url}
            alt="Bhupendra Rajput"
            className="aspect-[4/5] w-full max-w-[440px] rounded-3xl object-cover"
            style={{ boxShadow: "0 40px 100px -30px rgba(0,0,0,0.6)" }}
          />
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em]" style={{ color: MUTED }}>
            About me
          </p>
          <h2
            className="mt-4 font-black leading-[1.02] tracking-tight"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            I'm Bhupendra Rajput — a UI/UX designer for fintech, AI, and SaaS.
          </h2>
          <p className="mt-6 text-base leading-relaxed sm:text-lg" style={{ color: MUTED }}>
            I ship product experiences that treat clarity as a feature. Previously at Averybit Solutions, I contributed homepage design for live client products including <span className="text-white">LUCA Plus</span> and <span className="text-white">PropFlo AI</span>. I care about the moment before a click — the sentence that removes doubt, the hierarchy that removes noise, the state that removes ambiguity.
          </p>
          <p className="mt-4 text-base leading-relaxed sm:text-lg" style={{ color: MUTED }}>
            Right now I'm exploring product design roles where thoughtful UX moves a metric someone actually cares about.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[
              ["1+", "Year of product design"],
              ["4", "Projects shipped & shared"],
              ["2", "Live products worked on"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-2xl border p-5" style={{ borderColor: BORDER, background: SURFACE }}>
                <div
                  className="font-black"
                  style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", color: AMBER }}
                >
                  {v}
                </div>
                <div className="mt-1 text-xs" style={{ color: MUTED }}>{l}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm" style={{ color: MUTED }}>
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} /> India · Working remote
            </span>
            <span>·</span>
            <a
              href={cvAsset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:opacity-80"
            >
              <Download size={14} /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Contact — marquee + email + socials
   ============================================================ */
function Contact() {
  const EMAIL = "bhupendrarajput.design@gmail.com";
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32" style={{ background: HERO_BG }}>
      {/* Marquee */}
      <div className="mb-16 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap" style={{ willChange: "transform" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="mx-6 inline-flex items-center gap-6 font-black tracking-tight"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(3rem, 10vw, 9rem)",
                color: "transparent",
                WebkitTextStroke: "1px rgba(255,255,255,0.35)",
              }}
            >
              CONTACT ME
              <span style={{ color: AMBER, WebkitTextStroke: "0" }}>•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[900px] px-4 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em]" style={{ color: "rgba(255,255,255,0.55)" }}>
          Let's build something
        </p>
        <h2
          className="mt-4 font-black leading-[1.02] tracking-tight"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}
        >
          Have a product worth designing? <br className="hidden sm:block" />I'd love to hear about it.
        </h2>

        <div className="mt-10 flex flex-col items-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium sm:text-base"
            style={{ background: AMBER, color: "#111" }}
          >
            <Mail size={16} /> {EMAIL}
          </a>
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            <a
              href="https://www.linkedin.com/in/bhupendra-rajput"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 hover:bg-white/5"
              style={{ borderColor: BORDER, color: "#fff" }}
            >
              <Linkedin size={14} /> LinkedIn
            </a>
            <a
              href={cvAsset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 hover:bg-white/5"
              style={{ borderColor: BORDER, color: "#fff" }}
            >
              <Download size={14} /> Resume
            </a>
            <a
              href="https://www.behance.net/bhupendra-rajput"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 hover:bg-white/5"
              style={{ borderColor: BORDER, color: "#fff" }}
            >
              <ExternalLink size={14} /> Behance
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Footer
   ============================================================ */
function Footer() {
  return (
    <footer className="border-t py-8" style={{ borderColor: BORDER, background: BG }}>
      <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 px-4 text-xs sm:flex-row sm:px-8" style={{ color: MUTED }}>
        <div>© {new Date().getFullYear()} Bhupendra Rajput. All rights reserved.</div>
        <div>Designed &amp; built by Bhupendra Rajput.</div>
      </div>
    </footer>
  );
}
