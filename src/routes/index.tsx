import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "motion/react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* ============================================================
   Bhupendra Rajput — "The Story of a Problem Solver"
   Editorial light theme · Storyboard structure
   ============================================================ */

function Portfolio() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <CursorSpotlight />
      <TopNav />
      <main>
        <SceneCover />
        <SceneProblem />
        <SceneApproach />
        <SceneProjects />
        <SceneScrubTimeline />
        <SceneWhyTeams />
        <SceneExperience />
        <SceneFinal />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------- Cursor Spotlight ---------------- */
function CursorSpotlight() {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 120, damping: 20, mass: 0.3 });
  const bg = useTransform<number, string>(
    [sx, sy] as never,
    (v) => {
      const [cx, cy] = v as unknown as number[];
      return `radial-gradient(320px circle at ${cx}px ${cy}px, rgba(43,89,255,0.10), transparent 70%)`;
    },
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[60] mix-blend-multiply"
      style={{ background: bg }}
    />
  );
}

/* ---------------- Top Nav ---------------- */
const NAV_ITEMS = [
  { id: "cover", label: "Intro" },
  { id: "problem", label: "The Problem" },
  { id: "approach", label: "Approach" },
  { id: "projects", label: "Work" },
  { id: "why", label: "Why Me" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

function TopNav() {
  const [active, setActive] = useState("cover");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2">
      <nav className="flex items-center gap-1 rounded-full border border-border bg-white/80 px-2 py-1.5 shadow-[0_10px_40px_-15px_rgba(17,24,39,0.15)] backdrop-blur-xl">
        <a href="#cover" className="mr-1 flex items-center gap-2 rounded-full px-3 py-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-primary" />
          <span className="text-[13px] font-semibold tracking-tight">Bhupendra</span>
        </a>
        <div className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.slice(1).map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className={`relative rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                active === it.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {active === it.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-muted"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{it.label}</span>
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="ml-1 rounded-full bg-foreground px-3.5 py-1.5 text-[12.5px] font-semibold text-background transition-transform hover:scale-[1.02]"
        >
          Let's talk →
        </a>
      </nav>
    </header>
  );
}

/* ---------------- Reveal ---------------- */
function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SceneLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-10 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
      <span className="tabular-nums text-primary">{n}</span>
      <span className="h-px w-8 bg-border" />
      <span>{title}</span>
    </div>
  );
}

/* ============================================================
   SCENE 1 — COVER
   ============================================================ */
function SceneCover() {
  return (
    <section id="cover" className="relative min-h-screen overflow-hidden pt-32 md:pt-40">
      <div className="absolute inset-0 grid-bg opacity-70" aria-hidden />
      <div
        aria-hidden
        className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #7CC6FE 0%, transparent 60%)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #FF7A59 0%, transparent 60%)" }}
      />

      <div className="relative mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 pb-24 md:grid-cols-12 md:gap-8 md:px-10 md:pb-32">
        <div className="md:col-span-7">
          <SceneLabel n="01" title="Scene One — The Introduction" />
          <h1 className="font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.9] tracking-[-0.045em]">
            <Reveal delay={0.05}><span className="block text-muted-foreground/70">Hi,</span></Reveal>
            <Reveal delay={0.15}><span className="block">I'm Bhupendra.</span></Reveal>
            <Reveal delay={0.28}>
              <span className="mt-4 block text-[clamp(1.75rem,4.2vw,4rem)] leading-[1] tracking-[-0.03em] text-foreground/90">
                I design products<br />that people <span className="italic text-primary">actually understand.</span>
              </span>
            </Reveal>
          </h1>

          <Reveal delay={0.45}>
            <div className="mt-10 flex flex-wrap items-center gap-2">
              {["UI/UX Designer", "Fintech", "AI Products", "Product Strategy"].map((t) => (
                <span key={t} className="rounded-full border border-border bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-foreground shadow-[0_1px_0_rgba(17,24,39,0.04)]">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background transition-transform hover:scale-[1.02]">
                See selected work
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted">
                Book intro call
              </a>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <ProfileCard />
        </div>
      </div>

      <div className="relative border-y border-border bg-white/60 py-6 backdrop-blur-sm overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee gap-14 text-[13px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-14">
              {["Fintech UX","★","AI Product Design","★","Design Systems","★","Product Strategy","★","Research → Ship","★","Zero → One","★"].map((t, j) => (
                <span key={j}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProfileCard() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });

  return (
    <motion.div
      ref={ref}
      onPointerMove={(e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * 10);
        rx.set(-py * 10);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
      className="relative mx-auto w-full max-w-[420px]"
    >
      <div className="relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-[0_30px_80px_-30px_rgba(17,24,39,0.25)]">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#EEF2FF] via-white to-[#FFF1EC]">
          <div className="absolute inset-0 grid-bg opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="h-48 w-48 rounded-full bg-gradient-to-br from-primary to-[#7CC6FE] shadow-xl" />
              <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-secondary shadow-xl" />
              <div className="absolute -left-4 top-4 h-10 w-10 rounded-full bg-foreground shadow" />
            </div>
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-foreground backdrop-blur">
            Product Designer
          </span>
          <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-glow" />
            Available Q3
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div>
            <div className="font-display text-lg">Bhupendra Rajput</div>
            <div className="text-xs text-muted-foreground">Bengaluru · Remote friendly</div>
          </div>
          <div className="flex -space-x-1.5">
            {["#2B59FF", "#FF7A59", "#7CC6FE"].map((c) => (
              <span key={c} className="h-6 w-6 rounded-full border-2 border-white" style={{ background: c }} />
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-muted/40">
          {[["6y","Experience"],["30+","Products"],["4","Industries"]].map(([n, l]) => (
            <div key={l} className="p-3 text-center">
              <div className="font-display text-lg">{n}</div>
              <div className="text-[10.5px] uppercase tracking-wider text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ============================================================
   SCENE 2 — THE PROBLEM
   ============================================================ */
function SceneProblem() {
  return (
    <section id="problem" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <SceneLabel n="02" title="Scene Two — The Problem" />
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,5.5vw,4.75rem)] leading-[1.02] tracking-[-0.03em]">
            Most products don't fail because<br />
            of <span className="text-muted-foreground/60">bad technology.</span><br />
            They fail because{" "}
            <span className="relative inline-block">
              <span className="relative z-10">users don't understand them.</span>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
                className="absolute bottom-1 left-0 -z-0 block h-3 w-full origin-left rounded-sm bg-[#7CC6FE]/60"
              />
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { k: "78%", t: "of onboarding drop-offs happen in the first minute — because users can't map the product to their goal." },
              { k: "3.4×", t: "higher activation when the first screen answers 'what does this do for me?' in one sentence." },
              { k: "$1 → $100", t: "the cost of fixing a design decision post-launch versus catching it in a prototype." },
            ].map((s) => (
              <div key={s.k} className="rounded-3xl border border-border bg-white p-8">
                <div className="font-display text-4xl text-primary">{s.k}</div>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{s.t}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-20 flex items-center gap-4">
            <span className="font-display text-2xl md:text-4xl">That's where I come in.</span>
            <span className="h-px flex-1 bg-border" />
            <a href="#approach" className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold hover:bg-muted">
              See how ↓
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   SCENE 3 — APPROACH
   ============================================================ */
const STEPS = [
  { k: "01", t: "Research", d: "Interview users, read the tickets, sit with support. Find where the product loses people.", ex: "5–8 user interviews · JTBD map · Friction log" },
  { k: "02", t: "Find Friction", d: "Turn observations into a ranked list of moments where intent breaks.", ex: "Friction matrix · Journey with drop points" },
  { k: "03", t: "Simplify", d: "Cut steps. Rename things in the user's language. Choose defaults that remove decisions.", ex: "IA rewrite · Wording pass · Default states" },
  { k: "04", t: "Prototype", d: "High-fidelity Figma flows wired to real data shapes so engineering can build straight from it.", ex: "Interactive Figma · Component tokens" },
  { k: "05", t: "Test", d: "5-user tests, task success, time-on-task, and one qualitative signal per screen.", ex: "Maze study · Success metric per screen" },
  { k: "06", t: "Ship", d: "Handoff with tokens, motion specs and QA. Then measure and iterate weekly.", ex: "Design system update · Post-ship metrics" },
];

function SceneApproach() {
  return (
    <section id="approach" className="relative bg-muted/50 py-32 md:py-44">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SceneLabel n="03" title="Scene Three — How I Think" />
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.03em]">
                A six-panel<br />storyboard for<br />every product.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                Not a waterfall. A loop I run at every zoom level — feature, flow, or full product.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {STEPS.map((s, i) => (
                <Reveal key={s.k} delay={i * 0.06}>
                  <StoryPanel {...s} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryPanel({ k, t, d, ex }: { k: string; t: string; d: string; ex: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.button
      onClick={() => setOpen((o) => !o)}
      whileHover={{ y: -3 }}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-white p-6 text-left transition-shadow hover:shadow-[0_20px_50px_-20px_rgba(17,24,39,0.18)]"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold tracking-widest text-muted-foreground">PANEL / {k}</span>
        <span className="h-2 w-2 rounded-full bg-primary" />
      </div>
      <div className="mt-6 font-display text-2xl tracking-tight">{t}</div>
      <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{d}</p>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 rounded-lg bg-muted p-3 text-[12.5px] text-foreground/80">{ex}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mt-6 text-[11px] font-semibold uppercase tracking-widest text-primary opacity-0 transition-opacity group-hover:opacity-100">
        {open ? "Close" : "Expand panel"} →
      </div>
    </motion.button>
  );
}

/* ============================================================
   SCENE 4 — PROJECTS
   ============================================================ */
type Project = {
  id: string;
  name: string;
  tag: string;
  challenge: string;
  solution: string;
  metric: string;
  gradient: string;
  preview: (props: { className?: string }) => JSX.Element;
};

const PROJECTS: Project[] = [
  {
    id: "onetap",
    name: "OneTap",
    tag: "Fintech · Consumer",
    challenge: "Payments were fast, but first-time users abandoned before completing a single transfer.",
    solution: "Rewrote onboarding around a single visible action, moved KYC to progressive steps, and shipped a live status card.",
    metric: "Activation ↑ 62% in 6 weeks",
    gradient: "from-[#EEF2FF] via-white to-[#DCE7FF]",
    preview: OneTapPreview,
  },
  {
    id: "skillnest",
    name: "SkillNest",
    tag: "Learning · B2C",
    challenge: "Learners started courses but rarely returned by day 3 — the app had no sense of momentum.",
    solution: "Redesigned home around a daily 10-minute path, streaks, and a weekly review that recaps progress.",
    metric: "D7 retention ↑ 41%",
    gradient: "from-[#FFF3EC] via-white to-[#FFE1D3]",
    preview: SkillNestPreview,
  },
  {
    id: "luca",
    name: "LUCA Plus",
    tag: "B2B · SaaS · Finance",
    challenge: "Finance teams needed to reconcile invoices across systems — the old flow took 40 clicks.",
    solution: "Bulk actions, keyboard-first table, and a smart match panel powered by rules the user can edit.",
    metric: "Time-to-reconcile ↓ 71%",
    gradient: "from-[#E9F6FF] via-white to-[#CDEBFF]",
    preview: LucaPreview,
  },
  {
    id: "propflop",
    name: "PropFlop AI",
    tag: "AI · PropTech",
    challenge: "AI recommendations felt like a black box — buyers didn't trust the outputs.",
    solution: "Confidence bars, plain-language reasoning, and a compare tray that shows why a property was chosen.",
    metric: "Trust score ↑ 3.1 → 4.6 / 5",
    gradient: "from-[#F1EEFF] via-white to-[#E4DDFF]",
    preview: PropFlopPreview,
  },
];

function SceneProjects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = PROJECTS.find((p) => p.id === openId) ?? null;

  return (
    <section id="projects" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SceneLabel n="04" title="Scene Four — Proof" />
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.03em]">
              Here's how I solve<br />
              <span className="italic text-primary">real</span> problems.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Four products. Four industries. Same operating system — research, simplify, ship, measure.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-6">
          {PROJECTS.map((p, i) => (
            <Reveal
              key={p.id}
              delay={i * 0.08}
              className={i === 0 || i === 3 ? "md:col-span-4" : "md:col-span-2"}
            >
              <BentoProject project={p} onOpen={() => setOpenId(p.id)} large={i === 0 || i === 3} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && <ProjectModal project={open} onClose={() => setOpenId(null)} />}
      </AnimatePresence>
    </section>
  );
}

function BentoProject({ project, onOpen, large }: { project: Project; onOpen: () => void; large: boolean }) {
  const Preview = project.preview;
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-[0_20px_60px_-30px_rgba(17,24,39,0.18)]"
    >
      <div className={`relative overflow-hidden bg-gradient-to-br ${project.gradient} ${large ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        <Preview className="absolute inset-0" />
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-foreground backdrop-blur">
          {project.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-5 p-6 md:p-8">
        <div className="flex items-start justify-between gap-6">
          <h3 className="font-display text-3xl tracking-tight md:text-4xl">{project.name}</h3>
          <span className="rounded-full bg-muted px-3 py-1 text-[11.5px] font-semibold text-foreground">{project.metric}</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Challenge</div>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/85">{project.challenge}</p>
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-primary">Solution</div>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/85">{project.solution}</p>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <button onClick={onOpen} className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-[12.5px] font-semibold text-background transition-transform hover:scale-[1.02]">
            View case study →
          </button>
          <span className="text-[11px] font-mono text-muted-foreground">/{project.id}</span>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const Preview = project.preview;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] overflow-y-auto bg-background/90 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-[1100px] px-6 py-10 md:px-10">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            Case Study · {project.name}
          </span>
          <button onClick={onClose} className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold hover:bg-muted">
            Close ✕
          </button>
        </div>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
          <div className={`relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-gradient-to-br ${project.gradient}`}>
            <Preview className="absolute inset-0" />
          </div>
          <h2 className="mt-10 font-display text-[clamp(2rem,4.5vw,4rem)] leading-[1.02] tracking-[-0.03em]">{project.name}</h2>
          <div className="mt-2 text-sm text-muted-foreground">{project.tag}</div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-4">
            {[["Role","Lead Product Designer"],["Duration","12 weeks"],["Team","1 PM · 3 Eng · 1 Design"],["Outcome",project.metric]].map(([k, v]) => (
              <div key={k}>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">{k}</div>
                <div className="mt-1.5 text-sm font-medium">{v}</div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
            {[
              ["Challenge", project.challenge],
              ["Solution", project.solution],
              ["Process", "Discovery interviews, journey mapping, low-fi wireframes, hi-fi prototypes, moderated testing with 8 users, then a phased rollout with feature flags."],
              ["Outcome", `The redesign moved the core metric meaningfully — ${project.metric.toLowerCase()} — and set a new bar for the product surface it lives in.`],
            ].map(([h, b]) => (
              <div key={h} className="rounded-2xl border border-border bg-white p-6 md:p-8">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-primary">{h}</div>
                <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">{b}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* -------- project previews -------- */
function OneTapPreview({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center p-10`}>
      <div className="w-full max-w-[320px] rounded-2xl border border-border bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>9:41</span><span>OneTap</span>
        </div>
        <div className="mt-4 text-[11px] uppercase tracking-widest text-muted-foreground">Available</div>
        <div className="mt-1 font-display text-3xl">$4,281.20</div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[11px]">
          {["Send","Request","Split"].map((a) => (
            <div key={a} className="rounded-lg bg-muted px-2 py-2 font-semibold">{a}</div>
          ))}
        </div>
        <button className="mt-4 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white">Pay in one tap</button>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Sent to Priya · 2s ago
        </div>
      </div>
    </div>
  );
}

function SkillNestPreview({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center p-8`}>
      <div className="w-full max-w-[380px] rounded-2xl border border-border bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Today's path</div>
            <div className="font-display text-lg">10 min · Design Systems</div>
          </div>
          <div className="rounded-full bg-secondary/15 px-2.5 py-1 text-[11px] font-semibold text-secondary">🔥 12 day streak</div>
        </div>
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full w-3/5 rounded-full bg-secondary" />
        </div>
        <div className="mt-4 space-y-2">
          {["Tokens 101","Naming your scale","Handoff checklist"].map((t, i) => (
            <div key={t} className="flex items-center gap-3 rounded-lg border border-border p-2.5">
              <span className={`grid h-6 w-6 place-items-center rounded-full text-[11px] font-semibold ${i < 2 ? "bg-secondary text-white" : "bg-muted"}`}>{i + 1}</span>
              <span className="text-[13px]">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LucaPreview({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center p-8`}>
      <div className="w-full max-w-[440px] rounded-2xl border border-border bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Reconciliation · 128 invoices</span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-700">94% matched</span>
        </div>
        <div className="mt-4 divide-y divide-border rounded-xl border border-border text-[12px]">
          {[["Acme Co.","$2,140","Matched"],["Northwind","$980","Matched"],["Globex","$3,420","Review"]].map(([a, b, c]) => (
            <div key={a} className="grid grid-cols-3 items-center p-3">
              <span className="font-medium">{a}</span>
              <span className="font-mono">{b}</span>
              <span className={`justify-self-end rounded-full px-2 py-0.5 text-[11px] font-semibold ${c === "Matched" ? "bg-emerald-500/15 text-emerald-700" : "bg-secondary/15 text-secondary"}`}>{c}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2 text-[11.5px]">
          <button className="rounded-lg bg-primary px-3 py-1.5 font-semibold text-white">Bulk approve</button>
          <button className="rounded-lg border border-border px-3 py-1.5 font-semibold">Edit rule</button>
        </div>
      </div>
    </div>
  );
}

function PropFlopPreview({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center p-8`}>
      <div className="w-full max-w-[420px] rounded-2xl border border-border bg-white p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="font-display text-lg">Whitefield · 3BHK</div>
          <div className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">AI · 92% match</div>
        </div>
        <div className="mt-3 h-24 w-full rounded-lg bg-gradient-to-br from-primary/20 to-[#7CC6FE]/30" />
        <div className="mt-4 space-y-2 text-[12px]">
          {[["Price fits budget",0.94],["Commute < 30 min",0.88],["Schools nearby",0.76]].map(([t, v]) => (
            <div key={t as string}>
              <div className="flex items-center justify-between">
                <span>{t as string}</span>
                <span className="font-mono">{Math.round((v as number) * 100)}%</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(v as number) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-muted p-2 text-[11.5px] text-muted-foreground">
          Reason: matches 3/3 must-haves; 2/3 nice-to-haves.
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SCRUB TIMELINE
   ============================================================ */
const TIMELINE_EVENTS = [
  { year: "2019", tag: "Start", t: "Started designing digital products", d: "First product role — shipped my first B2C mobile app.", kind: "milestone" as const },
  { year: "2020", tag: "Skill", t: "Design Systems", d: "Built my first token-based system used across 3 products.", kind: "skill" as const },
  { year: "2021", tag: "Project", t: "OneTap · Fintech", d: "Rewrote onboarding, activation ↑ 62%.", kind: "project" as const },
  { year: "2022", tag: "Skill", t: "Fintech UX depth", d: "Regulated flows: KYC, disputes, statements.", kind: "skill" as const },
  { year: "2023", tag: "Project", t: "SkillNest · Learning", d: "Redesigned home for daily momentum. D7 ↑ 41%.", kind: "project" as const },
  { year: "2024", tag: "Project", t: "LUCA Plus · SaaS", d: "Reconciliation redesign. Time-to-reconcile ↓ 71%.", kind: "project" as const },
  { year: "2025", tag: "Skill", t: "AI Product Design", d: "Confidence, reasoning, and control patterns for AI UX.", kind: "skill" as const },
  { year: "2026", tag: "Project", t: "PropFlop AI · PropTech", d: "Explainable recommendations. Trust 3.1 → 4.6.", kind: "project" as const },
];

function SceneScrubTimeline() {
  const [i, setI] = useState(TIMELINE_EVENTS.length - 1);
  const e = TIMELINE_EVENTS[i];
  return (
    <section className="relative border-y border-border bg-white py-32 md:py-40">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SceneLabel n="★" title="Interactive · Scrub the story" />
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.03em]">
                Drag to scrub<br />through <span className="italic text-primary">the reel.</span>
              </h2>
            </Reveal>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Every project, skill and milestone — in one dial.
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-3xl border border-border bg-muted/40 p-6 md:p-10">
              <div className="flex items-baseline justify-between">
                <div className="font-display text-6xl tabular-nums md:text-7xl">{e.year}</div>
                <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-widest ${
                  e.kind === "project" ? "bg-primary/10 text-primary"
                  : e.kind === "skill" ? "bg-secondary/15 text-secondary"
                  : "bg-foreground/10 text-foreground"
                }`}>
                  {e.tag}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={e.year}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4"
                >
                  <div className="font-display text-2xl md:text-3xl">{e.t}</div>
                  <p className="mt-2 max-w-lg text-[14.5px] leading-relaxed text-muted-foreground">{e.d}</p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-10">
                <input
                  type="range"
                  min={0}
                  max={TIMELINE_EVENTS.length - 1}
                  value={i}
                  onChange={(ev) => setI(Number(ev.target.value))}
                  className="w-full accent-[color:var(--primary)]"
                />
                <div className="mt-3 flex justify-between text-[11px] font-mono text-muted-foreground">
                  {TIMELINE_EVENTS.map((t, idx) => (
                    <button
                      key={t.year}
                      onClick={() => setI(idx)}
                      className={`transition-colors ${idx === i ? "text-foreground" : "hover:text-foreground"}`}
                    >
                      {t.year}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SCENE 5 — WHY TEAMS
   ============================================================ */
const WHY = [
  { k: "01", t: "I think beyond screens.", d: "I start with the business goal and the metric that matters, then work backward to the pixel." },
  { k: "02", t: "I love complex problems.", d: "Regulated fintech flows, AI trust patterns, ops-heavy SaaS — the messier the better." },
  { k: "03", t: "I work fast, in Figma.", d: "Auto-layout, variables, and a tight component library. From sketch to prototype in days, not weeks." },
  { k: "04", t: "I speak developer.", d: "Design tokens, component APIs, motion specs. Engineers can build directly from the file." },
];

function SceneWhyTeams() {
  return (
    <section id="why" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SceneLabel n="05" title="Scene Five — Working Together" />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.03em]">
                Why teams<br />like working<br /><span className="italic text-primary">with me.</span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WHY.map((w, i) => (
                <Reveal key={w.k} delay={i * 0.06}>
                  <div className="group relative flex h-full flex-col rounded-2xl border border-border bg-white p-7 transition-shadow hover:shadow-[0_20px_50px_-20px_rgba(17,24,39,0.18)]">
                    <span className="font-mono text-[11px] font-semibold text-muted-foreground">/ {w.k}</span>
                    <div className="mt-6 font-display text-2xl tracking-tight">{w.t}</div>
                    <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{w.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SCENE 6 — EXPERIENCE
   ============================================================ */
const XP = [
  { y: "2024 — Now", r: "Senior Product Designer", c: "Independent · Fintech & AI clients" },
  { y: "2022 — 2024", r: "Product Designer", c: "PropFlop AI · Led explainable-AI UX" },
  { y: "2020 — 2022", r: "Product Designer", c: "LUCA Plus · SaaS reconciliation" },
  { y: "2019 — 2020", r: "UI/UX Designer", c: "OneTap · Consumer fintech" },
];

function SceneExperience() {
  return (
    <section id="experience" className="relative bg-muted/50 py-32 md:py-40">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <SceneLabel n="06" title="Scene Six — The Track Record" />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.03em]">
                Six years.<br />Four industries.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white">
              {XP.map((x, i) => (
                <Reveal key={x.y} delay={i * 0.05}>
                  <li className="grid grid-cols-12 items-center gap-4 p-6 transition-colors hover:bg-muted/50">
                    <div className="col-span-12 md:col-span-4 font-mono text-[12px] font-semibold text-muted-foreground">{x.y}</div>
                    <div className="col-span-12 md:col-span-5 font-display text-lg tracking-tight">{x.r}</div>
                    <div className="col-span-12 md:col-span-3 md:text-right text-[13px] text-muted-foreground">{x.c}</div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SCENE 7 — FINAL / CONTACT
   ============================================================ */
function SceneFinal() {
  return (
    <section id="contact" className="relative py-32 md:py-44">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <SceneLabel n="07" title="Scene Seven — Let's Build" />
        <Reveal>
          <h2 className="font-display text-[clamp(2.25rem,6.5vw,6rem)] leading-[0.98] tracking-[-0.04em]">
            You don't need another<br />
            <span className="text-muted-foreground/70">designer.</span><br />
            You need someone who can make<br />
            complex products <span className="italic text-primary">feel simple.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-col items-start gap-6 md:flex-row md:items-center">
            <a
              href="mailto:hello@bhupendra.design"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-4 text-base font-semibold text-background transition-transform hover:scale-[1.02]"
            >
              Let's build something great
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <div className="flex flex-wrap gap-2">
              {[["Email","mailto:hello@bhupendra.design"],["LinkedIn","#"],["Read.cv","#"],["Resume","#"]].map(([l, h]) => (
                <a key={l} href={h} className="rounded-full border border-border bg-white px-4 py-2.5 text-sm font-semibold hover:bg-muted">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-white py-10">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-6 text-[12.5px] text-muted-foreground md:flex-row md:items-center md:px-10">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="font-semibold text-foreground">Bhupendra Rajput</span>
          <span>· Product Designer</span>
        </div>
        <div>© {new Date().getFullYear()} · Designed & built in Figma + code</div>
      </div>
    </footer>
  );
}
