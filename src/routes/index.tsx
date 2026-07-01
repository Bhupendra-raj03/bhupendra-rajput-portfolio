import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, AnimatePresence } from "motion/react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* ============================================================
   PORTFOLIO — Bhupendra Rajput
   ============================================================ */

function Portfolio() {
  const [booted, setBooted] = useState(false);
  const [secret, setSecret] = useState(false);
  const [visitedWorlds, setVisitedWorlds] = useState<Set<string>>(new Set());

  // trigger secret when all 4 worlds visited
  useEffect(() => {
    if (visitedWorlds.size >= 4 && !secret) {
      const t = setTimeout(() => setSecret(true), 400);
      return () => clearTimeout(t);
    }
  }, [visitedWorlds, secret]);

  return (
    <div className="relative min-h-screen bg-background text-foreground grain-overlay">
      <AnimatePresence>{!booted && <Preloader onDone={() => setBooted(true)} />}</AnimatePresence>

      <MouseGlow />
      {booted && <CursorTrail />}
      {booted && <XPSystem />}
      <FloatingBlobs />

      <Nav />

      <main className="relative z-10">
        <Hero />
        <MarqueeStrip />
        <SkillTree />
        <QuestLog />
        <ProjectWorlds onVisit={(id) => setVisitedWorlds((p) => new Set(p).add(id))} />
        <CaseStudyPreviews />
        <About />
        <Finale />
      </main>

      <AnimatePresence>{secret && <SecretModal onClose={() => setSecret(false)} />}</AnimatePresence>

      <footer className="relative z-10 border-t border-border py-8 text-center text-xs text-muted-foreground">
        <span className="font-mono">© 2026 BHUPENDRA RAJPUT · CRAFTED WITH INTENT</span>
      </footer>
    </div>
  );
}

/* ============================================================
   PRELOADER — "System Initializing"
   ============================================================ */

function Preloader({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      key="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-background px-6"
    >
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <PreloaderParticles />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mb-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
        Hello Recruiter
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        className="max-w-lg text-center text-sm text-muted-foreground md:text-base"
      >
        You are entering the workspace of
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="mt-4 text-center font-display font-semibold leading-[0.95] tracking-tight"
        style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}
      >
        BHUPENDRA <span className="text-primary text-glow-orange">RAJPUT</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="mt-6 flex flex-wrap items-center justify-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
      >
        <span>UI/UX Designer</span>
        <span className="h-1 w-1 rounded-full bg-primary" />
        <span>Fintech</span>
        <span className="h-1 w-1 rounded-full bg-secondary" />
        <span>AI</span>
        <span className="h-1 w-1 rounded-full bg-accent" />
        <span>Product Design</span>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.9, duration: 0.6 }}
        onClick={onDone}
        className="magnetic-btn group relative mt-12 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground glow-orange"
      >
        Start Journey
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.3, duration: 0.6 }}
        className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        Est. read time · 3 min · Immersive experience
      </motion.div>
    </motion.div>
  );
}

function PreloaderParticles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-primary/60"
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 4 + (i % 5), delay: (i % 7) * 0.3, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ============================================================
   CURSOR ENERGY TRAIL — glowing dots that follow the cursor
   ============================================================ */

type TrailDot = { id: number; x: number; y: number };

