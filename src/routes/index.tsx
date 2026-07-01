import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "motion/react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* ================================================================
   PORTFOLIO — Bhupendra Rajput
   "Maximum Information, Minimum Scroll"
   ================================================================ */

type DiscoverKind = "tab" | "project" | "contact";
type Discovery = { id: string; kind: DiscoverKind; label: string };

const TOTAL_DISCOVERIES = 9; // 4 tabs + 4 projects + 1 contact

function Portfolio() {
  const [booted, setBooted] = useState(false);
  const [discoveries, setDiscoveries] = useState<Discovery[]>([]);
  const [openProject, setOpenProject] = useState<string | null>(null);

  const discover = (d: Discovery) => {
    setDiscoveries((prev) =>
      prev.find((p) => p.id === d.id) ? prev : [...prev, d]
    );
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground grain-overlay">
      <AnimatePresence>
        {!booted && <Preloader onDone={() => setBooted(true)} />}
      </AnimatePresence>

      <MouseGlow />
      {booted && <CursorTrail />}
      <FloatingBlobs />

      <Nav />
      {booted && (
        <PortfolioRadar
          discoveries={discoveries}
          total={TOTAL_DISCOVERIES}
        />
      )}

      <main className="relative z-10">
        <HeroDashboard onDiscover={discover} onOpenProject={setOpenProject} />
        <ProjectUniverse
          onDiscover={discover}
          onOpenProject={setOpenProject}
        />
        <Contact onDiscover={discover} />
      </main>

      <AnimatePresence>
        {openProject && (
          <ProjectModal
            id={openProject}
            onClose={() => setOpenProject(null)}
          />
        )}
      </AnimatePresence>

      <footer className="relative z-10 border-t border-border py-6 text-center text-xs text-muted-foreground">
        <span className="font-mono">© 2026 · BHUPENDRA RAJPUT · CRAFTED WITH INTENT</span>
      </footer>
    </div>
  );
}

/* ================================================================
   PRELOADER — Hello Recruiter
   ================================================================ */

