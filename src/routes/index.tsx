import { createFileRoute } from "@tanstack/react-router";
import onetapCover from "@/assets/onetap-cover.png.asset.json";
import skillnestCover from "@/assets/skillnest-cover.png.asset.json";
import problemFrameAsset from "@/assets/problem-frame.png.asset.json";
import designFrameAsset from "@/assets/design-frame.png.asset.json";
import resultFrameAsset from "@/assets/result-frame.png.asset.json";
import researchFrameAsset from "@/assets/research-frame.png.asset.json";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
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
   Bhupendra Rajput — "Inside The Mind Of A Product Designer"
   Editorial light · Word-Snake cursor · Movie-poster projects
   ============================================================ */

type Ctx = {
  visited: Set<string>;
  markVisited: (id: string) => void;
};

function Portfolio() {
  const [visited, setVisited] = useState<Set<string>>(new Set());

  const markVisited = (id: string) => {
    setVisited((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground grain-overlay">
      <TopNav visitedCount={visited.size} />
      <main>
        <SceneHero onView={() => markVisited("hero")} />
        <SceneWhyHire onView={() => markVisited("why")} />
        <SceneStoryboard onView={() => markVisited("storyboard")} />
        <SceneProjects onView={() => markVisited("projects")} />
        <SceneProblems onView={() => markVisited("problems")} />
        <SceneTimeline onView={() => markVisited("timeline")} />
        <SceneCore unlocked={visited.has("projects")} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================
   ENTRY OVERLAY — Two-layer: portfolio intro + optional Nokia snake
   ============================================================ */
const SKILL_PELLETS = ["Research", "AI", "Fintech", "Systems", "Strategy", "Prototype"] as const;
type SkillPellet = (typeof SKILL_PELLETS)[number];

const ARENA_COLS = 28;
const ARENA_ROWS = 9;
type Cell = { x: number; y: number };
type Dir = { x: 1 | -1 | 0; y: 1 | -1 | 0 };

function EntryOverlay({ onEnter }: { onEnter: () => void }) {
  const [collected, setCollected] = useState<SkillPellet[]>([]);
  const [snake, setSnake] = useState<Cell[]>(() => {
    const start = { x: 6, y: Math.floor(ARENA_ROWS / 2) };
    return [start, { x: start.x - 1, y: start.y }, { x: start.x - 2, y: start.y }];
  });
  const dirRef = useRef<Dir>({ x: 1, y: 0 });
  const [pelletIdx, setPelletIdx] = useState(0);
  const [pellet, setPellet] = useState<Cell>({ x: 20, y: 4 });
  const [interactive, setInteractive] = useState(false);
  const [flash, setFlash] = useState<string | null>(null);

  const complete = collected.length >= SKILL_PELLETS.length;
  const currentLabel = SKILL_PELLETS[pelletIdx % SKILL_PELLETS.length];

  const spawnPellet = (occupied: Cell[]) => {
    let tries = 0;
    while (tries++ < 200) {
      const c = {
        x: 2 + Math.floor(Math.random() * (ARENA_COLS - 4)),
        y: 1 + Math.floor(Math.random() * (ARENA_ROWS - 2)),
      };
      if (!occupied.some((s) => s.x === c.x && s.y === c.y)) {
        setPellet(c);
        return;
      }
    }
  };

  useEffect(() => {
    if (complete) return;
    const tick = () => {
      setSnake((prev) => {
        const head = prev[0];
        let dir = dirRef.current;
        if (!interactive) {
          const dx = pellet.x - head.x;
          const dy = pellet.y - head.y;
          const options: Dir[] = [];
          if (Math.abs(dx) >= Math.abs(dy)) {
            if (dx !== 0) options.push({ x: dx > 0 ? 1 : -1, y: 0 });
            if (dy !== 0) options.push({ x: 0, y: dy > 0 ? 1 : -1 });
          } else {
            if (dy !== 0) options.push({ x: 0, y: dy > 0 ? 1 : -1 });
            if (dx !== 0) options.push({ x: dx > 0 ? 1 : -1, y: 0 });
          }
          options.push({ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 });
          for (const o of options) {
            const nx = head.x + o.x;
            const ny = head.y + o.y;
            const reverses = prev[1] && nx === prev[1].x && ny === prev[1].y;
            const wall = nx < 0 || ny < 0 || nx >= ARENA_COLS || ny >= ARENA_ROWS;
            const self = prev.some((s, i) => i < prev.length - 1 && s.x === nx && s.y === ny);
            if (!reverses && !wall && !self) {
              dir = o as Dir;
              break;
            }
          }
          dirRef.current = dir;
        }
        let nx = head.x + dir.x;
        let ny = head.y + dir.y;
        if (nx < 0) nx = ARENA_COLS - 1;
        if (ny < 0) ny = ARENA_ROWS - 1;
        if (nx >= ARENA_COLS) nx = 0;
        if (ny >= ARENA_ROWS) ny = 0;
        const newHead = { x: nx, y: ny };
        const ate = nx === pellet.x && ny === pellet.y;
        const next = [newHead, ...prev];
        if (!ate) next.pop();
        if (ate) {
          const label = SKILL_PELLETS[pelletIdx % SKILL_PELLETS.length];
          setCollected((c) => (c.includes(label) ? c : [...c, label]));
          setFlash(`+${label}`);
          setTimeout(() => setFlash(null), 900);
          setPelletIdx((i) => i + 1);
          spawnPellet(next);
        }
        return next;
      });
    };
    const id = window.setInterval(tick, 140);
    return () => window.clearInterval(id);
  }, [pellet, pelletIdx, interactive, complete]);

  useEffect(() => {
    if (!interactive) return;
    const onKey = (e: KeyboardEvent) => {
      const d = dirRef.current;
      const set = (nx: Dir) => {
        if (nx.x === -d.x && nx.y === -d.y) return;
        dirRef.current = nx;
      };
      if (e.key === "ArrowUp" || e.key === "w") set({ x: 0, y: -1 });
      else if (e.key === "ArrowDown" || e.key === "s") set({ x: 0, y: 1 });
      else if (e.key === "ArrowLeft" || e.key === "a") set({ x: -1, y: 0 });
      else if (e.key === "ArrowRight" || e.key === "d") set({ x: 1, y: 0 });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [interactive]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      className="fixed inset-0 z-[80] overflow-y-auto bg-[#F8F7F4]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 500px at 15% 10%, rgba(79,70,229,0.08), transparent 60%), radial-gradient(700px 500px at 90% 90%, rgba(0,212,255,0.08), transparent 60%)",
        }}
        aria-hidden
      />

      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-4 md:px-10">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[color:var(--primary)] animate-pulse-glow" />
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            Bhupendra Rajput — Portfolio
          </span>
        </div>
        <button
          onClick={onEnter}
          className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Skip Game → View Portfolio
        </button>
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1080px] flex-col items-center justify-center px-5 pb-16 pt-24">
        <SnakeArena
          snake={snake}
          pellet={pellet}
          currentLabel={currentLabel}
          collected={collected}
          flash={flash}
          interactive={interactive}
          complete={complete}
        />

        <div className="mt-10 w-full max-w-[720px] text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10.5px] font-semibold uppercase tracking-[0.32em] text-muted-foreground"
          >
            Hi, I'm Bhupendra.
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 font-display text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.02] tracking-[-0.035em] text-foreground"
          >
            I design products that make{" "}
            <span className="italic text-[color:var(--primary)]">complex experiences</span>{" "}
            feel simple.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mx-auto mt-4 max-w-[520px] text-[13.5px] leading-[1.55] text-muted-foreground"
          >
            UI/UX Designer specializing in Fintech, AI, and Product Design — helping
            users make better decisions and teams ship without arguing about pixels.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              onClick={onEnter}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-[12.5px] font-semibold text-white shadow-[0_18px_50px_-15px_rgba(79,70,229,0.55)] transition-transform hover:scale-[1.02]"
              style={{ background: "linear-gradient(135deg,#4F46E5,#00D4FF)" }}
            >
              View Work
              <span>→</span>
            </button>
            <button
              onClick={() => setInteractive((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-5 py-3 text-[12.5px] font-semibold text-foreground backdrop-blur-xl transition-transform hover:scale-[1.02]"
            >
              <span className="text-base leading-none">🐍</span>
              {interactive ? "Auto-play snake" : "Play Snake"}
              <span className="text-muted-foreground">
                {interactive ? "· arrow keys" : "→"}
              </span>
            </button>
          </motion.div>

          <AnimatePresence>
            {complete && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="mx-auto mt-8 flex max-w-[520px] flex-col items-center gap-2 rounded-2xl border border-[color:var(--primary)]/20 bg-white/85 px-5 py-4 backdrop-blur-xl"
                style={{ boxShadow: "0 20px 60px -25px rgba(79,70,229,0.35)" }}
              >
                <div className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-[color:var(--primary)]">
                  Designer Built Successfully ✓
                </div>
                <div className="text-[12px] text-muted-foreground">
                  Specializations: <span className="text-foreground">Fintech UX</span> ·{" "}
                  <span className="text-foreground">AI Product Design</span> ·{" "}
                  <span className="text-foreground">Design Systems</span> ·{" "}
                  <span className="text-foreground">UX Strategy</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function SnakeArena({
  snake,
  pellet,
  currentLabel,
  collected,
  flash,
  interactive,
  complete,
}: {
  snake: Cell[];
  pellet: Cell;
  currentLabel: SkillPellet;
  collected: SkillPellet[];
  flash: string | null;
  interactive: boolean;
  complete: boolean;
}) {
  const CELL = 14;
  const W = ARENA_COLS * CELL;
  const H = ARENA_ROWS * CELL;
  return (
    <div className="w-full max-w-[520px]">
      <div className="mb-2 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--primary)]" />
          Snake · {interactive ? "You are driving" : "Auto"}
        </span>
        <span className="tabular-nums">
          {collected.length} / {SKILL_PELLETS.length}
        </span>
      </div>

      <div
        className="relative rounded-2xl border border-border/70 p-3 shadow-[0_25px_70px_-30px_rgba(17,24,39,0.35)]"
        style={{ background: "linear-gradient(180deg,#EDECE6,#F5F4EE)" }}
      >
        <div
          className="relative overflow-hidden rounded-lg"
          style={{
            width: "100%",
            aspectRatio: `${W} / ${H}`,
            background: "linear-gradient(180deg,#E9EDE1,#D8E1CC)",
            boxShadow: "inset 0 0 0 1px rgba(17,24,39,0.08), inset 0 2px 12px rgba(17,24,39,0.10)",
          }}
        >
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            {Array.from({ length: ARENA_COLS + 1 }).map((_, i) => (
              <line key={`v${i}`} x1={i * CELL} y1={0} x2={i * CELL} y2={H} stroke="rgba(17,24,39,0.04)" strokeWidth={0.5} />
            ))}
            {Array.from({ length: ARENA_ROWS + 1 }).map((_, i) => (
              <line key={`h${i}`} x1={0} y1={i * CELL} x2={W} y2={i * CELL} stroke="rgba(17,24,39,0.04)" strokeWidth={0.5} />
            ))}
            {!complete && (
              <rect
                x={pellet.x * CELL + 2}
                y={pellet.y * CELL + 2}
                width={CELL - 4}
                height={CELL - 4}
                rx={2}
                fill="#4F46E5"
                opacity={0.9}
              >
                <animate attributeName="opacity" values="0.55;1;0.55" dur="1.2s" repeatCount="indefinite" />
              </rect>
            )}
            {snake.map((s, i) => (
              <rect
                key={i}
                x={s.x * CELL + 1}
                y={s.y * CELL + 1}
                width={CELL - 2}
                height={CELL - 2}
                rx={1.5}
                fill={i === 0 ? "#111827" : "#1F2937"}
                opacity={i === 0 ? 1 : Math.max(0.55, 1 - i * 0.04)}
              />
            ))}
            {snake[0] && (
              <circle
                cx={snake[0].x * CELL + CELL / 2 + 2}
                cy={snake[0].y * CELL + CELL / 2 - 2}
                r={1.2}
                fill="#F8F7F4"
              />
            )}
          </svg>

          {!complete && (
            <div
              className="pointer-events-none absolute rounded-md bg-white/90 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-foreground shadow"
              style={{
                left: `${((pellet.x + 0.5) / ARENA_COLS) * 100}%`,
                top: `${(pellet.y / ARENA_ROWS) * 100}%`,
                transform: "translate(-50%, -110%)",
              }}
            >
              {currentLabel}
            </div>
          )}

          <AnimatePresence>
            {flash && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="pointer-events-none absolute right-2 top-2 rounded-md bg-[color:var(--primary)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white"
              >
                {flash}
              </motion.div>
            )}
          </AnimatePresence>

          {complete && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-md bg-white/90 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[color:var(--primary)]">
                Complete ✓
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
          {SKILL_PELLETS.map((s) => {
            const has = collected.includes(s);
            return (
              <span
                key={s}
                className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-tight transition-colors ${
                  has
                    ? "border-[color:var(--primary)]/40 bg-[color:var(--primary)]/10 text-[color:var(--primary)]"
                    : "border-border bg-white/60 text-muted-foreground"
                }`}
              >
                {has ? "✓ " : ""}
                {s}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}


/* ============================================================
   TOP NAV
   ============================================================ */
const NAV_ITEMS = [
  { id: "hero", label: "Intro" },
  { id: "why", label: "Why Me" },
  { id: "storyboard", label: "How I Think" },
  { id: "projects", label: "Work" },
  { id: "problems", label: "Problems" },
  { id: "timeline", label: "Journey" },
  { id: "contact", label: "Contact" },
];

function TopNav({ visitedCount }: { visitedCount: number }) {
  const [active, setActive] = useState("hero");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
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
    <header className="fixed top-4 left-1/2 z-[65] -translate-x-1/2">
      <nav className="flex items-center gap-1 rounded-full border border-border bg-white/85 px-2 py-1.5 shadow-[0_10px_40px_-15px_rgba(17,24,39,0.18)] backdrop-blur-xl">
        <a href="#hero" className="mr-1 flex items-center gap-2 rounded-full px-3 py-1.5">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-primary animate-pulse-glow" />
            <span className="relative inline-block h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-[13px] font-semibold tracking-tight">Bhupendra</span>
        </a>
        <div className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.slice(1, -1).map((it) => (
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
        <span className="mx-1 hidden items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground md:inline-flex">
          🐍 <span className="tabular-nums text-foreground">{4 + visitedCount * 2}</span>
        </span>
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

/* ---------------- Reveal helper ---------------- */
function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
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

function useOnView(onView: () => void) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && onView(),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onView]);
  return ref;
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
   HERO — asymmetrical, huge typography + floating card
   ============================================================ */
/* ============================================================
   HERO SNAKE LAYER — full-hero playful game background
   ============================================================ */
const HERO_PELLETS = [
  "Research", "AI", "Fintech", "Systems", "Strategy", "Prototype",
  "Figma", "UX", "UI", "Ship",
] as const;
type HeroDir = { x: -1 | 0 | 1; y: -1 | 0 | 1 };

function HeroSnakeLayer() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const CELL = 22;
  const cols = Math.max(10, Math.floor(dims.w / CELL));
  const rows = Math.max(8, Math.floor(dims.h / CELL));

  const [snake, setSnake] = useState<{ x: number; y: number }[]>([
    { x: 4, y: 4 }, { x: 3, y: 4 }, { x: 2, y: 4 },
  ]);
  const dirRef = useRef<HeroDir>({ x: 1, y: 0 });
  const [started, setStarted] = useState(false);
  const [pellet, setPellet] = useState<{ x: number; y: number; label: string }>({
    x: 10, y: 5, label: HERO_PELLETS[0],
  });
  const [collected, setCollected] = useState<string[]>([]);
  const pelletIdxRef = useRef(1);

  // measure hero
  useEffect(() => {
    if (!wrapRef.current) return;
    const el = wrapRef.current;
    const update = () => setDims({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const spawnPellet = (occupied: { x: number; y: number }[]) => {
    for (let i = 0; i < 300; i++) {
      const c = {
        x: 1 + Math.floor(Math.random() * (cols - 2)),
        y: 1 + Math.floor(Math.random() * (rows - 2)),
      };
      if (!occupied.some((s) => s.x === c.x && s.y === c.y)) {
        const label = HERO_PELLETS[pelletIdxRef.current % HERO_PELLETS.length];
        pelletIdxRef.current += 1;
        setPellet({ ...c, label });
        return;
      }
    }
  };

  // arrow-key start & control (global)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, HeroDir> = {
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
      };
      const nd = map[e.key];
      if (!nd) return;
      // don't hijack when user is typing
      const tgt = e.target as HTMLElement | null;
      if (tgt && (tgt.tagName === "INPUT" || tgt.tagName === "TEXTAREA" || tgt.isContentEditable)) return;
      e.preventDefault();
      const d = dirRef.current;
      if (nd.x === -d.x && nd.y === -d.y && started) return;
      dirRef.current = nd;
      setStarted(true);
    };
    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, [started]);

  // tick
  useEffect(() => {
    if (!started || cols < 4 || rows < 4) return;
    const id = window.setInterval(() => {
      setSnake((prev) => {
        const head = prev[0];
        const d = dirRef.current;
        let nx = head.x + d.x;
        let ny = head.y + d.y;
        if (nx < 0) nx = cols - 1;
        if (ny < 0) ny = rows - 1;
        if (nx >= cols) nx = 0;
        if (ny >= rows) ny = 0;
        const newHead = { x: nx, y: ny };
        const ate = nx === pellet.x && ny === pellet.y;
        const next = [newHead, ...prev];
        if (!ate) next.pop();
        if (ate) {
          setCollected((c) => (c.includes(pellet.label) ? c : [...c, pellet.label]));
          spawnPellet(next);
        }
        return next;
      });
    }, 110);
    return () => window.clearInterval(id);
  }, [started, pellet, cols, rows]);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      {dims.w > 0 && (
        <svg
          width={dims.w}
          height={dims.h}
          className="absolute inset-0"
          style={{ opacity: 0.9 }}
        >
          {/* pellet */}
          <g
            transform={`translate(${pellet.x * CELL + CELL / 2}, ${pellet.y * CELL + CELL / 2})`}
          >
            <circle r={CELL * 0.42} fill="#4F46E5" opacity={0.14} />
            <circle r={CELL * 0.22} fill="#4F46E5" opacity={0.55}>
              <animate attributeName="r" values={`${CELL * 0.18};${CELL * 0.28};${CELL * 0.18}`} dur="1.4s" repeatCount="indefinite" />
            </circle>
            <text
              y={-CELL * 0.9}
              textAnchor="middle"
              fontSize={10}
              fontWeight={700}
              letterSpacing={1.4}
              fill="#4F46E5"
              style={{ textTransform: "uppercase" }}
            >
              {pellet.label}
            </text>
          </g>

          {/* snake body */}
          {snake.map((s, i) => {
            const isHead = i === 0;
            const size = CELL - 4;
            return (
              <rect
                key={i}
                x={s.x * CELL + 2}
                y={s.y * CELL + 2}
                width={size}
                height={size}
                rx={6}
                fill={isHead ? "#111827" : "#4F46E5"}
                opacity={isHead ? 0.85 : Math.max(0.12, 0.55 - i * 0.02)}
              />
            );
          })}
        </svg>
      )}

      {/* corner hint */}
      <div className="pointer-events-none absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full border border-border bg-white/80 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-muted-foreground backdrop-blur-md">
        <span className="inline-flex items-center gap-0.5">
          <kbd className="rounded border border-border bg-white px-1 text-[10px] text-foreground">←</kbd>
          <kbd className="rounded border border-border bg-white px-1 text-[10px] text-foreground">↑</kbd>
          <kbd className="rounded border border-border bg-white px-1 text-[10px] text-foreground">↓</kbd>
          <kbd className="rounded border border-border bg-white px-1 text-[10px] text-foreground">→</kbd>
        </span>
        <span>{started ? `${collected.length}/${HERO_PELLETS.length} collected` : "Press arrow keys to play"}</span>
      </div>
    </div>
  );
}

function SceneHero({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  return (
    <section
      id="hero"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative min-h-screen overflow-hidden pt-24 md:pt-28"
    >
      <div className="absolute inset-0 grid-bg opacity-70" aria-hidden />
      <div
        aria-hidden
        className="absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #00D4FF 0%, transparent 60%)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #FF6B6B 0%, transparent 60%)" }}
      />

      <HeroSnakeLayer />

      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 gap-8 px-6 pb-12 md:grid-cols-12 md:gap-8 md:px-10 md:pb-16">
        <div className="md:col-span-7">
          <SceneLabel n="01" title="Scene One — Enter The Mind" />
          <h1 className="font-display text-[clamp(2rem,5.4vw,6rem)] leading-[0.9] tracking-[-0.045em]">
            <Reveal delay={0.05}>
              <span className="block">I turn complex</span>
            </Reveal>
            <Reveal delay={0.15}>
              <span className="block">
                products into <span className="italic text-primary">experiences</span>
              </span>
            </Reveal>
            <Reveal delay={0.25}>
              <span className="block">
                people <ScrambleWord word="actually" /> understand.
              </span>
            </Reveal>
          </h1>

          <Reveal delay={0.45}>
            <div className="mt-10 flex flex-wrap items-center gap-2">
              {["UI/UX Designer", "Fintech", "AI Products", "Design Systems"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-foreground shadow-[0_1px_0_rgba(17,24,39,0.04)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton href="#projects" primary>
                See selected work →
              </MagneticButton>
              <MagneticButton href="#contact">Book intro call</MagneticButton>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <ProfileCard />
        </div>
      </div>

      <div className="relative border-y border-border bg-white/60 py-6 backdrop-blur-sm overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee gap-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-10">
              {[
                "Fintech UX", "✦", "AI Product Design", "✦",
                "Design Systems", "✦", "UX Strategy", "✦",
                "Research → Ship", "✦", "Zero → One", "✦",
              ].map((t, j) => (
                <span key={j}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScrambleWord({ word }: { word: string }) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".toLowerCase();
  const [display, setDisplay] = useState(word);
  const scrambling = useRef(false);

  const run = () => {
    if (scrambling.current) return;
    scrambling.current = true;
    let i = 0;
    const total = 12;
    const interval = setInterval(() => {
      i++;
      const progress = Math.min(1, i / total);
      const revealAt = Math.floor(progress * word.length);
      let out = "";
      for (let k = 0; k < word.length; k++) {
        out += k < revealAt ? word[k] : chars[Math.floor(Math.random() * chars.length)];
      }
      setDisplay(out);
      if (i >= total) {
        clearInterval(interval);
        setDisplay(word);
        scrambling.current = false;
      }
    }, 45);
  };

  useEffect(() => {
    const t = setTimeout(run, 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <span
      onMouseEnter={run}
      className="inline-block cursor-default italic text-[color:var(--secondary)]"
    >
      {display}
    </span>
  );
}

function MagneticButton({
  children, href, primary,
}: { children: ReactNode; href: string; primary?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });
  return (
    <motion.a
      ref={ref}
      href={href}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width - 0.5) * 14);
        y.set(((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
      className={
        primary
          ? "inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background"
          : "inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted"
      }
    >
      {children}
    </motion.a>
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
        ry.set(px * 12);
        rx.set(-py * 12);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
      className="relative mx-auto w-full max-w-[440px]"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-[0_40px_100px_-40px_rgba(79,70,229,0.35)]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#EEF2FF] via-white to-[#FFE9E9]">
          <div className="absolute inset-0 grid-bg opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="h-48 w-48 rounded-full bg-gradient-to-br from-primary via-[#7C6BFF] to-[color:var(--accent)] shadow-xl"
              />
              <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-secondary shadow-xl" />
              <div className="absolute -left-4 top-4 h-10 w-10 rounded-full bg-[color:var(--highlight)] shadow" />
            </div>
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-foreground backdrop-blur">
            Product Designer
          </span>
          <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-glow" />
            Open to roles
          </span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div>
            <div className="font-display text-lg">Bhupendra Rajput</div>
            <div className="text-xs text-muted-foreground">Averybit Solution · Remote friendly</div>
          </div>
          <div className="flex -space-x-1.5">
            {["#4F46E5", "#FF6B6B", "#00D4FF", "#FFD93D"].map((c) => (
              <span
                key={c}
                className="h-6 w-6 rounded-full border-2 border-white"
                style={{ background: c }}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-muted/40">
          {[["1+", "Years"], ["4", "Products"], ["3", "Industries"]].map(([n, l]) => (
            <div key={l} className="p-3 text-center">
              <div className="font-display text-lg">{n}</div>
              <div className="text-[10.5px] uppercase tracking-wider text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   WHY HIRE ME
   ============================================================ */
const WHY = [
  {
    n: "01",
    t: "I simplify complexity",
    d: "Worked on fintech and AI products where a single confusing screen loses users. My job: turn dense flows into a decision users can make in seconds.",
    tone: "primary",
  },
  {
    n: "02",
    t: "I think beyond screens",
    d: "Every pixel maps to a user behavior and a business goal. I sit with engineers, PMs and support — design is a conversation, not a handoff.",
    tone: "accent",
  },
  {
    n: "03",
    t: "I ship real work",
    d: "Real client work on LUCA Plus and PropFlop AI — shipped in production. Alongside self-initiated case studies (OneTap, SkillNest) that show how I think when I own the brief end-to-end.",
    tone: "secondary",
  },
  {
    n: "04",
    t: "I build systems",
    d: "Design systems, tokens, scalable components. So the tenth screen looks like the first — and the team ships 3× faster.",
    tone: "highlight",
  },
];

function SceneWhyHire({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  return (
    <section id="why" ref={ref as React.RefObject<HTMLElement>} className="relative py-16 md:py-20">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SceneLabel n="02" title="Scene Two — Why Hire Me" />
        <Reveal>
          <h2 className="font-display text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.02] tracking-[-0.03em]">
            Why should you<br />
            <span className="text-muted-foreground/60">actually</span>{" "}
            <span className="relative inline-block">
              <span className="relative z-10">hire me?</span>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.4 }}
                className="absolute bottom-1 left-0 -z-0 block h-3 w-full origin-left rounded-sm bg-[color:var(--highlight)]/80"
              />
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <Reveal key={w.n} delay={i * 0.07}>
              <WhyCard {...w} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyCard({
  n, t, d, tone,
}: { n: string; t: string; d: string; tone: string }) {
  const toneColor: Record<string, string> = {
    primary: "var(--primary)",
    secondary: "var(--secondary)",
    accent: "var(--accent)",
    highlight: "var(--highlight)",
  };
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 240, damping: 18 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white p-6 shadow-[0_1px_0_rgba(17,24,39,0.04)] hover:shadow-[0_30px_60px_-25px_rgba(17,24,39,0.2)]"
    >
      <div className="flex items-center justify-between">
        <span
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold text-foreground"
          style={{ background: toneColor[tone] + "33", color: toneColor[tone] }}
        >
          {n}
        </span>
        <span
          className="h-2 w-2 rounded-full"
          style={{ background: toneColor[tone] }}
        />
      </div>
      <h3 className="mt-6 font-display text-2xl leading-tight tracking-[-0.02em]">{t}</h3>
      <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{d}</p>
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-16 h-32 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: toneColor[tone] }}
      />
    </motion.div>
  );
}

/* ============================================================
   STORYBOARD — comic frames of the process
   ============================================================ */
const FRAMES = [
  { k: "01", title: "The Problem", cap: "Users are confused. Support tickets pile up. Activation drops.", art: "problem" },
  { k: "02", title: "The Research", cap: "5 interviews. Watch replays. Read tickets. Find the exact moment intent breaks.", art: "research" },
  { k: "03", title: "The Design", cap: "Cut steps. Rename in the user's language. Choose defaults that remove decisions.", art: "design" },
  { k: "04", title: "The Result", cap: "Faster activation. Fewer tickets. A team that ships from tokens, not screenshots.", art: "result" },
];

function SceneStoryboard({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  return (
    <section
      id="storyboard"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative bg-muted/60 py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <SceneLabel n="03" title="Scene Three — Inside My Process" />
            <Reveal>
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.02] tracking-[-0.03em]">
                A four-frame<br />comic strip<br />for every product.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                Not a waterfall. A loop I run at every zoom level — feature, flow or full product.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FRAMES.map((f, i) => (
                <Reveal key={f.k} delay={i * 0.08}>
                  <ComicFrame {...f} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ComicFrame({
  k, title, cap, art,
}: { k: string; title: string; cap: string; art: string }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-foreground/90 bg-white p-5 shadow-[6px_6px_0_0_rgba(17,24,39,0.9)]"
    >
      <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
        <span className="rounded-full bg-foreground px-2.5 py-1 text-background">Frame {k}</span>
        <span>{title}</span>
      </div>
      <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted">
        <FrameArt kind={art} />
      </div>
      <p className="mt-4 text-[13.5px] leading-relaxed text-foreground/85">{cap}</p>
    </motion.div>
  );
}

function FrameArt({ kind }: { kind: string }) {
  if (kind === "problem") {
    return (
      <img
        src={problemFrameAsset.url}
        alt="Designer analyzing user problems on a whiteboard with sticky notes"
        className="h-full w-full object-cover"
        loading="lazy"
      />
    );
  }
  if (kind === "research") {
    return (
      <img
        src={researchFrameAsset.url}
        alt="Research framework board with plan, methods, participants, and success criteria"
        className="h-full w-full object-cover"
        loading="lazy"
      />
    );
  }
  if (kind === "design") {
    return (
      <img
        src={designFrameAsset.url}
        alt="Solution design notebook with wireframes and UI palette"
        className="h-full w-full object-cover"
        loading="lazy"
      />
    );
  }
  return (
    <img
      src={resultFrameAsset.url}
      alt="Dashboard showing +3.4x activation, fewer tickets, and higher satisfaction"
      className="h-full w-full object-cover"
      loading="lazy"
    />
  );
}

/* ============================================================
   PROJECTS — movie posters
   ============================================================ */
type Project = {
  id: string;
  brand: string;
  poster: string;
  sub: string;
  role: string;
  year: string;
  tags: string[];
  from: string;
  to: string;
  cover?: string;
  summary: string;
  problem: string;
  work: string[];
  outcome: string[];
  kind: "real" | "concept";
  kindLabel: string;
  context: string;
};

const PROJECTS: Project[] = [
  {
    id: "luca",
    brand: "LUCA Plus",
    poster: "Turning Complexity\nInto Clarity",
    sub: "B2B SaaS · Homepage",
    role: "UI/UX Designer",
    year: "2025",
    tags: ["B2B", "SaaS", "Web"],
    from: "#111827",
    to: "#4F46E5",
    kind: "real",
    kindLabel: "Real Client Project · Live",
    context:
      "Client engagement. Live product. I owned the homepage experience — communication, trust and conversion — collaborating with product, marketing and engineering.",
    summary:
      "A homepage rebuild for a live fintech product that turns a technical finance tool into a story a founder can absorb in fifteen seconds.",
    problem:
      "Visitors couldn't tell what LUCA Plus actually did. The page listed features instead of answering 'what does this do for me?'",
    work: [
      "Rewrote the hero as a single, testable promise anchored on trust.",
      "Designed a modular section system the marketing team can reuse.",
      "Partnered with engineering to ship a live product preview in-page.",
    ],
    outcome: [
      "Sharper narrative that reads as one clear value proposition.",
      "Reusable section system unblocked the marketing team.",
      "Homepage now doubles as the primary sales surface.",
    ],
  },
  {
    id: "propflop",
    brand: "PropFlop AI",
    poster: "Making AI\nFeel Human",
    sub: "AI Product · Real Estate",
    role: "UI/UX Designer (AI)",
    year: "2024",
    tags: ["AI", "Prop-tech", "Chat"],
    from: "#00D4FF",
    to: "#4F46E5",
    kind: "real",
    kindLabel: "Real Product Project",
    context:
      "Real AI product engagement. I worked on the product experience and interface design — how the model is introduced, how it responds, and how users stay in control.",
    summary:
      "An AI copilot for property decisions — designed so the model feels like a knowledgeable friend, not a black box.",
    problem:
      "Users didn't trust the AI's answers. The interface hid the reasoning and buried the sources.",
    work: [
      "Designed a 'thinking' pattern that shows what the model is doing.",
      "Sources appear inline as tappable chips — not a footnote.",
      "Every answer ends with 'what would you like to do next' — the AI stays a copilot, not a wall.",
    ],
    outcome: [
      "Response patterns that surface reasoning instead of hiding it.",
      "Inline sources shifted the tone from 'black box' to 'copilot'.",
      "Interaction model gives the user the next move — every time.",
    ],
  },
  {
    id: "onetap",
    brand: "OneTap",
    poster: "Designing Trust\nIn Financial Moments",
    sub: "Fintech · Payments UX",
    role: "Lead Designer (self-initiated)",
    year: "2025",
    tags: ["Fintech", "Payments", "Onboarding"],
    from: "#4F46E5",
    to: "#00D4FF",
    cover: onetapCover.url,
    kind: "concept",
    kindLabel: "Concept Project · Self-Initiated Case Study",
    context:
      "Self-initiated case study. Not a live product. Built to explore payment trust, failure states and transaction flows end-to-end — from research question to interface decisions.",
    summary:
      "A concept payment experience that removes friction from small, repeated payments without losing the confidence users need in a financial moment.",
    problem:
      "In fintech research, users hesitate at the final payment step — unclear amounts, hidden fees and a screen that feels heavier than the action itself.",
    work: [
      "Mapped the full transaction lifecycle — including failure and pending states.",
      "Rewrote the confirm screen in the user's language with a persistent 'what you'll pay' summary.",
      "Prototyped a haptic + motion pattern that mirrors a real card tap.",
    ],
    outcome: [
      "A payment flow prototype that treats trust as the primary metric.",
      "A design rationale document mapping every state to a user emotion.",
      "A reusable framework I now apply to real fintech engagements.",
    ],
  },
  {
    id: "skillnest",
    brand: "SkillNest",
    poster: "Helping People\nDiscover Better Learning",
    sub: "Marketplace · Discovery",
    role: "Lead Designer (self-initiated)",
    year: "2024",
    tags: ["Marketplace", "Discovery", "Mobile"],
    from: "#FF6B6B",
    to: "#FFD93D",
    cover: skillnestCover.url,
    kind: "concept",
    kindLabel: "Concept Project · Self-Initiated Case Study",
    context:
      "Self-initiated case study. Not a live product. Built to explore marketplace UX, discovery patterns and how user research reshapes information architecture.",
    summary:
      "A concept workshop-discovery product where people find hands-on classes near them — designed for the fifteen-second scroll before someone gives up.",
    problem:
      "Category-first marketplaces treat every listing the same. Users bounce before finding anything that matches their intent.",
    work: [
      "Ran a lightweight research round to model real discovery intent.",
      "Rebuilt IA around intent (learn tonight / this weekend / a new skill).",
      "Designed filter chips that behave like conversation and a workshop card readable in one glance.",
    ],
    outcome: [
      "A discovery model grounded in user intent, not category taxonomy.",
      "A card + filter system built to be scanned, not read.",
      "A case study that documents the research → IA → interface path clearly.",
    ],
  },
];

function SceneProjects({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SceneLabel n="04" title="Scene Four — Selected Work" />
        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.02] tracking-[-0.03em]">
              Real client work.<br />Plus the case studies behind the thinking.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground md:justify-self-end md:text-right">
              Two live products I've shipped for clients, and two self-initiated case studies that show how I think when I own the brief end-to-end. Every poster is labelled — no confusion between real and concept work.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Real Project — Live
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-border bg-muted/40 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--primary)]" />
            Concept Project — Self-initiated
          </span>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[...PROJECTS.filter((p) => p.kind === "real"), ...PROJECTS.filter((p) => p.kind === "concept")].map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <ProjectPoster project={p} onOpen={() => setActive(p)} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectPoster({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const titleLines = project.poster.split("\n");
  return (
    <motion.button
      onClick={onOpen}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border text-left shadow-[0_12px_40px_-24px_rgba(17,24,39,0.35)]"
      style={{ background: `linear-gradient(160deg, ${project.from}, ${project.to})` }}
    >
      {project.cover && (
        <img
          src={project.cover}
          alt={`${project.brand} cover`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {project.cover && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/40" />
      )}
      <div className="absolute inset-0 opacity-30 mix-blend-overlay">
        <div className="absolute inset-0 grid-bg" />
      </div>
      <div className="relative flex h-full flex-col justify-between p-3.5 text-white">
        <div className="flex items-center justify-between text-[9.5px] font-semibold uppercase tracking-[0.2em]">
          <span className="rounded-full bg-white/20 px-2 py-0.5 backdrop-blur">{project.brand}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-foreground backdrop-blur">
            <span
              className={`h-1.5 w-1.5 rounded-full ${project.kind === "real" ? "bg-emerald-500" : "bg-[color:var(--primary)]"}`}
            />
            {project.kind === "real" ? "Real · Live" : "Concept"}
          </span>
        </div>

        <div>
          <h3 className="font-display text-[clamp(0.95rem,1.15vw,1.15rem)] leading-[1.05] tracking-[-0.015em]">
            {titleLines.map((l, i) => (
              <span key={i} className="block">{l}</span>
            ))}
          </h3>
          <div className="mt-2.5 flex items-center justify-between gap-2 text-[9.5px] uppercase tracking-[0.18em] opacity-90">
            <span className="truncate">{project.sub} · {project.year}</span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 backdrop-blur transition-transform group-hover:translate-x-1">
              Open →
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[75] bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 10 }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-4 top-4 bottom-4 mx-auto max-w-[1200px] overflow-hidden rounded-3xl border border-border bg-background"
      >
        <div className="grid h-full grid-cols-1 md:grid-cols-5">
          <div
            className="relative hidden md:col-span-2 md:block"
            style={{ background: `linear-gradient(160deg, ${project.from}, ${project.to})` }}
          >
            <div className="absolute inset-0 grid-bg opacity-25 mix-blend-overlay" />
            <div className="relative flex h-full flex-col justify-between p-8 text-white">
              <div className="flex flex-col gap-3">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                  {project.brand} · {project.year}
                </div>
                <span
                  className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] backdrop-blur ${
                    project.kind === "real"
                      ? "bg-white/95 text-foreground"
                      : "bg-white/15 text-white ring-1 ring-white/40"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${project.kind === "real" ? "bg-emerald-500" : "bg-white"}`}
                  />
                  {project.kindLabel}
                </span>
              </div>
              <div>
                <h3 className="font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-[0.95] tracking-[-0.025em]">
                  {project.poster.split("\n").map((l, i) => (
                    <span key={i} className="block">{l}</span>
                  ))}
                </h3>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-medium backdrop-blur">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative col-span-1 overflow-y-auto p-5 md:col-span-3 md:p-7">
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full border border-border bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-muted"
            >
              Close ✕
            </button>
            <div className="mt-4 grid grid-cols-3 gap-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <div><div>Role</div><div className="mt-1 text-foreground">{project.role}</div></div>
              <div><div>Year</div><div className="mt-1 text-foreground">{project.year}</div></div>
              <div><div>Focus</div><div className="mt-1 text-foreground">{project.sub}</div></div>
            </div>

            <div
              className={`mt-6 rounded-2xl border p-4 text-[13.5px] leading-relaxed ${
                project.kind === "real"
                  ? "border-emerald-500/30 bg-emerald-500/5 text-foreground/85"
                  : "border-dashed border-primary/40 bg-primary/5 text-foreground/85"
              }`}
            >
              <div className="mb-1 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {project.kind === "real" ? "Project context" : "Case study context"}
              </div>
              {project.context}
            </div>

            <h4 className="mt-8 font-display text-2xl tracking-[-0.02em]">Overview</h4>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">{project.summary}</p>

            <h4 className="mt-8 font-display text-2xl tracking-[-0.02em]">The problem</h4>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{project.problem}</p>

            <h4 className="mt-8 font-display text-2xl tracking-[-0.02em]">What I did</h4>
            <ul className="mt-3 space-y-2">
              {project.work.map((w) => (
                <li key={w} className="flex gap-3 text-[14.5px] text-foreground/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-8 font-display text-2xl tracking-[-0.02em]">
              {project.kind === "real" ? "What happened after ship" : "What this case study demonstrates"}
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {project.outcome.map((o, i) => (
                <div key={i} className="rounded-2xl border border-border bg-muted/40 p-4 text-[13.5px] leading-snug text-foreground/90">
                  {o}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   PROBLEMS I LOVE SOLVING — interactive problem board
   ============================================================ */
type ProblemCard = {
  id: string;
  problem: string;
  category: string;
  accent: string;      // hex
  soft: string;        // soft bg tint hex/rgba
  size: "sm" | "md" | "lg";
  col: number;         // 1..12 column start (md)
  span: number;        // md col span
  rot: number;         // rotation deg
  y: number;           // vertical offset px
  approach: string;
  process: string;
  solution: string;
  linkedProject?: { label: string; anchor: string };
};

const PROBLEMS: ProblemCard[] = [
  {
    id: "trust",
    problem: "Users don't trust payment experiences.",
    category: "Fintech UX",
    accent: "#4F46E5", soft: "#EEF0FF",
    size: "lg", col: 1, span: 5, rot: -1.5, y: 0,
    approach: "Users feel anxiety when transactions fail or payment states are unclear — every ambiguous second erodes trust.",
    process: "Mapped the full transaction lifecycle, redesigned confirm/failure/pending states, and made every state visible with plain-language microcopy.",
    solution: "A payment flow that feels transparent by default — clear status, honest errors, and a way back for every wrong turn.",
    linkedProject: { label: "View OneTap concept case study", anchor: "#projects" },
  },
  {
    id: "complex",
    problem: "Complex financial products feel overwhelming.",
    category: "Fintech Product Design",
    accent: "#10B981", soft: "#E7FBF3",
    size: "md", col: 6, span: 4, rot: 1.2, y: 30,
    approach: "Finance tooling drowns users in tables, tabs, and jargon before they can make one decision.",
    process: "Rebuilt the homepage narrative around a single question — 'what should I do next?' — and layered detail on demand.",
    solution: "A homepage that reads like a story a founder can absorb in 15 seconds.",
    linkedProject: { label: "View LUCA Plus (live client project)", anchor: "#projects" },
  },
  {
    id: "ai",
    problem: "AI products often confuse users.",
    category: "AI UX",
    accent: "#8B5CF6", soft: "#F1ECFE",
    size: "md", col: 10, span: 3, rot: -2, y: 12,
    approach: "AI outputs feel like a black box — users don't know what to ask, what to trust, or what to do next.",
    process: "Designed guided prompts, streaming response states, and explainable citations so the AI feels like a knowledgeable friend.",
    solution: "An AI copilot that shows its thinking and hands control back to the user at every step.",
    linkedProject: { label: "View PropFlop AI (real product project)", anchor: "#projects" },
  },
  {
    id: "discover",
    problem: "People struggle to discover the right learning opportunities.",
    category: "Marketplace UX",
    accent: "#FF7A59", soft: "#FFEDE4",
    size: "md", col: 1, span: 4, rot: 1.8, y: 40,
    approach: "Category-based IA forced users to know what they wanted before they could find it.",
    process: "Rebuilt discovery around intent — outcomes, time-to-learn, and skill level — with cards that answer 'why this, why now'.",
    solution: "Workshop discovery that feels curated, not catalog.",
    linkedProject: { label: "View SkillNest concept case study", anchor: "#projects" },
  },
  {
    id: "clutter",
    problem: "Users abandon products when information feels cluttered.",
    category: "Information Architecture",
    accent: "#00D4FF", soft: "#E1F8FF",
    size: "md", col: 5, span: 4, rot: -1, y: 60,
    approach: "Every screen tried to do everything — nothing had priority, so users chose nothing.",
    process: "Ran content audits, cut 40% of surface area, and rebuilt hierarchy around one primary action per screen.",
    solution: "Screens that feel calm — with the next step always the most obvious thing on the page.",
  },
  {
    id: "value",
    problem: "Businesses lose conversions because users don't understand the value.",
    category: "Product Strategy",
    accent: "#F59E0B", soft: "#FFF3D6",
    size: "sm", col: 9, span: 4, rot: 2.2, y: 46,
    approach: "Feature-led pages showed 'what' before answering 'why should I care'.",
    process: "Rewrote positioning around a single before/after promise, and rebuilt hero flows to prove it in one scroll.",
    solution: "Landing experiences where the value is understood before the pricing is read.",
  },
];

// Related-problem connections drawn behind the cards
const CONNECTIONS: Array<[string, string]> = [
  ["trust", "complex"],
  ["complex", "clutter"],
  ["ai", "clutter"],
  ["discover", "value"],
  ["clutter", "value"],
];

function SceneProblems({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  const [openId, setOpenId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const [lines, setLines] = useState<Array<{ id: string; x1: number; y1: number; x2: number; y2: number; a: string; b: string }>>([]);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [isMd, setIsMd] = useState(false);
  const open = PROBLEMS.find((p) => p.id === openId) || null;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsMd(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Compute connection line positions relative to the board
  const recomputeLines = () => {
    const board = boardRef.current;
    if (!board) return;
    const brect = board.getBoundingClientRect();
    const next = CONNECTIONS.map(([a, b], i) => {
      const ea = cardRefs.current[a];
      const eb = cardRefs.current[b];
      if (!ea || !eb) return null;
      const ra = ea.getBoundingClientRect();
      const rb = eb.getBoundingClientRect();
      return {
        id: `${a}-${b}-${i}`,
        a, b,
        x1: ra.left - brect.left + ra.width / 2,
        y1: ra.top - brect.top + ra.height / 2,
        x2: rb.left - brect.left + rb.width / 2,
        y2: rb.top - brect.top + rb.height / 2,
      };
    }).filter(Boolean) as typeof lines;
    setLines(next);
  };

  useEffect(() => {
    recomputeLines();
    const ro = new ResizeObserver(recomputeLines);
    if (boardRef.current) ro.observe(boardRef.current);
    window.addEventListener("scroll", recomputeLines, { passive: true });
    window.addEventListener("resize", recomputeLines);
    const t = setTimeout(recomputeLines, 400);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", recomputeLines);
      window.removeEventListener("resize", recomputeLines);
      clearTimeout(t);
    };
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const b = boardRef.current;
    if (!b) return;
    const r = b.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setParallax({ x: nx * 14, y: ny * 14 });
  };

  const sizeMap: Record<ProblemCard["size"], string> = {
    sm: "min-h-[180px]",
    md: "min-h-[220px]",
    lg: "min-h-[260px]",
  };

  return (
    <section
      id="problems"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-16 md:py-20"
      style={{ backgroundColor: "#F8F7F4" }}
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <SceneLabel n="05" title="Scene Five — Problems" />
            <Reveal>
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.02] tracking-[-0.035em]">
                Problems<br />I love solving.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                The best products aren't defined by features. They're defined by the problems they solve. Explore the challenges I've worked on across fintech, AI, marketplace, and digital products.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-wrap gap-2">
                {["Fintech UX", "AI UX", "Marketplaces", "IA", "Strategy"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[rgba(17,24,39,0.08)] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <div
              ref={boardRef}
              onMouseMove={onMove}
              onMouseLeave={() => setParallax({ x: 0, y: 0 })}
              className="relative"
            >
              {/* Connection lines */}
              <svg
                aria-hidden
                className="pointer-events-none absolute inset-0 h-full w-full"
                style={{ zIndex: 0 }}
              >
                <defs>
                  <linearGradient id="probLine" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.5" />
                  </linearGradient>
                </defs>
                {lines.map((l) => {
                  const active =
                    hoverId && (hoverId === l.a || hoverId === l.b);
                  return (
                    <line
                      key={l.id}
                      x1={l.x1}
                      y1={l.y1}
                      x2={l.x2}
                      y2={l.y2}
                      stroke="url(#probLine)"
                      strokeWidth={active ? 1.6 : 1}
                      strokeDasharray="4 6"
                      style={{
                        opacity: active ? 0.9 : 0.28,
                        transition: "opacity 220ms ease, stroke-width 220ms ease",
                      }}
                    />
                  );
                })}
              </svg>

              <div className="relative z-10 grid grid-cols-12 gap-4 md:gap-5">
                {PROBLEMS.map((p, i) => (
                  <motion.button
                    key={p.id}
                    ref={(el) => { cardRefs.current[p.id] = el; }}
                    onClick={() => setOpenId(p.id)}
                    onMouseEnter={() => setHoverId(p.id)}
                    onMouseLeave={() => setHoverId(null)}
                    initial={{ opacity: 0, y: 24, rotate: p.rot }}
                    whileInView={{ opacity: 1, y: p.y, rotate: p.rot }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ type: "spring", stiffness: 220, damping: 22, delay: i * 0.06 }}
                    whileHover={{ scale: 1.035, rotate: 0, y: p.y - 6 }}
                    animate={{
                      x: parallax.x * (i % 2 === 0 ? 1 : -1) * 0.4,
                      y: p.y + parallax.y * (i % 3 === 0 ? 0.6 : 0.3),
                    }}
                    className={`group col-span-12 sm:col-span-6 relative flex flex-col justify-between overflow-hidden rounded-[24px] border bg-white p-6 text-left ${sizeMap[p.size]}`}
                    style={{
                      borderColor: "rgba(17,24,39,0.08)",
                      boxShadow: "0 20px 40px -24px rgba(17,24,39,0.18), 0 4px 12px -6px rgba(17,24,39,0.06)",
                      gridColumn: isMd ? `${p.col} / span ${p.span}` : undefined,
                    }}
                  >
                    {/* Soft accent glow */}
                    <div
                      aria-hidden
                      className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ background: `radial-gradient(circle, ${p.soft}, transparent 70%)` }}
                    />
                    {/* Accent bar */}
                    <div className="relative flex items-center gap-3">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: p.accent, boxShadow: `0 0 12px ${p.accent}` }}
                      />
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                        {p.category}
                      </span>
                    </div>

                    <p
                      className="relative mt-4 font-display text-[clamp(0.95rem,1.15vw,1.1rem)] leading-[1.15] tracking-[-0.02em] text-foreground transition-colors"
                      style={{
                        backgroundImage: `linear-gradient(90deg, ${p.accent}, ${p.accent})`,
                        backgroundRepeat: "no-repeat",
                        backgroundSize: hoverId === p.id ? "100% 30%" : "0% 30%",
                        backgroundPosition: "0 88%",
                        transition: "background-size 400ms cubic-bezier(0.2,0.8,0.2,1)",
                      }}
                    >
                      "{p.problem}"
                    </p>

                    <div className="relative mt-5 flex items-center justify-between">
                      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground/80">
                        {p.linkedProject ? "Linked project" : "Design principle"}
                      </span>
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300"
                        style={{
                          borderColor: "rgba(17,24,39,0.1)",
                          color: p.accent,
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M3 7h8m0 0L7 3m4 4L7 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>

                    {/* Preview accent line on hover */}
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                      style={{ background: `linear-gradient(90deg, ${p.accent}, transparent)` }}
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Final message */}
        <Reveal delay={0.1}>
          <div className="mt-14 border-t border-[rgba(17,24,39,0.08)] pt-12 text-center md:mt-16">
            <p className="mx-auto max-w-3xl font-display text-[clamp(1.05rem,1.5vw,1.35rem)] leading-[1.2] tracking-[-0.025em] text-foreground">
              I don't start with screens. I start with problems.
              <span className="text-muted-foreground"> The interface is simply the outcome of solving them.</span>
            </p>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
            onClick={() => setOpenId(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[28px] border bg-white shadow-[0_50px_100px_-30px_rgba(17,24,39,0.4)]"
              style={{ borderColor: "rgba(17,24,39,0.08)" }}
            >
              <div
                className="relative p-5 md:p-6"
                style={{
                  background: `linear-gradient(135deg, ${open.soft}, #ffffff 70%)`,
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: open.accent, boxShadow: `0 0 12px ${open.accent}` }}
                  />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    {open.category}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[clamp(1.2rem,1.9vw,1.6rem)] leading-[1.1] tracking-[-0.03em]">
                  "{open.problem}"
                </h3>
              </div>

              <div className="space-y-8 p-5 md:p-6">
                {[
                  { label: "How I approached it", body: open.approach },
                  { label: "Design process", body: open.process },
                  { label: "Final solution", body: open.solution },
                ].map((step, idx) => (
                  <div key={step.label} className="flex gap-5">
                    <div className="flex flex-col items-center">
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold"
                        style={{ backgroundColor: open.soft, color: open.accent }}
                      >
                        0{idx + 1}
                      </span>
                      {idx < 2 && <span className="mt-2 h-full w-px bg-[rgba(17,24,39,0.1)]" />}
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                        {step.label}
                      </div>
                      <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  {open.linkedProject ? (
                    <a
                      href={open.linkedProject.anchor}
                      onClick={() => setOpenId(null)}
                      className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                      style={{ backgroundColor: open.accent }}
                    >
                      {open.linkedProject.label}
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M3 7h8m0 0L7 3m4 4L7 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  ) : (
                    <span className="text-[12px] uppercase tracking-[0.22em] text-muted-foreground">
                      A principle applied across projects
                    </span>
                  )}
                  <button
                    onClick={() => setOpenId(null)}
                    className="rounded-full border border-[rgba(17,24,39,0.1)] px-5 py-3 text-sm font-semibold text-foreground/70 hover:bg-muted/60"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ============================================================
   TIMELINE — snake path of career milestones
   ============================================================ */
const JOURNEY = [
  { org: "Engineer Sahab Education", role: "UI/UX Designer Intern (AI)", note: "First AI-adjacent product work — dashboards and learning flows." },
  { org: "SkillNest (concept)", role: "Self-initiated marketplace case study", note: "Explored discovery UX — rebuilt IA and cards around user intent, not category taxonomy." },
  { org: "Averybit Solution Pvt Ltd", role: "UI/UX Designer (current)", note: "Product design across fintech and AI clients — from research to shipped screens." },
  { org: "LUCA Plus (client · live)", role: "Homepage experience & marketing system", note: "Real client engagement — rewrote the story a founder reads in 15 seconds." },
  { org: "PropFlop AI (real product)", role: "AI copilot product experience", note: "Made an AI product feel like a knowledgeable friend, not a black box." },
];

function SceneTimeline({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  return (
    <section
      id="timeline"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <SceneLabel n="06" title="Scene Six — The Journey" />
        <Reveal>
          <h2 className="font-display text-[clamp(1.5rem,3.2vw,2.8rem)] leading-[1.02] tracking-[-0.03em]">
            Follow the snake.<br />
            <span className="text-muted-foreground/60">It knows where I've been.</span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full text-primary/25"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <motion.path
              d="M 8 10 C 60 20, 20 35, 92 45 S 30 65, 8 78 S 60 90, 92 96"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              strokeDasharray="1.4 1.4"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.4, ease: "easeInOut" }}
            />
          </svg>

          <div className="relative space-y-10">
            {JOURNEY.map((j, i) => (
              <Reveal key={j.org} delay={i * 0.08}>
                <div
                  className={`relative flex flex-col gap-4 md:flex-row md:items-center ${
                    i % 2 === 0 ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  <div className="max-w-md rounded-3xl border border-border bg-white p-6 shadow-[0_10px_40px_-25px_rgba(17,24,39,0.25)]">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                        {i + 1}
                      </span>
                      <span>{j.org}</span>
                    </div>
                    <div className="mt-3 font-display text-xl tracking-[-0.02em]">{j.role}</div>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{j.note}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CORE — secret unlock section
   ============================================================ */
function SceneCore({ unlocked }: { unlocked: boolean }) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 md:py-24"
      style={{
        background:
          "radial-gradient(1000px 500px at 50% 20%, rgba(79,70,229,0.08), transparent 60%), radial-gradient(800px 400px at 80% 80%, rgba(0,212,255,0.08), transparent 60%)",
      }}
    >
      <div className="mx-auto max-w-[1100px] px-6 text-center md:px-10">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em]">
            <span className={`h-2 w-2 rounded-full ${unlocked ? "bg-emerald-500" : "bg-muted-foreground"} animate-pulse-glow`} />
            {unlocked ? "You found the core" : "Explore the work to unlock"}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 font-display text-[clamp(1.8rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.035em]">
            I don't design screens.<br />
            I design <span className="italic text-primary">confidence.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            Whether it's a payment flow, an AI dashboard, or a marketplace platform,
            my job is to help users make decisions faster — and help teams ship without arguing about pixels.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:hello@bhupendra.design"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-4 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-glow" />
              hello@bhupendra.design
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#hero"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-4 text-sm font-semibold text-foreground hover:bg-muted"
            >
              ↑ Back to top
            </a>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
          {["Figma", "FigJam", "Adobe Suite", "Notion"].map((tool) => (
            <div key={tool} className="rounded-2xl border border-border bg-white/70 px-4 py-3 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground backdrop-blur">
              {tool}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer className="border-t border-border bg-white/60 py-8 backdrop-blur">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-3 px-6 text-[12.5px] text-muted-foreground md:flex-row md:px-10">
        <div>© {new Date().getFullYear()} Bhupendra Rajput · Designed & built in Figma + code.</div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-foreground">LinkedIn</a>
          <a href="#" className="hover:text-foreground">Dribbble</a>
          <a href="#" className="hover:text-foreground">Read.cv</a>
        </div>
      </div>
    </footer>
  );
}

// Silence unused-import warnings in strict configs
export const __unused = { useMemo, useTransform };