function CursorTrail() {
  const [dots, setDots] = useState<TrailDot[]>([]);
  const idRef = useRef(0);
  const lastRef = useRef({ x: 0, y: 0, t: 0 });

  useEffect(() => {
    const handler = (e: PointerEvent) => {
      const now = performance.now();
      const dx = e.clientX - lastRef.current.x;
      const dy = e.clientY - lastRef.current.y;
      if (Math.hypot(dx, dy) < 14 && now - lastRef.current.t < 40) return;
      lastRef.current = { x: e.clientX, y: e.clientY, t: now };
      const id = ++idRef.current;
      setDots((d) => [...d.slice(-22), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setDots((d) => d.filter((p) => p.id !== id)), 700);
    };
    window.addEventListener("pointermove", handler);
    return () => window.removeEventListener("pointermove", handler);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
      {dots.map((d, i) => (
        <motion.span
          key={d.id}
          initial={{ opacity: 0.9, scale: 1 }}
          animate={{ opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute h-2 w-2 rounded-full"
          style={{
            left: d.x - 4,
            top: d.y - 4,
            background: i % 3 === 0 ? "var(--secondary)" : "var(--primary)",
            boxShadow: `0 0 12px ${i % 3 === 0 ? "var(--secondary)" : "var(--primary)"}`,
          }}
        />
      ))}
    </div>
  );
}

/* ============================================================
   XP SYSTEM — pop "+100 XP · SECTION UNLOCKED" on first view
   ============================================================ */

const XP_SECTIONS: Record<string, string> = {
  skills: "SKILLS UNLOCKED",
  quest: "EXPERIENCE UNLOCKED",
  worlds: "PROJECTS UNLOCKED",
  case: "CASE STUDIES UNLOCKED",
  about: "STORY UNLOCKED",
  contact: "MISSION COMPLETE",
};

function XPSystem() {
  const [toasts, setToasts] = useState<{ id: number; label: string }[]>([]);
  const seenRef = useRef<Set<string>>(new Set());
  const nextId = useRef(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const id = e.target.id;
          if (!XP_SECTIONS[id] || seenRef.current.has(id)) return;
          seenRef.current.add(id);
          const tid = ++nextId.current;
          setToasts((t) => [...t, { id: tid, label: XP_SECTIONS[id] }]);
          setTimeout(() => setToasts((t) => t.filter((x) => x.id !== tid)), 2400);
        });
      },
      { threshold: 0.3 }
    );
    Object.keys(XP_SECTIONS).forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-8 right-8 z-[80] flex flex-col items-end gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="glass flex items-center gap-3 rounded-2xl border border-primary/30 px-4 py-3 shadow-xl"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <span className="text-sm">✦</span>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">+100 XP</div>
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground">{t.label}</div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

/* ============================================================
   BACKGROUND — Mouse glow + floating blobs
   ============================================================ */

function MouseGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 60, damping: 20, mass: 0.6 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        left: sx,
        top: sy,
        background: "radial-gradient(circle, color-mix(in oklab, var(--primary) 22%, transparent), transparent 65%)",
        filter: "blur(40px)",
      }}
    />
  );
}

function FloatingBlobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[120px] animate-float-slow" />
      <div className="absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-secondary/10 blur-[140px] animate-float-med" />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-primary/8 blur-[140px] animate-float-slow" />
    </div>
  );
}

/* ============================================================
   NAV — floating glass
   ============================================================ */

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "quest", label: "Experience" },
  { id: "worlds", label: "Projects" },
  { id: "case", label: "Case Studies" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

function Nav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_ITEMS.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed left-1/2 top-6 z-50 -translate-x-1/2"
    >
      <div className="glass flex items-center gap-1 rounded-full px-2 py-2 shadow-2xl">
        <div className="hidden items-center gap-2 pl-3 pr-4 md:flex">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">BR</span>
        </div>
        {NAV_ITEMS.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors md:text-sm ${
              active === n.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active === n.id && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 rounded-full bg-white/10"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative">{n.label}</span>
          </a>
        ))}
      </div>
    </motion.nav>
  );
}

/* ============================================================
   HERO
   ============================================================ */

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-32 md:px-12"
    >
      <div className="absolute inset-0 grid-bg" />

      <div className="relative mx-auto grid w-full max-w-[1400px] gap-16 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-surface/50 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse-glow" />
            Level 01 · Discover the Designer
          </motion.div>

          <h1 className="text-hero">
            <MaskLine delay={1.85}>Designing</MaskLine>
            <MaskLine delay={1.95}>
              experiences <span className="italic text-primary text-glow-orange">that</span>
            </MaskLine>
            <MaskLine delay={2.05}>feel effortless.</MaskLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.3, duration: 0.6 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            UI/UX Designer specializing in <span className="text-foreground">Fintech</span>,{" "}
            <span className="text-foreground">AI</span>, and{" "}
            <span className="text-foreground">Product Design</span>. I simplify complexity so users can move with confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.45, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#worlds"
              className="magnetic-btn group relative inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground glow-orange"
            >
              Begin Journey
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#case"
              className="magnetic-btn inline-flex items-center gap-3 rounded-full border border-border px-7 py-4 text-sm font-medium text-foreground hover:bg-white/5"
            >
              View Case Studies
            </a>
          </motion.div>
        </div>

        {/* Right — Profile Card */}
        <ProfileCard />
      </div>

      <ScrollHint />
    </section>
  );
}