function Preloader({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      key="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7 } }}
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
        transition={{ delay: 1.4, duration: 0.6 }}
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
        transition={{ delay: 1.8, duration: 0.6 }}
        onClick={onDone}
        className="magnetic-btn group relative mt-12 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground glow-orange"
      >
        Start Journey
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        Est. 30 sec · Interactive dashboard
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
          transition={{
            duration: 4 + (i % 5),
            delay: (i % 7) * 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ================================================================
   AMBIENT — mouse glow + blobs + cursor trail
   ================================================================ */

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
        background:
          "radial-gradient(circle, color-mix(in oklab, var(--primary) 20%, transparent), transparent 65%)",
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
    </div>
  );
}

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
      if (Math.hypot(dx, dy) < 18 && now - lastRef.current.t < 45) return;
      lastRef.current = { x: e.clientX, y: e.clientY, t: now };
      const id = ++idRef.current;
      setDots((d) => [...d.slice(-16), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setDots((d) => d.filter((p) => p.id !== id)), 600);
    };
    window.addEventListener("pointermove", handler);
    return () => window.removeEventListener("pointermove", handler);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
      {dots.map((d, i) => (
        <motion.span
          key={d.id}
          initial={{ opacity: 0.8, scale: 1 }}
          animate={{ opacity: 0, scale: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{
            left: d.x - 3,
            top: d.y - 3,
            background:
              i % 3 === 0 ? "var(--secondary)" : "var(--primary)",
            boxShadow: `0 0 10px ${i % 3 === 0 ? "var(--secondary)" : "var(--primary)"}`,
          }}
        />
      ))}
    </div>
  );
}

/* ================================================================
   PORTFOLIO RADAR — corner exploration tracker
   ================================================================ */

function PortfolioRadar({
  discoveries,
  total,
}: {
  discoveries: Discovery[];
  total: number;
}) {
  const pct = Math.min(100, Math.round((discoveries.length / total) * 100));
  const last = discoveries[discoveries.length - 1];
  const [flash, setFlash] = useState<Discovery | null>(null);

  useEffect(() => {
    if (!last) return;
    setFlash(last);
    const t = setTimeout(() => setFlash(null), 2400);
    return () => clearTimeout(t);
  }, [last]);

  const size = 56;
  const stroke = 4;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-[80] flex flex-col items-end gap-3">
      <AnimatePresence>
        {flash && (
          <motion.div
            key={flash.id}
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="glass flex items-center gap-3 rounded-2xl border border-primary/30 px-4 py-3 shadow-xl"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              ✦
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                {flash.kind === "project"
                  ? "Project Discovered"
                  : flash.kind === "contact"
                    ? "Signal Received"
                    : "Panel Unlocked"}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground">
                {flash.label}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="glass pointer-events-auto flex items-center gap-3 rounded-full px-3 py-2 shadow-xl">
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="-rotate-90">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={stroke}
              fill="none"
            />
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              stroke="var(--primary)"
              strokeWidth={stroke}
              strokeLinecap="round"
              fill="none"
              strokeDasharray={c}
              initial={{ strokeDashoffset: c }}
              animate={{ strokeDashoffset: c - (c * pct) / 100 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              style={{ filter: "drop-shadow(0 0 6px var(--primary))" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-semibold text-foreground">
            {pct}%
          </div>
        </div>
        <div className="pr-1">
          <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
            Portfolio Radar
          </div>
          <div className="font-mono text-[10px] text-foreground">
            {discoveries.length} / {total} discovered
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   NAV — three anchors only
   ================================================================ */

const NAV_ITEMS = [
  { id: "home", label: "Dashboard" },
  { id: "projects", label: "Projects" },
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
      transition={{ delay: 0.2, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed left-1/2 top-6 z-50 -translate-x-1/2"
    >
      <div className="glass flex items-center gap-1 rounded-full px-2 py-2 shadow-2xl">
        <div className="hidden items-center gap-2 pl-3 pr-4 md:flex">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            BR
          </span>
        </div>
        {NAV_ITEMS.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors md:text-sm ${
              active === n.id
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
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

/* ================================================================
   HERO DASHBOARD — 100vh, everything above the fold
   ================================================================ */

const STATS = [
  { label: "Experience", value: "1+ Yr" },
  { label: "Projects", value: "12+" },
  { label: "Case Studies", value: "4" },
  { label: "Industries", value: "Fintech · AI · Market" },
];

const TABS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function HeroDashboard({
  onDiscover,
  onOpenProject,
}: {
  onDiscover: (d: Discovery) => void;
  onOpenProject: (id: string) => void;
}) {
  const [tab, setTab] = useState<TabId>("about");

  useEffect(() => {
    const label = TABS.find((t) => t.id === tab)?.label ?? "";
    onDiscover({ id: `tab:${tab}`, kind: "tab", label });
  }, [tab, onDiscover]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 pb-10 md:px-12"
    >
      <div className="absolute inset-0 grid-bg" />

      <div className="relative mx-auto grid w-full max-w-[1500px] gap-8 lg:grid-cols-[1.15fr_1fr]">
        {/* LEFT — identity + stats + project strip */}
        <div className="flex flex-col justify-between gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-border bg-surface/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
              Available for Product Design Roles
            </motion.div>

            <h1
              className="font-display font-semibold leading-[0.9] tracking-tight"
              style={{ fontSize: "clamp(2.75rem, 7.5vw, 6.5rem)" }}
            >
              <MaskLine delay={0.15}>BHUPENDRA</MaskLine>
              <MaskLine delay={0.25}>
                <span className="text-primary text-glow-orange">RAJPUT</span>
              </MaskLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              Product Designer focused on{" "}
              <span className="text-foreground">Fintech</span>,{" "}
              <span className="text-foreground">AI</span>, and{" "}
              <span className="text-foreground">UX Strategy</span>. I turn
              complex flows into calm, confident experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="magnetic-btn group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground glow-orange"
              >
                View Projects
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#contact"
                className="magnetic-btn inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-white/5"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="grid grid-cols-2 gap-3 md:grid-cols-4"
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="glass rounded-2xl px-4 py-3"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  {s.label}
                </div>
                <div className="mt-1 font-display text-2xl font-semibold text-foreground">
                  {s.value}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Project strip preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              <span>Featured Projects</span>
              <a href="#projects" className="text-primary hover:underline">
                Explore all →
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
              {PROJECTS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onOpenProject(p.id)}
                  className="group glass relative overflow-hidden rounded-xl p-3 text-left transition-transform hover:-translate-y-0.5"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-0.5 opacity-70"
                    style={{ background: p.accent }}
                  />
                  <div className="font-display text-base font-semibold text-foreground">
                    {p.name}
                  </div>
                  <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                    {p.tag}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT — Command Center tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          className="glass relative overflow-hidden rounded-3xl p-5 md:p-6"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/25 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-secondary/20 blur-[80px]" />

          <div className="relative">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary animate-pulse-glow" />
                Command Center
              </div>
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                Live
              </div>
            </div>

            {/* Tabs */}
            <div className="mb-5 flex flex-wrap gap-1 rounded-2xl border border-border bg-background/40 p-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative flex-1 rounded-xl px-3 py-2 text-xs font-medium transition-colors md:text-sm ${
                    tab === t.id
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab === t.id && (
                    <motion.span
                      layoutId="tab-active"
                      className="absolute inset-0 rounded-xl bg-primary"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="min-h-[340px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {tab === "about" && <AboutTab />}
                  {tab === "skills" && <SkillsTab />}
                  {tab === "experience" && <ExperienceTab />}
                  {tab === "achievements" && <AchievementsTab />}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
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

/* -------- Tab content -------- */

function AboutTab() {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
      <div>
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
          Who I am
        </div>
        <p className="text-foreground/90">
          A product designer drawn to problems where money, intelligence, and
          trust intersect.
        </p>
      </div>
      <div>
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
          How I think
        </div>
        <p>
          Interviews → jobs-to-be-done → IA mapping → prototypes → usability →
          opinionated handoff. Small loops, honest UI.
        </p>
      </div>
      <div>
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
          Why I design
        </div>
        <p>
          I don't design screens — I design{" "}
          <span className="text-foreground">confidence</span>. If a user
          hesitates, I've missed something.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        {["Fintech UX", "AI Products", "Design Systems", "Product Thinking"].map(
          (t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-background/40 px-3 py-1 text-xs text-foreground"
            >
              {t}
            </span>
          )
        )}
      </div>
    </div>
  );
}

const SKILLS = [
  { name: "UX Research", level: 88 },
  { name: "Design Systems", level: 92 },
  { name: "Fintech UX", level: 90 },
  { name: "AI UX", level: 82 },
  { name: "Wireframing", level: 95 },
  { name: "Prototyping", level: 90 },
  { name: "Figma", level: 96 },
  { name: "Interaction Design", level: 88 },
];

function SkillsTab() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {SKILLS.map((s, i) => (
        <div
          key={s.name}
          className="rounded-xl border border-border bg-background/40 p-3"
        >
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium text-foreground">{s.name}</div>
            <div className="font-mono text-[10px] text-muted-foreground">
              {s.level}
            </div>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/5">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${s.level}%` }}
              transition={{ delay: i * 0.03, duration: 0.7, ease: "easeOut" }}
              className={`h-full rounded-full ${i % 2 === 0 ? "bg-primary" : "bg-secondary"}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

const EXPERIENCE = [
  {
    year: "2024 — Present",
    company: "Averybit Solutions",
    role: "UI/UX Designer",
    color: "primary" as const,
    points: [
      "Owned end-to-end product design for fintech dashboards",
      "Shipped design systems used across 4 client products",
      "Codified product-thinking rituals with engineers",
    ],
  },
  {
    year: "2023 — 2024",
    company: "Engineer Sahab Education",
    role: "AI Product Designer",
    color: "secondary" as const,
    points: [
      "Designed AI-first learning surfaces for 30k+ students",
      "Prototyped model-uncertainty UI patterns",
      "Reduced onboarding drop-off by 42%",
    ],
  },
];

function ExperienceTab() {
  return (
    <div className="space-y-4">
      {EXPERIENCE.map((e) => (
        <div
          key={e.company}
          className="rounded-2xl border border-border bg-background/40 p-4"
        >
          <div className="flex items-center justify-between">
            <div className="font-display text-lg font-semibold text-foreground">
              {e.company}
            </div>
            <span
              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.25em] ${
                e.color === "primary"
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-secondary/40 bg-secondary/10 text-secondary"
              }`}
            >
              {e.year}
            </span>
          </div>
          <div className="mt-0.5 text-xs text-muted-foreground">{e.role}</div>
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            {e.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span
                  className={
                    e.color === "primary" ? "text-primary" : "text-secondary"
                  }
                >
                  →
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const ACHIEVEMENTS = [
  { label: "Reduced payment task time", value: "−38%" },
  { label: "Booking rate uplift", value: "3.2×" },
  { label: "Qualified conversions", value: "+41%" },
  { label: "Insight comprehension", value: "+64%" },
  { label: "Onboarding drop-off", value: "−42%" },
  { label: "Design systems shipped", value: "4" },
];

function AchievementsTab() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {ACHIEVEMENTS.map((a, i) => (
        <motion.div
          key={a.label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04, duration: 0.35 }}
          className="rounded-xl border border-border bg-background/40 p-3"
        >
          <div className="font-display text-2xl font-semibold text-primary text-glow-orange">
            {a.value}
          </div>
          <div className="mt-1 text-xs text-muted-foreground">{a.label}</div>
        </motion.div>
      ))}
    </div>
  );
}

/* ================================================================
   PROJECT UNIVERSE — horizontal gallery
   ================================================================ */

type Project = {
  id: string;
  name: string;
  tag: string;
  theme: string;
  challenge: string;
  role: string;
  duration: string;
  process: string;
  solution: string;
  outcome: string;
  accent: string;
  gradient: string;
};

const PROJECTS: Project[] = [
  {
    id: "onetap",
    name: "OneTap",
    tag: "Fintech",
    theme: "Fintech Control Center",
    challenge: "Reduce payment anxiety and turn transfers into calm, one-tap moments.",
    role: "Lead Product Designer",
    duration: "6 Weeks",
    process:
      "5 user interviews, journey mapping, IA rework, low-fi to hi-fi prototypes, 2 usability rounds.",
    solution:
      "A one-tap payment surface with confidence cues, visible fees, and a rewind-safe confirmation.",
    outcome: "Cut task time 38% · +22% payment completion",
    accent: "#63FFB8",
    gradient:
      "linear-gradient(135deg, #0B3B2E 0%, #14A075 45%, #63FFB8 100%)",
  },
  {
    id: "skillnest",
    name: "SkillNest",
    tag: "Marketplace",
    theme: "Learning Universe",
    challenge:
      "Improve workshop discovery and booking across a fragmented marketplace.",
    role: "Product Designer",
    duration: "4 Weeks",
    process:
      "Card sorting, taxonomy audit, filter model redesign, funnel instrumentation.",
    solution:
      "A collapsible discovery shell with intent-based filters and a 2-step booking flow.",
    outcome: "3.2× booking rate · Discovery NPS +18",
    accent: "#A78BFA",
    gradient:
      "linear-gradient(135deg, #3A1D6E 0%, #7C6CFF 55%, #63FFB8 100%)",
  },
  {
    id: "luca",
    name: "LUCA Plus",
    tag: "Business Finance",
    theme: "Business Finance Hub",
    challenge:
      "Simplify a complex fintech offering into a trustworthy homepage story.",
    role: "UX + Visual Design",
    duration: "3 Weeks",
    process:
      "Content strategy sprint, trust-audit, section-by-section prototyping.",
    solution:
      "A homepage narrative that opens with proof, layers value, and closes with a low-friction demo.",
    outcome: "+41% qualified conversions · Bounce rate −27%",
    accent: "#22C55E",
    gradient:
      "linear-gradient(135deg, #064E3B 0%, #10B981 55%, #A7F3D0 100%)",
  },
  {
    id: "propflop",
    name: "PropFlop AI",
    tag: "AI Product",
    theme: "AI Intelligence Lab",
    challenge:
      "Make AI-driven property insights legible for first-time investors.",
    role: "AI Product Designer",
    duration: "5 Weeks",
    process:
      "Model-uncertainty research, insight taxonomy, dashboard design, explainability patterns.",
    solution:
      "An insight card system with confidence badges, plain-English rationale, and reversible actions.",
    outcome: "Insight comprehension +64% in usability studies",
    accent: "#FF8A65",
    gradient:
      "linear-gradient(135deg, #4A1E14 0%, #FF8A65 55%, #63FFB8 100%)",
  },
];

function ProjectUniverse({
  onDiscover,
  onOpenProject,
}: {
  onDiscover: (d: Discovery) => void;
  onOpenProject: (id: string) => void;
}) {
  return (
    <section
      id="projects"
      className="relative py-20 md:py-24"
    >
      <div className="mx-auto mb-8 flex max-w-[1500px] flex-wrap items-end justify-between gap-4 px-6 md:px-12">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="mb-3 inline-flex items-center gap-3 rounded-full border border-border bg-surface/50 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
            Project Universe · 04 Worlds
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-display font-semibold leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(2.25rem, 5vw, 4.5rem)" }}
          >
            Every project, side by side.
          </motion.h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Scroll horizontally, hover to preview, click to open the full case
            study in place.
          </p>
        </div>
        <div className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:block">
          Swipe / scroll →
        </div>
      </div>

      <div className="relative">
        <div className="overflow-x-auto overflow-y-hidden scroll-smooth px-6 pb-6 md:px-12 [scrollbar-width:thin]">
          <div className="flex snap-x snap-mandatory gap-5 pr-6 md:pr-12">
            {PROJECTS.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                onDiscover={onDiscover}
                onOpen={() => onOpenProject(p.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onDiscover,
  onOpen,
}: {
  project: Project;
  index: number;
  onDiscover: (d: Discovery) => void;
  onOpen: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
      onMouseEnter={() =>
        onDiscover({
          id: `project:${project.id}`,
          kind: "project",
          label: project.name,
        })
      }
      className="group relative shrink-0 basis-[86vw] snap-start overflow-hidden rounded-3xl border border-border bg-surface/60 md:basis-[520px]"
    >
      {/* Themed cover */}
      <div className="relative h-[300px] overflow-hidden">
        <div
          className="absolute inset-0 opacity-80 transition-opacity duration-700 group-hover:opacity-100"
          style={{ background: project.gradient }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.22),transparent_60%)]" />
        <ProjectVisual id={project.id} accent={project.accent} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/80">
          <span>{project.tag}</span>
          <span className="h-1 w-1 rounded-full bg-white/60" />
          <span>{project.theme}</span>
        </div>
        <div className="absolute bottom-5 left-5 right-5">
          <h3
            className="font-display font-semibold text-white"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)" }}
          >
            {project.name}
          </h3>
        </div>
      </div>

      {/* Inline case-study preview */}
      <div className="p-5 md:p-6">
        <div className="grid grid-cols-3 gap-3 border-b border-border pb-4">
          <MiniField label="Challenge" value={project.tag} />
          <MiniField label="Role" value={project.role.split(" ")[0]} />
          <MiniField label="Duration" value={project.duration} />
        </div>
        <p className="mt-4 text-sm text-foreground/90">{project.challenge}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            {project.outcome}
          </span>
          <button
            onClick={onOpen}
            className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-foreground/95 px-4 py-2 text-xs font-semibold text-background hover:bg-foreground"
          >
            View Case Study →
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function MiniField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-0.5 text-sm text-foreground">{value}</div>
    </div>
  );
}

function ProjectVisual({ id, accent }: { id: string; accent: string }) {
  if (id === "onetap") {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-40 w-56">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut",
              }}
              className="absolute inset-x-0 rounded-2xl border border-white/25 bg-white/10 p-3 backdrop-blur-md"
              style={{ top: `${i * 30}px`, zIndex: 3 - i }}
            >
              <div className="flex justify-between text-[9px] text-white/80">
                <span>Payment {i + 1}</span>
                <span>✓</span>
              </div>
              <div className="mt-1 font-display text-xl font-semibold text-white">
                ${1_200 + i * 50}
              </div>
              <div className="mt-1 h-1 rounded-full bg-white/20">
                <div
                  className="h-full w-3/4 rounded-full"
                  style={{ background: accent }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }
  if (id === "skillnest") {
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-2 px-8">
        {["Design", "Code", "AI", "Product"].map((t, i) => (
          <motion.div
            key={t}
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 3 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
            className="glass flex h-32 w-20 flex-col justify-between rounded-2xl p-2 text-[10px] text-white"
          >
            <span className="font-mono opacity-80">Workshop</span>
            <div>
              <div className="font-display text-sm">{t}</div>
              <div className="mt-0.5 opacity-70">4.9 ★</div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }
  if (id === "luca") {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="glass w-60 rounded-2xl p-4">
          <div className="mb-2 flex items-center gap-2 text-[10px] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Business overview
          </div>
          <div className="font-display text-2xl font-semibold text-white">
            $412,900
          </div>
          <div className="mt-0.5 text-xs text-emerald-300">
            +12.4% this quarter
          </div>
          <div className="mt-3 flex h-12 items-end gap-1">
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
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="glass grid w-64 gap-2 rounded-2xl p-4">
        <div className="flex items-center justify-between text-[10px] text-white/80">
          <span>AI Insight</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5">
            92% conf.
          </span>
        </div>
        <div className="font-display text-lg font-semibold text-white">
          Buy · Downtown ·{" "}
          <span style={{ color: accent }}>Above trend</span>
        </div>
        <div className="mt-1 grid grid-cols-3 gap-2">
          {["ROI", "Risk", "Yield"].map((k, i) => (
            <div key={k} className="rounded-lg bg-white/10 p-2 text-white">
              <div className="text-[9px] opacity-70">{k}</div>
              <div className="font-display text-base">
                {["18%", "Low", "6.2%"][i]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   PROJECT MODAL — expand-in-place case study
   ================================================================ */

function ProjectModal({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) {
  const project = useMemo(() => PROJECTS.find((p) => p.id === id), [id]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <motion.div
      key="project-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[150] flex items-start justify-center overflow-y-auto bg-background/85 px-4 py-10 backdrop-blur-lg md:px-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.98, y: 10, opacity: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[1100px] overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl"
      >
        {/* Cover */}
        <div
          className="relative h-[280px] overflow-hidden md:h-[340px]"
          style={{ background: project.gradient }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.22),transparent_60%)]" />
          <ProjectVisual id={project.id} accent={project.accent} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <button
            onClick={onClose}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur hover:bg-black/60"
            aria-label="Close"
          >
            ✕
          </button>
          <div className="absolute bottom-6 left-6 right-6">
            <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/85">
              <span>{project.tag}</span>
              <span className="h-1 w-1 rounded-full bg-white/60" />
              <span>{project.theme}</span>
            </div>
            <h3
              className="font-display font-semibold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              {project.name}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
          <Meta label="Role" value={project.role} />
          <Meta label="Duration" value={project.duration} />
          <Meta label="Outcome" value={project.outcome} />
        </div>
        <div className="grid gap-5 border-t border-border p-6 md:grid-cols-2 md:p-8">
          <CaseBlock title="Challenge" body={project.challenge} accent={project.accent} />
          <CaseBlock title="Process" body={project.process} accent={project.accent} />
          <CaseBlock title="Solution" body={project.solution} accent={project.accent} />
          <CaseBlock title="Outcome" body={project.outcome} accent={project.accent} />
        </div>

        <div className="flex items-center justify-between border-t border-border p-6 md:p-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Case Study · {project.name}
          </div>
          <button
            onClick={onClose}
            className="magnetic-btn inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm hover:bg-white/5"
          >
            Back to Gallery
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background/40 p-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-sm text-foreground">{value}</div>
    </div>
  );
}

function CaseBlock({
  title,
  body,
  accent,
}: {
  title: string;
  body: string;
  accent: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
        {title}
      </div>
      <p className="text-sm leading-relaxed text-foreground/90">{body}</p>
    </div>
  );
}

/* ================================================================
   CONTACT — 50vh
   ================================================================ */

function Contact({ onDiscover }: { onDiscover: (d: Discovery) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            onDiscover({ id: "contact", kind: "contact", label: "Contact Reached" });
          }
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [onDiscover]);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative flex min-h-[60vh] items-center overflow-hidden px-6 py-20 md:px-12"
    >
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/60"
            style={{ left: `${(i * 41) % 100}%`, top: `${(i * 57) % 100}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.2, 1, 0.2] }}
            transition={{
              duration: 3 + (i % 5),
              delay: (i % 7) * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-[1200px] gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
            Open to Roles · Freelance · Collabs
          </div>
          <h2
            className="font-display font-semibold leading-[0.95] tracking-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Let's build something{" "}
            <span className="italic text-primary text-glow-orange">
              meaningful
            </span>
            .
          </h2>
          <p className="mt-4 max-w-lg text-muted-foreground">
            You've seen the work. If a fintech, AI, or complex-systems problem
            is on your desk — I'd love to hear about it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:hello@bhupendra.design"
              className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground glow-orange"
            >
              Hire Bhupendra ↗
            </a>
            <a
              href="#"
              className="magnetic-btn inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-white/5"
            >
              Download Resume
            </a>
          </div>
        </div>

        <div className="glass grid gap-3 rounded-3xl p-5">
          {[
            { label: "Email", value: "hello@bhupendra.design", href: "mailto:hello@bhupendra.design" },
            { label: "LinkedIn", value: "in/bhupendra-rajput", href: "#" },
            { label: "Dribbble", value: "@bhupendra", href: "#" },
            { label: "Read.cv", value: "read.cv/bhupendra", href: "#" },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-3 transition-colors hover:bg-white/5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {c.label}
              </span>
              <span className="text-sm text-foreground">{c.value} ↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