function MaskLine({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ delay, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

function ProfileCard() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sy = useSpring(ry, { stiffness: 200, damping: 20 });

  const handleMove = (e: React.PointerEvent) => {
    const rect = ref.current!.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rx.set(-py * 14);
    ry.set(px * 18);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 2.15, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
      className="mx-auto w-full max-w-md perspective-[1200px]"
    >
      <motion.div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        style={{ rotateX: sx, rotateY: sy, transformStyle: "preserve-3d" }}
        className="glass relative overflow-hidden rounded-3xl p-8"
      >
        {/* Glow accents */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/30 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-secondary/25 blur-[80px]" />

        <div className="relative" style={{ transform: "translateZ(40px)" }}>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse-glow" />
              Designer Profile
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
              LVL 01
            </div>
          </div>

          <div className="mb-6 flex items-center gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary font-display text-2xl font-bold text-background">
              BR
              <span className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary to-secondary opacity-30 blur-md" />
            </div>
            <div>
              <div className="font-display text-2xl font-semibold leading-tight">Bhupendra Rajput</div>
              <div className="text-sm text-muted-foreground">UI/UX Designer · India</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <Stat label="XP" value="1,250+" />
            <Stat label="Projects" value="12+" />
            <Stat label="Case Studies" value="4+" />
            <Stat label="Experience" value="1+ Yr" />
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span>Mission Progress</span>
              <span>78%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "78%" }}
                transition={{ delay: 2.6, duration: 1.2, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-background/40 px-3 py-3">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-xl font-semibold">{value}</div>
    </div>
  );
}

function ScrollHint() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3, duration: 0.6 }}
      className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
    >
      <span>scroll to explore</span>
      <span className="h-8 w-px bg-gradient-to-b from-muted-foreground to-transparent" />
    </motion.div>
  );
}

/* ============================================================
   MARQUEE
   ============================================================ */

function MarqueeStrip() {
  const items = [
    "FINTECH UX", "AI PRODUCT DESIGN", "DESIGN SYSTEMS", "USER RESEARCH",
    "INFORMATION ARCHITECTURE", "PROTOTYPING", "PRODUCT THINKING", "INTERACTION DESIGN",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/40 py-5">
      <div className="flex animate-marquee gap-12 whitespace-nowrap font-display text-2xl font-medium md:text-3xl">
        {doubled.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className={i % 2 === 0 ? "text-foreground" : "text-muted-foreground"}>{t}</span>
            <span className="h-2 w-2 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   SKILL TREE
   ============================================================ */

const SKILLS = [
  { name: "UX Research", level: 88, projects: 8, desc: "Interviews, usability testing, synthesis." },
  { name: "Design Systems", level: 92, projects: 6, desc: "Tokens, components, governance." },
  { name: "Fintech UX", level: 90, projects: 5, desc: "Payments, trust, compliance flows." },
  { name: "AI UX", level: 82, projects: 4, desc: "Prompting, uncertainty, model surfaces." },
  { name: "Information Architecture", level: 85, projects: 7, desc: "Hierarchies, wayfinding, taxonomy." },
  { name: "Wireframing", level: 95, projects: 12, desc: "Rapid low-fi to guide decisions." },
  { name: "Prototyping", level: 90, projects: 10, desc: "High-fidelity Figma prototypes." },
  { name: "Figma", level: 96, projects: 12, desc: "Variables, auto-layout, plugins." },
  { name: "Interaction Design", level: 88, projects: 9, desc: "Motion, states, micro-feedback." },
];

function SkillTree() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="skills" className="relative py-32 px-6 md:px-12">
      <SectionHeader chip="Level 02 · Unlock" title="Skill Tree" subtitle="Every project sharpened a different node. Hover to inspect." />

      <div className="relative mx-auto mt-20 grid max-w-[1200px] grid-cols-2 gap-4 md:grid-cols-3">
        {SKILLS.map((s, i) => (
          <motion.button
            key={s.name}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.04, duration: 0.5 }}
            whileHover={{ y: -4 }}
            className={`glass group relative overflow-hidden rounded-2xl p-6 text-left transition-shadow ${
              active === i ? "glow-orange" : ""
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Node · {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-xs text-primary">LVL {Math.round(s.level / 10)}</span>
            </div>
            <h3 className="font-display text-xl font-semibold">{s.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.04, duration: 0.9, ease: "easeOut" }}
                  className={`h-full rounded-full ${i % 2 === 0 ? "bg-primary" : "bg-secondary"}`}
                />
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">{s.projects}× used</span>
            </div>

            {/* Connection lines pseudo */}
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}

function SectionHeader({ chip, title, subtitle }: { chip: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-[1200px]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-surface/50 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
        {chip}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-section"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mt-4 max-w-xl text-lg text-muted-foreground"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

/* ============================================================
   QUEST LOG (Experience)
   ============================================================ */

const QUESTS = [
  {
    year: "2024 — Present",
    company: "Averybit Solutions",
    achievement: "Professional Product Designer",
    color: "primary",
    points: [
      "Shipped design systems used across 4 client products",
      "Owned end-to-end product design for fintech dashboards",
      "Codified product thinking rituals with engineers",
    ],
  },
  {
    year: "2023 — 2024",
    company: "Engineer Sahab Education",
    achievement: "AI Product Designer",
    color: "secondary",
    points: [
      "Designed AI-first learning surfaces for 30k+ students",
      "Prototyped model-uncertainty UI patterns",
      "Reduced onboarding drop-off by 42%",
    ],
  },
];

function QuestLog() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section id="quest" className="relative py-32 px-6 md:px-12">
      <SectionHeader chip="Level 03 · Explore" title="Quest Log" subtitle="Two chapters. Two unlocks. One trajectory." />

      <div ref={ref} className="relative mx-auto mt-20 max-w-[1000px]">
        {/* Timeline spine */}
        <div className="absolute left-4 top-0 h-full w-px bg-white/5 md:left-1/2" />
        <motion.div
          style={{ height: lineHeight }}
          className="absolute left-4 top-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent md:left-1/2"
        />

        <div className="space-y-16">
          {QUESTS.map((q, i) => (
            <motion.div
              key={q.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 0.7 }}
              className={`relative grid gap-6 pl-12 md:grid-cols-2 md:pl-0 ${
                i % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
              }`}
            >
              {/* Node */}
              <div className="absolute left-4 top-4 -translate-x-1/2 md:left-1/2">
                <div className="relative h-4 w-4 rounded-full bg-background ring-2 ring-primary">
                  <div className="absolute inset-0 rounded-full bg-primary/40 animate-pulse-glow" />
                </div>
              </div>

              <div className={i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}>
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{q.year}</div>
                <h3 className="mt-2 font-display text-3xl font-semibold md:text-4xl">{q.company}</h3>
                <div
                  className={`mt-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                    q.color === "primary"
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "border-secondary/40 bg-secondary/10 text-secondary"
                  }`}
                >
                  ★ Unlocked: {q.achievement}
                </div>
              </div>

              <div className={i % 2 === 0 ? "md:pl-12" : "md:pr-12"}>
                <ul className="space-y-3 text-muted-foreground">
                  {q.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className={q.color === "primary" ? "text-primary" : "text-secondary"}>→</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PROJECT WORLDS
   ============================================================ */

type World = {
  id: string;
  index: string;
  name: string;
  theme: string;
  challenge: string;
  role: string;
  tools: string;
  outcome: string;
  color: string; // tailwind gradient stops via css var
  accent: string;
  gradient: string;
};

const WORLDS: World[] = [
  {
    id: "onetap",
    index: "01",
    name: "OneTap",
    theme: "Fintech Control Center",
    challenge: "Reduce payment anxiety and turn transfers into calm, one-tap moments.",
    role: "Lead Product Designer",
    tools: "Figma · FigJam",
    outcome: "Cut task time 38% · +22% payment completion",
    color: "electric blue",
    accent: "#3B82F6",
    gradient: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #22d3ee 100%)",
  },
  {
    id: "skillnest",
    index: "02",
    name: "SkillNest",
    theme: "Learning Universe",
    challenge: "Improve workshop discovery and booking across a fragmented marketplace.",
    role: "Product Designer",
    tools: "Figma · Maze",
    outcome: "3.2× booking rate · Discovery NPS +18",
    color: "purple + green",
    accent: "#A78BFA",
    gradient: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 50%, #34d399 100%)",
  },
  {
    id: "luca",
    index: "03",
    name: "LUCA Plus",
    theme: "Business Finance Hub",
    challenge: "Simplify a complex fintech offering into a trustworthy homepage story.",
    role: "UX + Visual Design",
    tools: "Figma · Webflow",
    outcome: "+41% qualified conversions · Bounce rate −27%",
    color: "emerald",
    accent: "#10B981",
    gradient: "linear-gradient(135deg, #064e3b 0%, #10b981 60%, #a7f3d0 100%)",
  },
  {
    id: "propflop",
    index: "04",
    name: "PropFlop AI",
    theme: "AI Intelligence Lab",
    challenge: "Make AI-driven property insights legible for first-time investors.",
    role: "AI Product Designer",
    tools: "Figma · AI tools",
    outcome: "Insight comprehension +64% in usability studies",
    color: "orange + cyan",
    accent: "#FF6B35",
    gradient: "linear-gradient(135deg, #7c2d12 0%, #FF6B35 50%, #00D9B8 100%)",
  },
];

function ProjectWorlds({ onVisit }: { onVisit: (id: string) => void }) {
  return (
    <section id="worlds" className="relative py-32 px-6 md:px-12">
      <SectionHeader
        chip="Level 04 · Enter"
        title="Project Worlds"
        subtitle="Four products. Four universes. Step into any of them."
      />

      <div className="mx-auto mt-20 grid max-w-[1400px] gap-6 md:grid-cols-2">
        {WORLDS.map((w, i) => (
          <WorldCard key={w.id} world={w} index={i} onVisit={onVisit} />
        ))}
      </div>
    </section>
  );
}

function WorldCard({ world, index, onVisit }: { world: World; index: number; onVisit: (id: string) => void }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.08, duration: 0.7 }}
      onMouseEnter={() => {
        setHover(true);
        onVisit(world.id);
      }}
      onMouseLeave={() => setHover(false)}
      className="group relative overflow-hidden rounded-3xl border border-border bg-surface/60"
    >
      {/* Themed backdrop */}
      <div className="relative h-[380px] overflow-hidden">
        <div className="absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100" style={{ background: world.gradient }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent_60%)]" />

        {/* Floating shapes hint at each world's visual */}
        <WorldVisual id={world.id} accent={world.accent} />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="absolute left-6 top-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-white/80">
          <span>World {world.index}</span>
          <span className="h-1 w-1 rounded-full bg-white/60" />
          <span>{world.theme}</span>
        </div>

        <div className="absolute right-6 top-6 rounded-full border border-white/20 bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white backdrop-blur">
          {world.color}
        </div>

        <div className="absolute bottom-6 left-6 right-6">
          <h3 className="font-display text-5xl font-semibold text-white md:text-6xl">{world.name}</h3>
        </div>
      </div>

      {/* Details */}
      <div className="relative p-6 md:p-8">
        <p className="text-lg text-foreground/90">{world.challenge}</p>

        <motion.div
          animate={{ height: hover ? "auto" : 0, opacity: hover ? 1 : 0 }}
          initial={false}
          transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          className="overflow-hidden"
        >
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <MiniField label="Role" value={world.role} />
            <MiniField label="Tools" value={world.tools} />
            <MiniField label="Outcome" value={world.outcome} full />
          </div>
        </motion.div>

        <div className="mt-6 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            {hover ? "Ready to enter" : "Hover to preview"}
          </span>
          <a
            href={`#case`}
            className="magnetic-btn inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-white/5"
          >
            Case Study <span>→</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function MiniField({ label, value, full }: { label: string; value: string; full?: boolean }) {
  return (
    <div className={full ? "col-span-2" : ""}>
      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</div>
      <div className="mt-1 text-foreground">{value}</div>
    </div>
  );
}

function WorldVisual({ id, accent }: { id: string; accent: string }) {
  if (id === "onetap") {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-56 w-72">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
              className="absolute inset-x-0 rounded-2xl border border-white/25 bg-white/10 p-4 backdrop-blur-md"
              style={{ top: `${i * 40}px`, transform: `translateY(${i * 8}px)`, zIndex: 3 - i }}
            >
              <div className="flex justify-between text-[10px] text-white/80">
                <span>Payment {i + 1}</span>
                <span>✓</span>
              </div>
              <div className="mt-2 font-display text-2xl font-semibold text-white">$1,{200 + i * 50}</div>
              <div className="mt-1 h-1 rounded-full bg-white/20">
                <div className="h-full w-3/4 rounded-full" style={{ background: accent }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }
  if (id === "skillnest") {
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-3 px-8">
        {["Design", "Code", "AI", "Product"].map((t, i) => (
          <motion.div
            key={t}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3 + i * 0.3, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
            className="glass flex h-40 w-24 flex-col justify-between rounded-2xl p-3 text-[10px] text-white"
          >
            <span className="font-mono opacity-80">Workshop</span>
            <div>
              <div className="font-display text-lg">{t}</div>
              <div className="mt-1 opacity-70">4.9 ★</div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }
  if (id === "luca") {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="glass w-72 rounded-2xl p-4">
          <div className="mb-3 flex items-center gap-2 text-[10px] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Business overview
          </div>
          <div className="font-display text-4xl font-semibold text-white">$412,900</div>
          <div className="mt-1 text-xs text-emerald-300">+12.4% this quarter</div>
          <div className="mt-4 flex h-16 items-end gap-1">
            {[30, 50, 40, 60, 70, 55, 80, 95].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                transition={{ delay: i * 0.05, duration: 0.6 }}
                className="flex-1 rounded-t bg-emerald-400/70"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
  // propflop
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="glass grid w-80 gap-2 rounded-2xl p-4">
        <div className="flex items-center justify-between text-[10px] text-white/80">
          <span>AI Insight</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5">92% conf.</span>
        </div>
        <div className="font-display text-xl font-semibold text-white">
          Buy · Downtown · <span style={{ color: accent }}>Above trend</span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {["ROI", "Risk", "Yield"].map((k, i) => (
            <div key={k} className="rounded-lg bg-white/10 p-2 text-white">
              <div className="text-[10px] opacity-70">{k}</div>
              <div className="font-display text-lg">{["18%", "Low", "6.2%"][i]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   CASE STUDY PREVIEWS
   ============================================================ */

function CaseStudyPreviews() {
  return (
    <section id="case" className="relative py-32 px-6 md:px-12">
      <SectionHeader
        chip="Level 05 · View"
        title="Case Studies"
        subtitle="A closer look at how each product came to be — challenge, process, outcome."
      />

      <div className="mx-auto mt-20 max-w-[1200px] space-y-6">
        {WORLDS.map((w, i) => (
          <CaseCard key={w.id} world={w} index={i} />
        ))}
      </div>
    </section>
  );
}

function CaseCard({ world, index }: { world: World; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="glass overflow-hidden rounded-3xl"
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-6 p-6 text-left md:p-8"
      >
        <div className="font-mono text-sm text-muted-foreground">{world.index}</div>
        <div>
          <div className="font-display text-2xl font-semibold md:text-3xl">{world.name}</div>
          <div className="mt-1 text-sm text-muted-foreground">{world.theme}</div>
        </div>
        <div className={`h-10 w-10 rounded-full border border-border flex items-center justify-center transition-transform ${open ? "rotate-45" : ""}`}>
          <span className="text-lg">+</span>
        </div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="overflow-hidden"
      >
        <div className="grid gap-6 border-t border-border p-6 md:grid-cols-3 md:p-8">
          <CaseBlock title="Challenge" body={world.challenge} accent={world.accent} />
          <CaseBlock
            title="Process"
            body="Interviews → jobs-to-be-done → IA mapping → low-fi prototypes → usability rounds → high-fi handoff."
            accent={world.accent}
          />
          <CaseBlock title="Outcome" body={world.outcome} accent={world.accent} />
        </div>
      </motion.div>
    </motion.div>
  );
}

function CaseBlock({ title, body, accent }: { title: string; body: string; accent: string }) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
        {title}
      </div>
      <p className="text-foreground/90">{body}</p>
    </div>
  );
}

/* ============================================================
   ABOUT
   ============================================================ */

function About() {
  return (
    <section id="about" className="relative py-32 px-6 md:px-12">
      <div className="mx-auto grid max-w-[1200px] gap-16 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-surface/50 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse-glow" />
            About
          </div>
          <h2 className="text-section">The designer behind the work.</h2>
        </div>

        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm <span className="text-foreground">Bhupendra</span> — a product designer drawn to problems where money,
            intelligence, and trust intersect. I've spent the last year designing fintech dashboards, AI-powered
            learning tools, and design systems teams actually want to use.
          </p>
          <p>
            My favorite kind of brief is the one that looks intimidating on a whiteboard. I like reading between the
            requirements, running short research cycles, and shipping opinionated, honest UI.
          </p>
          <p>
            <span className="text-foreground">The through-line:</span> if a user hesitates, I've missed something.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {["Fintech UX", "AI Products", "Design Systems", "Product Thinking"].map((t) => (
              <div key={t} className="rounded-xl border border-border bg-surface/60 p-3 text-sm text-foreground">
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FINALE — Mission Complete
   ============================================================ */

function Finale() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center overflow-hidden px-6 py-32 md:px-12"
    >
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/60"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 3 + (i % 5), delay: (i % 7) * 0.4, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1000px] text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-3 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-primary"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
          Level 06 · Mission Complete
        </motion.div>

        <h2 className="text-hero">
          <MaskLine>Let's build</MaskLine>
          <MaskLine delay={0.15}>
            something <span className="italic text-primary text-glow-orange">meaningful</span>
          </MaskLine>
          <MaskLine delay={0.3}>together.</MaskLine>
        </h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mx-auto mt-8 max-w-xl text-lg text-muted-foreground"
        >
          You explored the journey. You discovered the projects. You unlocked the case studies. Now the loop closes with a conversation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="mailto:hello@bhupendra.design"
            className="magnetic-btn inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground glow-orange"
          >
            Hire Bhupendra <span>↗</span>
          </a>
          <a
            href="#"
            className="magnetic-btn inline-flex items-center gap-3 rounded-full border border-border px-8 py-4 text-sm font-medium hover:bg-white/5"
          >
            Download Resume
          </a>
        </motion.div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <a href="#" className="hover:text-foreground">LinkedIn ↗</a>
          <span>·</span>
          <a href="#" className="hover:text-foreground">Dribbble ↗</a>
          <span>·</span>
          <a href="#" className="hover:text-foreground">Read.cv ↗</a>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SECRET MODAL — "Why I design"
   ============================================================ */

function SecretModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      key="secret"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-background/85 px-6 backdrop-blur-lg"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 10 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
        className="glass relative max-w-lg overflow-hidden rounded-3xl p-10 text-center glow-orange"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/40 blur-[80px]" />

        <div className="relative">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            ★ Achievement unlocked
          </div>
          <h3 className="font-display text-3xl font-semibold md:text-4xl">Why I design</h3>
          <p className="mt-6 text-lg leading-relaxed text-foreground/90">
            I don't design screens. I design <span className="text-primary">confidence</span>.
            Whether it's fintech, AI, or marketplace products, my goal is to remove friction and help people make better decisions.
          </p>
          <button
            onClick={onClose}
            className="magnetic-btn mt-8 inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm hover:bg-white/5"
          >
            Continue exploring
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
