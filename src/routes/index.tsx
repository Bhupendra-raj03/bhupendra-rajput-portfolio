import { createFileRoute } from "@tanstack/react-router";
import onetapCover from "@/assets/onetap-cover.png.asset.json";
import skillnestCover from "@/assets/skillnest-cover.png.asset.json";
import lucaCover from "@/assets/luca-cover-v2.png.asset.json";
import lucaHomepage from "@/assets/luca-plus-homepage.png.asset.json";
import lucaPoster from "@/assets/luca-poster.png.asset.json";
import propflopCover from "@/assets/propflop-cover-v2.png.asset.json";
import propfloWebsite from "@/assets/propflo-website.png.asset.json";
import bhupendraPortrait from "@/assets/bhupendra-portrait.png.asset.json";
import problemFrameAsset from "@/assets/problem-frame.png.asset.json";
import designFrameAsset from "@/assets/design-frame.png.asset.json";
import resultFrameAsset from "@/assets/result-frame.png.asset.json";
import researchFrameAsset from "@/assets/research-frame.png.asset.json";
import { Copy, Check } from "lucide-react";
import cvAsset from "@/assets/Bhupendra_Rajput_CV.pdf.asset.json";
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
  head: () => ({
    links: [
      { rel: "canonical", href: "https://bhupendra-rajput-portfolio.lovable.app/" },
      { rel: "preload", as: "image", href: bhupendraPortrait.url, fetchpriority: "high" },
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
          knowsAbout: [
            "UI/UX Design",
            "Fintech UX",
            "AI Product Design",
            "Design Systems",
            "UX Strategy",
          ],
          sameAs: [
            "https://www.linkedin.com/in/bhupendra-rajput",
          ],
        }),
      },
    ],
  }),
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
  // Snake entry overlay removed — recruiters land directly on the hero.
  const [entered, setEntered] = useState(true);

  return <PortfolioInner visited={visited} entered={entered} setEntered={setEntered} setVisited={setVisited} />;
}

function CursorTrail() {
  const WORDS = ["UX", "AI", "Figma", "Design", "Research", "Systems", "Product", "Fintech", "Flow", "Craft"];
  const [pts, setPts] = useState<Array<{ x: number; y: number; id: number; word: string }>>([]);
  const idRef = useRef(0);
  const lastRef = useRef({ x: 0, y: 0, t: 0 });
  const wordIdxRef = useRef(0);

  useEffect(() => {
    const emit = (cx: number, cy: number) => {
      const now = performance.now();
      const { x, y, t } = lastRef.current;
      const d = Math.hypot(cx - x, cy - y);
      if (d < 30 && now - t < 80) return;
      lastRef.current = { x: cx, y: cy, t: now };
      const id = ++idRef.current;
      const word = WORDS[wordIdxRef.current++ % WORDS.length];
      setPts((prev) => {
        const next = [...prev, { x: cx, y: cy, id, word }];
        return next.length > 14 ? next.slice(next.length - 14) : next;
      });
      window.setTimeout(() => {
        setPts((prev) => prev.filter((p) => p.id !== id));
      }, 900);
    };
    const onPointer = (e: PointerEvent) => emit(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0] ?? e.changedTouches[0];
      if (t) emit(t.clientX, t.clientY);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchstart", onTouch);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden>
      {pts.map((p, i) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 0.85, scale: 0.6, x: p.x, y: p.y }}
          animate={{ opacity: 0, scale: 1.1, y: p.y - 24 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 select-none text-[10.5px] font-semibold uppercase tracking-[0.22em]"
          style={{
            color: i % 2 === 0 ? "var(--primary)" : "var(--accent, #00D4FF)",
            textShadow: "0 0 12px rgba(79,70,229,0.35)",
          }}
        >
          {p.word}
        </motion.span>
      ))}
    </div>
  );
}

function PortfolioInner({
  visited,
  entered,
  setEntered,
  setVisited,
}: {
  visited: Set<string>;
  entered: boolean;
  setEntered: (v: boolean) => void;
  setVisited: React.Dispatch<React.SetStateAction<Set<string>>>;
}) {

  // Always start the portfolio at the very top on load / after entry.
  // Also disable browser scroll restoration so refreshes don't jump mid-page.
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  const markVisited = (id: string) => {
    setVisited((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <div className="relative min-h-[85vh] bg-background text-foreground grain-overlay">
      {entered && <CursorTrail />}

      <TopNav visitedCount={visited.size} />
      <main>
        <SceneHero onView={() => markVisited("hero")} />
        <SceneProjects onView={() => markVisited("projects")} />
        <SceneWhyMatter onView={() => markVisited("why-matter")} />
        <SceneAbout onView={() => markVisited("about")} />
        <SceneWhyHire onView={() => markVisited("why")} />
        <SceneStoryboard onView={() => markVisited("storyboard")} />
        <SceneProblems onView={() => markVisited("problems")} />
        <SceneTimeline onView={() => markVisited("timeline")} />
        <SceneTools onView={() => markVisited("tools")} />
        <SceneCore unlocked={visited.has("projects")} />
      </main>
      <Footer />
    </div>
  );
}

/* ============================================================
   ENTRY OVERLAY
   ============================================================ */
function EntryOverlay({ onEnter }: { onEnter: () => void }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);
  const [trail, setTrail] = useState<Array<{ x: number; y: number }>>([]);
  const [foods, setFoods] = useState<Array<{ id: number; x: number; y: number; label: string }>>([]);
  const [score, setScore] = useState(0);
  const [growth, setGrowth] = useState(0);
  const targetRef = useRef({ x: -9999, y: -9999 });
  const segRef = useRef<Array<{ x: number; y: number }>>([]);
  const rafRef = useRef<number | null>(null);
  const foodIdRef = useRef(1);
  const hasInputRef = useRef(false);
  const lastInputAtRef = useRef(0);
  const autoAngleRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  const [hintVisible, setHintVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setHintVisible(false), 4500);
    return () => clearTimeout(t);
  }, []);

  const FOOD_WORDS = [
    "UX", "AI", "UI", "Figma", "Product", "Research", "Systems",
    "Fintech", "Prototype", "Users", "Strategy", "Testing",
  ];

  // spawn food avoiding center card
  const spawnFood = () => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cRect = centerRef.current?.getBoundingClientRect();
    for (let tries = 0; tries < 30; tries++) {
      const x = 60 + Math.random() * (rect.width - 120);
      const y = 60 + Math.random() * (rect.height - 120);
      if (cRect) {
        const pad = 40;
        const inCenter =
          x > cRect.left - rect.left - pad &&
          x < cRect.right - rect.left + pad &&
          y > cRect.top - rect.top - pad &&
          y < cRect.bottom - rect.top + pad;
        if (inCenter) continue;
      }
      const label = FOOD_WORDS[Math.floor(Math.random() * FOOD_WORDS.length)];
      setFoods((prev) => [...prev, { id: foodIdRef.current++, x, y, label }]);
      return;
    }
  };

  // seed initial foods
  useEffect(() => {
    const t = setTimeout(() => {
      for (let i = 0; i < 5; i++) spawnFood();
    }, 200);
    const interval = setInterval(() => {
      setFoods((prev) => (prev.length < 8 ? prev : prev));
      spawnFood();
    }, 2200);
    return () => {
      clearTimeout(t);
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // rAF snake loop — dt-compensated for consistent feel across refresh rates
  useEffect(() => {
      const baseLen = 10;
    const MAX_LEN = 15 * 2;
    let lastTime = performance.now();
    const loop = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      const dt = Math.min(rawDt, 0.05); // cap at 20fps so tab-switch doesn't snap
      lastTime = now;

      if (pausedRef.current) {
        rafRef.current = requestAnimationFrame(loop);
        return;
      }

      // viewport scale factor: normalize feel across screen sizes
      const viewportScale = Math.min(window.innerWidth, window.innerHeight) / 1080;
      const scale = Math.max(0.65, Math.min(1.35, viewportScale));

      const targetLen = Math.min(baseLen + growth * 2, MAX_LEN);
      const segs = segRef.current;
      if (segs.length === 0) {
        for (let i = 0; i < targetLen; i++) segs.push({ ...targetRef.current });
      }
      while (segs.length < targetLen) segs.push({ ...segs[segs.length - 1] });
      if (segs.length > targetLen) segs.length = targetLen;

      // head: snappy but smooth (time constant ~70ms, scaled by viewport)
      const headTC = 0.07 / scale;
      const headK = 1 - Math.exp(-dt / headTC);
      segs[0].x += (targetRef.current.x - segs[0].x) * headK;
      segs[0].y += (targetRef.current.y - segs[0].y) * headK;

      // body: tight follow for precise turns (time constant ~50ms)
      const bodyTC = 0.05 / scale;
      const bodyK = 1 - Math.exp(-dt / bodyTC);
      for (let i = 1; i < segs.length; i++) {
        segs[i].x += (segs[i - 1].x - segs[i].x) * bodyK;
        segs[i].y += (segs[i - 1].y - segs[i].y) * bodyK;
      }

      // collision: food
      const head = segs[0];
      setFoods((prev) => {
        let eaten = 0;
        const next = prev.filter((f) => {
          const d = Math.hypot(head.x - f.x, head.y - f.y);
          if (d < 26) { eaten++; return false; }
          return true;
        });
        if (eaten > 0) {
          setScore((s) => s + eaten * 10);
          setGrowth((g) => g + eaten);
        }
        return next;
      });

      setTrail(segs.map((s) => ({ x: s.x, y: s.y })));
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [growth]);

  useEffect(() => {
    const setFromClient = (clientX: number, clientY: number) => {
      if (pausedRef.current) return;
      const rect = wrapRef.current?.getBoundingClientRect();
      if (!rect) return;
      targetRef.current = { x: clientX - rect.left, y: clientY - rect.top };
      hasInputRef.current = true;
      lastInputAtRef.current = performance.now();
    };
    const onMouse = (e: MouseEvent) => setFromClient(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0] ?? e.changedTouches[0];
      if (t) setFromClient(t.clientX, t.clientY);
      // prevent iOS/Android scroll / pull-to-refresh while playing
      if (e.cancelable) e.preventDefault();
    };
    const onPointer = (e: PointerEvent) => setFromClient(e.clientX, e.clientY);
    const el = wrapRef.current;
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    // touch listeners on the element itself with passive:false so we can
    // preventDefault and stop the page from scrolling on iOS/Android.
    el?.addEventListener("touchstart", onTouch, { passive: false });
    el?.addEventListener("touchmove", onTouch, { passive: false });
    // also on window as a safety net
    window.addEventListener("touchstart", onTouch as EventListener, { passive: true });
    window.addEventListener("touchmove", onTouch as EventListener, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      el?.removeEventListener("touchstart", onTouch);
      el?.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchstart", onTouch as EventListener);
      window.removeEventListener("touchmove", onTouch as EventListener);
    };
  }, []);

  // Auto-orbit: when no cursor/touch input (mobile idle, or before first touch),
  // drive the snake in a smooth ellipse around the centre so it's always alive.
  // Auto-orbit only when idle: no cursor/touch input for > 2.5s.
  // On mobile, once the user taps once we keep the snake heading to that
  // last point until they tap again — no unwanted auto-orbit interrupts play.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const rect = wrapRef.current?.getBoundingClientRect();
      const idleFor = now - lastInputAtRef.current;
      if (rect && (!hasInputRef.current || idleFor > 2500)) {
        autoAngleRef.current += dt * 0.6;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rx = Math.min(rect.width, 700) * 0.34;
        const ry = Math.min(rect.height, 520) * 0.32;
        targetRef.current = {
          x: cx + Math.cos(autoAngleRef.current) * rx,
          y: cy + Math.sin(autoAngleRef.current * 1.15) * ry,
        };
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
      className="fixed inset-0 z-[80] overflow-hidden"
      style={{
        backgroundColor: "#F0EDE6",
        backgroundImage:
          "linear-gradient(to right, rgba(79,70,229,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(79,70,229,0.07) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        touchAction: "none",
        overscrollBehavior: "none",
        WebkitUserSelect: "none",
        userSelect: "none",
      }}
    >

      {/* HUD — compact, unobtrusive */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-4 md:px-10 md:py-5">
        <div className="hidden items-center gap-2 md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--primary)] animate-pulse-glow" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            Snake · Optional
          </span>
        </div>
        <div className="ml-auto flex items-center gap-2 opacity-70">
          <span
            className="font-mono text-[11px] font-medium tabular-nums text-muted-foreground"
            style={{ minWidth: 48, textAlign: "right" }}
          >
            {String(score).padStart(5, "0")}
          </span>
          <button
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume snake" : "Pause snake"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white/70 text-foreground/80 shadow-sm backdrop-blur transition-colors hover:bg-white"
          >
            {paused ? (
              <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M0 0l10 6-10 6V0z"/></svg>
            ) : (
              <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><rect x="0" y="0" width="3" height="12"/><rect x="7" y="0" width="3" height="12"/></svg>
            )}
          </button>
        </div>
      </div>

      {/* Snake playfield — full screen, non-blocking */}
      <div
        ref={wrapRef}
        className="absolute inset-0 cursor-none"
        style={{ touchAction: "none" }}
      >
        {/* Snake body — cute Nokia-inspired rounded pixel segments */}
        {(() => {
          const STEP = 2;
          const segments: Array<{ x: number; y: number; i: number }> = [];
          for (let i = 0; i < trail.length; i += STEP) {
            segments.push({ x: trail[i].x, y: trail[i].y, i });
          }
          const head = segments[0];
          const next = segments[1] ?? head;
          const dx = head ? head.x - next.x : 1;
          const dy = head ? head.y - next.y : 0;
          const facingX = Math.abs(dx) >= Math.abs(dy) ? Math.sign(dx) || 1 : 0;
          const facingY = Math.abs(dy) > Math.abs(dx) ? Math.sign(dy) || 0 : 0;
          return (
            <div className="pointer-events-none absolute inset-0">
              {segments.slice(1).reverse().map((b, idx, arr) => {
                const t = arr.length > 0 ? idx / arr.length : 0;
                const size = 8 + Math.round(t * 10);
                const isHeadside = t > 0.7;
                return (
                  <span
                    key={`seg-${b.i}`}
                    className="absolute -translate-x-1/2 -translate-y-1/2 select-none"
                    style={{
                      left: b.x,
                      top: b.y,
                      width: size,
                      height: size,
                      borderRadius: 5,
                      background: isHeadside
                        ? "linear-gradient(135deg,#4F46E5,#6366F1)"
                        : "linear-gradient(135deg,#818CF8,#A5B4FC)",
                      boxShadow:
                        "0 2px 0 rgba(79,70,229,0.25), inset 0 -2px 0 rgba(17,24,39,0.12), inset 0 2px 0 rgba(255,255,255,0.4)",
                      opacity: 0.5 + t * 0.5,
                    }}
                  />
                );
              })}
              {head && (
                <span
                  className="absolute -translate-x-1/2 -translate-y-1/2 select-none"
                  style={{
                    left: head.x,
                    top: head.y,
                    width: 22,
                    height: 22,
                    borderRadius: 7,
                    background: "linear-gradient(135deg,#4F46E5,#4338CA)",
                    boxShadow:
                      "0 3px 0 rgba(67,56,202,0.35), inset 0 -2px 0 rgba(17,24,39,0.18), inset 0 2px 0 rgba(255,255,255,0.42), 0 0 18px rgba(79,70,229,0.4)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                  }}
                >
                  <span
                    className="inline-block rounded-full bg-white"
                    style={{
                      width: 4,
                      height: 4,
                      transform: `translate(${facingX * 1.5}px, ${facingY * 1.5}px)`,
                    }}
                  />
                  <span
                    className="inline-block rounded-full bg-white"
                    style={{
                      width: 4,
                      height: 4,
                      transform: `translate(${facingX * 1.5}px, ${facingY * 1.5}px)`,
                    }}
                  />
                </span>
              )}
            </div>
          );
        })()}

        {/* Food pellets — word tokens */}
        <AnimatePresence>
          {foods.map((f) => (
            <motion.div
              key={f.id}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 select-none"
              style={{ left: f.x, top: f.y }}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.6 }}
              transition={{ duration: 0.3 }}
            >
              <div
                className="rounded-full border border-white/70 px-2.5 py-1 backdrop-blur-md"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  boxShadow: "0 8px 24px -12px rgba(79,70,229,0.35)",
                }}
              >
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: "linear-gradient(135deg,#FF6B6B,#FFD93D)" }} />
                  <span className="font-mono text-[10px] font-semibold tracking-wide text-foreground">
                    {f.label}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Center content — no card, directly on background */}
        <div
          ref={centerRef}
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center"
        >
          <div className="text-[10.5px] font-semibold uppercase tracking-[0.32em] text-muted-foreground">
            Portfolio · 2026
          </div>
          <div className="mt-4 font-display text-[clamp(2rem,5.4vw,5rem)] leading-[0.95] tracking-[-0.035em] text-foreground">
            BHUPENDRA RAJPUT
          </div>
          <div className="mt-3 font-display text-[clamp(0.95rem,1.4vw,1.25rem)] text-muted-foreground">
            UI/UX Designer
          </div>
          <div className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.32em] text-muted-foreground">
            Fintech · AI · Product Design
          </div>
          <button
            onClick={onEnter}
            onPointerDown={(e) => { e.stopPropagation(); }}
            onPointerUp={(e) => { e.stopPropagation(); onEnter(); }}
            onTouchEnd={(e) => { e.stopPropagation(); e.preventDefault(); onEnter(); }}
            className="pointer-events-auto mt-7 inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.24em] text-white shadow-[0_20px_60px_-15px_rgba(79,70,229,0.6)] transition-transform hover:scale-[1.03] active:scale-[0.97]"
            style={{ background: "linear-gradient(135deg,#4F46E5,#00D4FF)" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse-glow" />
            Enter the Portfolio
            <span>→</span>
          </button>
          {hintVisible && (
            <>
              <div className="pointer-events-none mt-5 flex justify-center md:hidden">
                <div
                  className="inline-flex items-center gap-2 rounded-full border border-indigo-200/70 bg-white/80 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-indigo-600/90 shadow-[0_10px_30px_-15px_rgba(79,70,229,0.4)] backdrop-blur"
                >
                  <span className="text-sm leading-none">👆</span>
                  Swipe to play (optional)
                </div>
              </div>
              <div className="mt-5 hidden text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground md:block">
                Move your cursor to play · Optional
              </div>
            </>
          )}
        </div>
      </div>


      {/* Pause overlay */}
      {paused && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
          <button
            onClick={() => setPaused(false)}
            className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.24em] text-foreground shadow-2xl"
          >
            <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor"><path d="M0 0l10 6-10 6V0z"/></svg>
            Resume
          </button>
        </div>
      )}
    </motion.div>
  );
}


/* ============================================================
   TOP NAV
   ============================================================ */
const NAV_ITEMS = [
  { id: "hero", label: "Intro" },
  { id: "projects", label: "Work" },
  { id: "why-matter", label: "Case Studies" },
  { id: "storyboard", label: "Process" },
  { id: "about", label: "About" },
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
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 z-[65] -translate-x-1/2 px-3 w-[min(100%,960px)]"
    >
      <nav className="liquid-glass flex items-center gap-1 rounded-full px-2 py-1.5">
        <a href="#hero" className="mr-1 flex items-center gap-2 rounded-full px-3 py-1.5 text-white">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse-glow" />
            <span className="relative inline-block h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[13px] font-semibold tracking-tight">Bhupendra</span>
        </a>
        <div className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.slice(1, -1).map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                active === it.id ? "text-white" : "text-white/60 hover:text-white"
              }`}
            >
              {active === it.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative">{it.label}</span>
            </a>
          ))}
          <a
            href="#contact"
            className={`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
              active === "contact" ? "text-white" : "text-white/60 hover:text-white"
            }`}
          >
            <span className="relative">Contact</span>
          </a>
        </div>
        <a
          href={cvAsset.url}
          download="Bhupendra_Rajput_UI_UX_Designer.pdf"
          className="ml-auto md:ml-1 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-black transition-transform hover:scale-[1.03]"
        >
          Download CV
        </a>
      </nav>
    </motion.header>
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
    <div className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
      <span className="tabular-nums text-primary">{n}</span>
      <span className="h-px w-8 bg-border" />
      <span>{title}</span>
    </div>
  );
}

/* ============================================================
   HERO — asymmetrical, huge typography + floating card
   ============================================================ */
function SceneHero({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  return (
    <section
      id="hero"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[hsl(201_100%_13%)] text-white"
      style={{ fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Background video — no overlays, no gradients */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
        className="absolute inset-0 z-0 h-full w-full object-cover animate-hero-zoom"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1200px] flex-col items-center justify-center px-6 pt-28 pb-24 text-center md:px-10">
        {/* Small label */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-[10.5px] font-medium uppercase tracking-[0.28em] text-white/70"
        >
          Product Designer <span className="mx-2 text-white/40">•</span> Averybit Solutions
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-instrument text-white"
          style={{
            fontFamily: "'Instrument Serif', serif",
            fontSize: "clamp(2.4rem, 7vw, 5.6rem)",
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            maxWidth: "1100px",
          }}
        >
          I turn <span className="italic text-white/60">complex products</span> into experiences people <span className="italic text-white/60">actually understand</span>.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-[700px] text-[15px] leading-relaxed text-white/70 md:text-[16px]"
        >
          I'm a product designer with over 1 year of experience designing fintech, AI, and SaaS products. I combine UX research, systems thinking, and modern AI-powered workflows to transform complex business challenges into intuitive digital experiences. Currently designing real products at Averybit Solutions.
        </motion.p>

        {/* Recruiter fact pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-2.5">
          {[
            { k: "Experience", v: "1+ Year", icon: "◷" },
            { k: "Current", v: "Averybit Solutions", icon: "◉" },
            { k: "Projects", v: "2 Live Products", icon: "✦" },
            { k: "Focus", v: "Fintech • AI • SaaS", icon: "◆" },
            { k: "Status", v: "Open to Opportunities", icon: "●" },
          ].map((pill, i) => (
            <motion.div
              key={pill.k}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11.5px] text-white/85"
            >
              <span
                className={`text-[10px] ${pill.k === "Status" ? "text-emerald-400" : "text-white/50"}`}
                aria-hidden
              >
                {pill.icon}
              </span>
              <span className="text-white/50">{pill.k}</span>
              <span className="h-3 w-px bg-white/15" aria-hidden />
              <span className="font-medium text-white">{pill.v}</span>
            </motion.div>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="liquid-glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-medium text-white"
          >
            Explore My Work
            <span aria-hidden>→</span>
          </motion.a>
          <motion.a
            href={cvAsset.url}
            download="Bhupendra_Rajput_UI_UX_Designer.pdf"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[14px] font-medium text-white/85 transition-colors hover:border-white/40 hover:text-white"
          >
            View Resume
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.1 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-3 text-white/60 hover:text-white transition-colors"
        aria-label="Scroll to explore"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.28em]">Scroll to explore</span>
        <span className="relative block h-8 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-4 bg-white animate-scroll-line" />
        </span>
      </motion.a>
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
  children, href, primary, download,
}: { children: ReactNode; href: string; primary?: boolean; download?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });
  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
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
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted">
          <img
            src={bhupendraPortrait.url}
            alt="Bhupendra Rajput"
            width={800}
            height={1000}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur lg:left-4 lg:top-4 lg:px-3 lg:text-[11px] lg:tracking-widest">
            Product Designer
          </span>
          <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-foreground backdrop-blur lg:right-4 lg:top-4 lg:bottom-auto lg:px-3 lg:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-glow" />
            Open to roles
          </span>
        </div>

        <div className="mt-5">
          <div className="font-display text-lg">Bhupendra Rajput</div>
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

/* ============================================================
   ABOUT — recruiter-facing bio
   ============================================================ */
function SceneAbout({ onView }: { onView: () => void }) {
  return <SceneAboutImpl onView={onView} />;
}

/* ============================================================
   WHY THESE PROBLEMS MATTER — editorial strategy overview
   ============================================================ */
function SceneWhyMatter({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  const problems = [
    {
      category: "Building Trust",
      project: "OneTap",
      href: "https://www.behance.net/gallery/243931823/One-Tap-Payment-First-UPI-Experience",
      linkLabel: "View case study",
      problem:
        "People abandon payments the moment a screen feels uncertain. OneTap explores how a checkout can feel safe in the first two seconds — before a user reads a single word.",
      focus:
        "Reducing cognitive load at the exact moment money moves — hierarchy, confirmations, and micro-signals that quietly earn trust.",
      lesson:
        "Trust is not a badge. It's the sum of a hundred small decisions the user never consciously notices.",
      tag: "Concept Project",
      accent: "#2563EB", // blue — trust
    },
    {
      category: "Simplifying Complexity",
      project: "PropFlo AI",
      href: "https://www.propflo.ai/",
      linkLabel: "View live project",
      problem:
        "Real-estate CRMs bury sales teams under dashboards, filters, and modals. PropFlo AI asks what the workflow looks like when AI does the busywork and the human keeps the judgement.",
      focus:
        "Turning a dense enterprise product into a calm daily surface — one primary action per screen, everything else earns its place.",
      lesson:
        "Complexity isn't removed by hiding features. It's removed by deciding what the user is here to do next.",
      tag: "Live Project",
      accent: "#7C3AED", // violet — intelligence
    },
    {
      category: "Creating Clarity",
      project: "LUCA Plus",
      href: "https://www.lucaplus.com/",
      linkLabel: "View live project",
      problem:
        "Finance products fail when a user can't answer 'what is this number, and what do I do about it?'. LUCA Plus is about making invoices, cashflow, and compliance legible to non-accountants.",
      focus:
        "Information hierarchy over decoration — plain-language labels, honest empty states, and progressive disclosure of the scary bits.",
      lesson:
        "Clarity is a feature. If the user has to re-read a screen, the design has already failed.",
      tag: "Live Project",
      accent: "#0F766E", // teal — finance clarity
    },
    {
      category: "Improving Discovery",
      project: "SkillNest",
      href: "https://www.behance.net/gallery/249173749/SkillNest-Workshop-Booking-App-Remake",
      linkLabel: "View case study",
      problem:
        "Learning marketplaces drown users in courses no one finishes. SkillNest explores how discovery, intent, and progress can be designed as one continuous loop instead of three disconnected tabs.",
      focus:
        "Designing for the second visit, not just the first — surfacing the right next step so momentum doesn't leak between sessions.",
      lesson:
        "Discovery isn't a search bar. It's the product remembering who the user was yesterday.",
      tag: "Concept Project",
      accent: "#DB2777", // pink — discovery / marketplace
    },
  ];

  return (
    <section
      id="why-matter"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative border-t border-border py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SceneLabel n="03" title="Why These Problems Matter" />

        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <h2 className="font-display text-[clamp(1.8rem,3.6vw,3.1rem)] leading-[1.02] tracking-[-0.03em]">
              Four products.<br />
              <span className="text-muted-foreground">Four product problems worth designing for.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-4 md:justify-self-end">
            <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground md:text-right">
              A strategic view of the portfolio — not what I designed, but why each of these problems mattered enough to spend months on.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
          {problems.map((p, i) => (
            <Reveal key={p.project} delay={0.06 * i}>
              <WhyMatterCard {...p} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mx-auto mt-20 max-w-2xl text-center md:mt-28">
            <div className="mx-auto mb-6 h-px w-12 bg-border" />
            <p className="font-display text-[clamp(1.4rem,2.4vw,2.1rem)] leading-[1.15] tracking-[-0.03em] text-foreground">
              Different industries. Different products.<br />
              <span className="text-muted-foreground">The same mindset.</span>
            </p>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              Whether I'm designing for fintech, AI, SaaS, or marketplaces, I'm motivated by problems where clarity, trust, and thoughtful product thinking create meaningful impact.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WhyMatterCard({
  category,
  project,
  href,
  linkLabel,
  problem,
  focus,
  lesson,
  tag,
  accent,
}: {
  category: string;
  project: string;
  href: string;
  linkLabel: string;
  problem: string;
  focus: string;
  lesson: string;
  tag: string;
  accent: string;
}) {
  const isLive = tag.toLowerCase().includes("live");
  const isExternal = href.startsWith("http");
  const externalProps = isExternal
    ? { target: "_blank" as const, rel: "noopener noreferrer" as const }
    : {};
  return (
    <motion.a
      href={href}
      {...externalProps}
      aria-label={`${project}: ${linkLabel}${isExternal ? " (opens in new tab)" : ""}`}
      initial={false}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{ ["--accent" as string]: accent }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white p-7 md:p-9 transition-shadow duration-300 hover:shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)]"
    >
      {/* accent bar */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
        style={{ backgroundColor: accent }}
      />
      {/* accent wash */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
        style={{ backgroundColor: accent }}
      />

      <header className="flex items-start justify-between gap-4">
        <div
          className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: accent }}
          />
          {category}
        </div>
        <span
          className={
            "shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] " +
            (isLive
              ? "border-emerald-200 bg-emerald-50 text-emerald-700"
              : "border-border bg-muted/50 text-muted-foreground")
          }
        >
          {tag}
        </span>
      </header>

      <h3 className="mt-6 font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.05] tracking-[-0.03em] text-foreground">
        {project}
      </h3>

      <p className="mt-4 text-[14.5px] leading-relaxed text-foreground/80">
        {problem}
      </p>

      <div className="mt-5 border-t border-border pt-4">
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          My design focus
        </div>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
          {focus}
        </p>
      </div>

      {/* Hover-revealed lesson */}
      <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
        <div className="overflow-hidden">
          <div
            className="mt-5 rounded-2xl border-l-2 bg-muted/40 p-4"
            style={{ borderLeftColor: accent }}
          >
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              What it taught me
            </div>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/85">
              {lesson}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between pt-2">
        <span
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-foreground/70 transition-colors duration-300 group-hover:text-foreground"
          style={{ color: undefined }}
        >
          {linkLabel}
          <span
            aria-hidden
            className="inline-block translate-x-0 transition-transform duration-300 group-hover:translate-x-1"
          >
            {isExternal ? "↗" : "→"}
          </span>
        </span>
      </div>
    </motion.a>
  );
}

function SceneAboutImpl({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative border-t border-border py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <SceneLabel n="04" title="About Me" />
            <Reveal>
              <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.4rem)] leading-[1.02] tracking-[-0.03em]">
                A product designer<br />
                <span className="text-muted-foreground">who thinks in outcomes.</span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal delay={0.1}>
              <div className="space-y-5 text-[15.5px] leading-relaxed text-foreground/85">
                <p>
                  I'm <span className="font-semibold text-foreground">Bhupendra Rajput</span>, a UI/UX designer with 1+ year of experience shipping product experiences across <span className="font-semibold text-foreground">fintech, AI, SaaS and enterprise</span>. Previously at Averybit Solutions, I contributed homepage design for live client products including LUCA Plus and PropFlo AI.
                </p>
                <p>
                  I don't start with screens — I start with the business problem, the user's job, and the constraints in the room. Then I work backwards to the smallest interface that solves all three. Clarity beats decoration; a shipped screen that changes behaviour is worth ten unshipped concepts.
                </p>
                <p className="text-muted-foreground">
                  Currently exploring full-time and contract product design roles where trust, complexity, and clarity actually matter.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY = [
  {
    n: "01",
    t: "Live Product Experience",
    d: "I've designed for real products used by real customers — LUCA Plus (fintech) and PropFlo AI (real-estate CRM) — shipped in production, not just prototypes.",
    tone: "primary",
  },
  {
    n: "02",
    t: "Fintech Experience",
    d: "Designed in a domain where trust and clarity aren't nice-to-haves — they're the product. Every screen has to answer 'is this safe?' before it answers anything else.",
    tone: "accent",
  },
  {
    n: "03",
    t: "AI Product Experience",
    d: "Simplified AI-driven experiences on PropFlo AI — turning complex model outputs into interfaces sales teams can actually use without a tutorial.",
    tone: "secondary",
  },
  {
    n: "04",
    t: "Systems Thinking",
    d: "I design workflows and journeys, not just screens. State, edge cases, empty states, failure states — the interface is only as good as the system behind it.",
    tone: "highlight",
  },
];

function SceneWhyHire({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  return (
    <section id="why" ref={ref as React.RefObject<HTMLElement>} className="relative border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SceneLabel n="05" title="Why Hire Me" />
        <Reveal>
          <h2 className="font-display text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.02] tracking-[-0.03em]">
            Why should you<br />
            <span className="text-muted-foreground">actually</span>{" "}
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

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
      className="relative border-t border-border bg-muted/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <SceneLabel n="06" title="Inside My Process" />
            <Reveal>
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.02] tracking-[-0.03em]">
                The process behind<br />every product.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                Problem → Research → Design → Validate. A loop I run at every zoom level — feature, flow, or full product.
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
  overview?: ProjectOverview;
  href?: string;
  website?: string;
  caseStudy?: CaseStudy;
};

type CaseStudySection = {
  eyebrow: string;
  title: string;
  body?: string;
  bullets?: string[];
  questions?: string[];
};

type CaseStudy = {
  tagline: string;
  meta: { label: string; value: string }[];
  heroImage: string;
  problem: { intro: string; questions: string[]; closing: string };
  challenge: string;
  solution: {
    intro: string;
    pillars: { title: string; body: string; bullets?: string[] }[];
  };
  impact: { intro: string; wins: string[] };
  learning: string;
  closing: string;
};

type ProjectOverview = {
  subtitle: string;
  description: string;
  duration: string;
  platform: { primary: string; secondary: string[] };
  industry: string[];
  team: { label: string; detail: string };
  timeline: string[];
  responsibilities: string[];
  tools: string[];
  goals: string[];
  metrics: { value: string; label: string }[];
};

const PROJECTS: Project[] = [
  {
    id: "luca",
    brand: "LUCA Plus",
    poster: "Turning Complexity\nInto Clarity",
    sub: "B2B SaaS · Homepage",
    role: "UI/UX Designer",
    year: "2026",
    tags: ["B2B", "SaaS", "Web"],
    from: "#111827",
    to: "#4F46E5",
    kind: "real",
    kindLabel: "Real Client Project · Live",
    website: "https://www.lucaplus.com/",
    cover: lucaPoster.url,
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
    caseStudy: {
      tagline: "Simplifying a Complex Fintech Product Through Homepage Design",
      meta: [
        { label: "Role", value: "UI/UX Designer" },
        { label: "Project Type", value: "Live Client Project" },
        { label: "Scope", value: "Homepage Design" },
        { label: "Industry", value: "Fintech" },
      ],
      heroImage: lucaHomepage.url,
      problem: {
        intro:
          "LUCA Plus offers financial solutions that help businesses manage cash flow and supplier payments. While the product provided significant value, communicating that value effectively through the homepage was a challenge. For new visitors, understanding the platform's purpose required effort — financial products involve complex terminology, and users need to quickly answer three critical questions:",
        questions: [
          "What does this product do?",
          "Why should I trust it?",
          "How can it help my business?",
        ],
        closing:
          "The homepage needed to create clarity, establish credibility, and guide users toward meaningful actions without overwhelming them with information.",
      },
      challenge:
        "Design a homepage experience that simplifies a complex fintech offering while building trust and encouraging engagement.",
      solution: {
        intro:
          "I approached the redesign by focusing on clarity, hierarchy, and trust.",
        pillars: [
          {
            title: "Clearer Value Proposition",
            body: "The hero section was redesigned to communicate the platform's value immediately. Instead of asking users to interpret complex financial concepts, the messaging was structured around the core benefit — helping users understand the offering within the first few seconds of arriving on the page.",
          },
          {
            title: "Improved Information Hierarchy",
            body: "Content was reorganized to create a more natural reading flow. Information was broken into digestible sections, allowing users to progressively learn about the platform instead of processing everything at once — reducing cognitive load and making key information easier to discover.",
          },
          {
            title: "Trust-Focused Experience",
            body: "Trust plays a critical role in fintech. To strengthen credibility, the design emphasized:",
            bullets: [
              "Clear communication",
              "Professional visual design",
              "Structured content presentation",
              "Strategic placement of trust-building elements",
              "Strong call-to-action hierarchy",
            ],
          },
          {
            title: "Responsive Experience",
            body: "The homepage was designed to perform consistently across desktop and mobile devices. Layouts, spacing, and content prioritization were optimized to maintain readability and usability regardless of screen size.",
          },
        ],
      },
      impact: {
        intro:
          "The redesigned homepage created a clearer path for users to understand the product and its benefits.",
        wins: [
          "Simplified a complex financial offering",
          "Improved content discoverability",
          "Created a stronger first impression",
          "Reinforced trust through better communication",
          "Supported business goals through clearer user journeys",
        ],
      },
      learning:
        "This project reinforced the importance of clarity in fintech experiences. Unlike many digital products, financial platforms must balance business messaging, user trust, and product education simultaneously. Working on a live project helped me understand how thoughtful content hierarchy, visual design, and strategic communication can transform a complex service into an experience that feels approachable and easy to understand.",
      closing:
        "The LUCA Plus homepage redesign demonstrated how UX can bridge the gap between complex financial products and user understanding — by focusing on clarity, trust, and conversion-focused communication.",
    },
  },
  {
    id: "propflop",
    brand: "PropFlo",
    poster: "Simplifying a\nComplex CRM",
    sub: "Real Estate CRM · SaaS",
    role: "UI/UX Designer",
    year: "2026",
    tags: ["SaaS", "CRM", "Web"],
    from: "#00D4FF",
    to: "#4F46E5",
    kind: "real",
    kindLabel: "Live Product Website",
    cover: propflopCover.url,
    website: "https://www.propflo.ai/",
    context:
      "Live product website engagement. I designed the homepage experience for a real estate CRM platform — simplifying complex product capabilities into a clear, credible story for first-time visitors.",
    summary:
      "A strategic homepage redesign that turns a feature-heavy CRM platform into an approachable product experience.",
    problem:
      "CRM platforms contain numerous features and workflows. For new visitors, understanding the product's value can become overwhelming when too much information is presented at once.",
    work: [
      "Structured the hero to communicate product category, audience, and value proposition immediately.",
      "Organized capabilities into digestible sections with progressive disclosure.",
      "Built trust through social proof, statistics, and client testimonials.",
      "Positioned clear conversion paths throughout the page.",
      "Used visual representations of dashboards and workflows to reduce cognitive load.",
    ],
    outcome: [
      "Clearer product communication that answers key visitor questions in seconds.",
      "Better feature discoverability through improved content hierarchy.",
      "Stronger trust signals that reduce uncertainty during evaluation.",
      "More conversion-focused user journeys with action points at every stage.",
    ],
    caseStudy: {
      tagline: "Simplifying a Complex CRM Product Through Strategic Homepage Design",
      meta: [
        { label: "Role", value: "UI/UX Designer" },
        { label: "Project Type", value: "Live Product Website" },
        { label: "Scope", value: "Homepage Experience Design" },
        { label: "Industry", value: "Real Estate CRM / SaaS" },
      ],
      heroImage: propfloWebsite.url,
      problem: {
        intro:
          "PropFlo is a real estate CRM platform designed for developers, sales teams, and channel partners. The platform offers multiple capabilities, including lead management, marketing automation, sales management, AI features, inventory management, and customer communication. The challenge was presenting these capabilities in a way that felt simple, credible, and easy to understand for first-time visitors.",
        questions: [
          "What is PropFlo?",
          "Who is it for?",
          "Why is it different from other CRM solutions?",
          "How can it help real estate businesses grow?",
        ],
        closing:
          "Without clear communication, users may struggle to connect product features with business outcomes. The homepage needed to answer several key questions quickly without overwhelming visitors with too much information at once.",
      },
      challenge:
        "Design a homepage experience that communicates a complex CRM platform clearly while building trust and encouraging users to explore the product.",
      solution: {
        intro:
          "My approach focused on clarity, hierarchy, and conversion.",
        pillars: [
          {
            title: "Creating a Strong First Impression",
            body: "The hero section was structured to immediately communicate the product category, target audience, and core value proposition. This helps visitors understand the platform within seconds of landing on the page.",
          },
          {
            title: "Breaking Down Product Complexity",
            body: "Instead of presenting all features equally, the homepage organizes information into digestible sections. Key product capabilities are grouped and introduced progressively, allowing users to learn about the platform without feeling overwhelmed. This improves content discoverability and reduces cognitive load.",
          },
          {
            title: "Building Trust Through Social Proof",
            body: "Trust is essential when evaluating business software. The homepage strategically highlights client logos, product statistics, customer testimonials, and platform achievements. These elements help reinforce credibility and reduce uncertainty during the evaluation process.",
          },
          {
            title: "Creating Clear Conversion Paths",
            body: "Multiple call-to-action opportunities were positioned throughout the homepage. This allows users to take action whenever they feel ready instead of forcing them to scroll back to the top. The goal was to support lead generation while maintaining a seamless user experience.",
          },
          {
            title: "Improving Visual Communication",
            body: "Complex CRM systems can feel intimidating. Visual representations of dashboards, workflows, and product capabilities were used to help users quickly understand the platform's functionality. This reduces reliance on long-form explanations and improves comprehension.",
          },
        ],
      },
      impact: {
        intro:
          "The redesigned homepage helped transform a feature-heavy CRM platform into a more approachable product experience.",
        wins: [
          "Clearer product communication",
          "Better feature discoverability",
          "Stronger trust signals",
          "Improved content hierarchy",
          "More conversion-focused user journeys",
          "Easier understanding of platform value",
        ],
      },
      learning:
        "This project reinforced the importance of balancing product complexity with communication clarity. When designing SaaS and CRM experiences, users are not simply evaluating features—they are evaluating whether the product can solve their business challenges. By focusing on hierarchy, trust, and progressive disclosure, complex products can feel significantly easier to understand and evaluate.",
      closing:
        "PropFlo demonstrated how strategic UX and content hierarchy can simplify a complex CRM platform, helping users quickly understand the product's value while building confidence and trust in the solution.",
    },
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
    href: "https://www.behance.net/gallery/243931823/One-Tap-Payment-First-UPI-Experience",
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
    overview: {
      subtitle:
        "Designing a payment experience that feels effortless, transparent, and trustworthy.",
      description:
        "OneTap is a concept fintech product built to remove friction from everyday payments without compromising the confidence users need in a financial moment. The case study explores trust, clarity, and micro-interactions across the full transaction lifecycle — from intent to confirmation, including pending and failure states.",
      duration: "3 Weeks",
      platform: { primary: "Mobile App", secondary: ["iOS", "Android"] },
      industry: ["Fintech", "Payments", "Digital Wallet"],
      team: { label: "Solo Project", detail: "1 UX/UI Designer" },
      timeline: ["Research", "Define", "Architect", "Design", "Prototype", "Validate"],
      responsibilities: [
        "UX Research",
        "User Interviews",
        "Competitive Analysis",
        "Information Architecture",
        "User Flow",
        "Interaction Design",
        "UI Design",
        "Design System",
        "Prototyping",
      ],
      tools: ["Figma", "FigJam", "Notion", "Maze", "Principle"],
      goals: [
        "Build trust at the payment moment",
        "Reduce cognitive load on confirm screens",
        "Design clear failure and pending states",
        "Create a consistent visual language",
        "Make repeated payments feel effortless",
        "Communicate cost transparently",
      ],
      metrics: [
        { value: "25+", label: "High-Fidelity Screens" },
        { value: "15+", label: "Wireframes" },
        { value: "6+", label: "User Interviews" },
        { value: "5", label: "Competitor Audits" },
        { value: "12+", label: "Flow States Mapped" },
        { value: "1", label: "Complete Design System" },
        { value: "100%", label: "Mobile-first" },
      ],
    },
  },
  {
    id: "skillnest",
    brand: "SkillNest",
    poster: "Helping People\nDiscover Better Learning",
    sub: "Marketplace · Discovery",
    role: "Lead Designer (self-initiated)",
    year: "2025",
    tags: ["Marketplace", "Discovery", "Mobile"],
    from: "#FF6B6B",
    to: "#FFD93D",
    cover: skillnestCover.url,
    href: "https://www.behance.net/gallery/249173749/SkillNest-Workshop-Booking-App-Remake",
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
    overview: {
      subtitle:
        "Making workshop discovery and booking simple, trustworthy, and personalized.",
      description:
        "SkillNest is a mobile platform designed to help users discover, compare, and book skill-based workshops across categories such as design, technology, fitness, and creative arts. The goal was to reduce decision friction while creating a seamless booking experience from discovery to confirmation.",
      duration: "1 Month",
      platform: { primary: "Mobile App", secondary: ["Android", "iOS"] },
      industry: ["EdTech", "Learning", "Workshop Booking"],
      team: { label: "Solo Project", detail: "1 UX/UI Designer" },
      timeline: ["Research", "Define", "Ideate", "Design", "Prototype"],
      responsibilities: [
        "UX Research",
        "User Interviews",
        "Competitive Analysis",
        "Information Architecture",
        "User Flow",
        "Wireframing",
        "UI Design",
        "Design System",
        "Interactive Prototype",
      ],
      tools: ["Figma", "FigJam", "Google Forms", "Maze", "Photoshop"],
      goals: [
        "Simplify workshop discovery",
        "Build trust through verified trainers",
        "Reduce booking friction",
        "Improve workshop recommendations",
        "Increase booking confidence",
        "Create an engaging mobile experience",
      ],
      metrics: [
        { value: "20+", label: "High-Fidelity Screens" },
        { value: "20+", label: "Wireframes" },
        { value: "8+", label: "User Interviews" },
        { value: "4", label: "Competitor Analyses" },
        { value: "10+", label: "Feature Benchmarks" },
        { value: "1", label: "Complete Design System" },
        { value: "100%", label: "Mobile-first" },
      ],
    },
  },
];

function SceneProjects({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative border-t border-border py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <SceneLabel n="02" title="Selected Work" />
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

        {/* REAL PRODUCTS — headlined and visually stronger */}
        <div className="mt-10">
          <div className="mb-5 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-glow" />
              Real Products · Live
            </span>
            <span className="h-px flex-1 bg-border" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Shipped for clients
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PROJECTS.filter((p) => p.kind === "real").map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <ProjectPosterLarge project={p} onOpen={() => setActive(p)} />
              </Reveal>
            ))}
          </div>
        </div>

        {/* CONCEPT PROJECTS — clearly distinguished, secondary weight */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-primary/40 bg-primary/5 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--primary)]" />
              Concept Projects · Self-initiated
            </span>
            <span className="h-px flex-1 bg-border" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              How I think end-to-end
            </span>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
            {PROJECTS.filter((p) => p.kind === "concept").map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <ProjectPosterConcept project={p} onOpen={() => setActive(p)} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://www.behance.net/bhupendrarajput03"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[color:var(--primary)]/20 transition-transform hover:scale-105 hover:shadow-xl hover:shadow-[color:var(--primary)]/30"
          >
            See More on Behance
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10"/><path d="M7 12h10"/><path d="M7 17h5"/></svg>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

function PosterContent({ project }: { project: Project }) {
  const titleLines = project.poster.split("\n");
  return (
    <>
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
    </>
  );
}

function ProjectPoster({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const sharedProps = {
    whileHover: { y: -8 },
    transition: { type: "spring" as const, stiffness: 240, damping: 20 },
    className: "group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border text-left shadow-[0_12px_40px_-24px_rgba(17,24,39,0.35)]",
    style: { background: `linear-gradient(160deg, ${project.from}, ${project.to})` },
  };
  // Concept case studies live on Behance — open the external link directly
  // instead of rendering an in-app modal for those two projects.
  if (project.kind === "concept" && project.href) {
    return (
      <motion.a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.brand} case study on Behance (opens in new tab)`}
        {...sharedProps}
      >
        <PosterContent project={project} />
      </motion.a>
    );
  }
  return (
    <motion.button onClick={onOpen} {...sharedProps}>
      <PosterContent project={project} />
    </motion.button>
  );
}

/* Larger poster for REAL projects — with summary + tags baked in below. */
function ProjectPosterLarge({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_12px_40px_-24px_rgba(17,24,39,0.35)]"
    >
      <button
        onClick={onOpen}
        aria-label={`Open ${project.brand} case study`}
        className="relative aspect-[16/10] w-full overflow-hidden text-left"
        style={{ background: `linear-gradient(160deg, ${project.from}, ${project.to})` }}
      >
        <PosterContent project={project} />
      </button>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700">
            <span className="h-1 w-1 rounded-full bg-emerald-500" />
            Live Product
          </span>
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        <h4 className="font-display text-[1.15rem] leading-tight tracking-[-0.02em] text-foreground">
          {project.brand}
        </h4>
        <p className="text-[13.5px] leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <button
            onClick={onOpen}
            className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-primary hover:underline"
          >
            Read case study <span aria-hidden>→</span>
          </button>
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-medium text-muted-foreground hover:text-foreground"
            >
              Visit live ↗
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* Concept card — clearly labelled, opens Behance directly. */
function ProjectPosterConcept({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const Wrapper: React.ElementType = project.href ? "a" : "button";
  const wrapperProps = project.href
    ? { href: project.href, target: "_blank" as const, rel: "noopener noreferrer" }
    : { onClick: onOpen, type: "button" as const };
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-border bg-white/70"
    >
      <Wrapper
        {...wrapperProps}
        aria-label={`${project.brand} concept case study${project.href ? " on Behance" : ""}`}
        className="relative block aspect-[16/10] w-full overflow-hidden text-left"
        style={{ background: `linear-gradient(160deg, ${project.from}, ${project.to})` }}
      >
        <PosterContent project={project} />
      </Wrapper>
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
            <span className="h-1 w-1 rounded-full bg-[color:var(--primary)]" />
            Concept
          </span>
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
        <h4 className="font-display text-[1.05rem] leading-tight tracking-[-0.02em] text-foreground">
          {project.brand}
        </h4>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-2 text-[12.5px] font-semibold text-primary hover:underline"
          >
            View on Behance <span aria-hidden>↗</span>
          </a>
        )}
      </div>
    </motion.div>
  );
}

/* ============================================================
   PROJECT OVERVIEW BENTO — premium dark bento grid
   ============================================================ */
function ProjectOverviewBento({ project }: { project: Project }) {
  const o = project.overview!;
  return (
    <div className="-mx-5 -mt-5 rounded-tr-3xl bg-[#0A0A0C] p-5 pt-14 text-white md:-mx-7 md:-mt-7 md:p-8 md:pt-16">
      {/* Title */}
      <div className="flex flex-col gap-3">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Project Overview
        </div>
        <h3 className="font-display text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[0.98] tracking-[-0.03em]">
          {project.brand}
        </h3>
        <p className="max-w-xl text-[14px] leading-relaxed text-white/80">
          {o.subtitle}
        </p>
      </div>

      {/* Row 1: Role · Duration · Platform */}
      <div className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <BentoCard label="Role" value={project.role.replace(" (self-initiated)", "")} hint="Owned end-to-end" />
        <BentoCard label="Duration" value={o.duration} hint={`${o.timeline.length} phases`} />
        <BentoCard
          label="Platform"
          value={o.platform.primary}
          hint={o.platform.secondary.join(" · ")}
        />
      </div>

      {/* Row 2: Industry · Team · Timeline */}
      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <BentoCard label="Industry" chips={o.industry} />
        <BentoCard label="Team" value={o.team.label} hint={o.team.detail} />
        <BentoCard label="Timeline">
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {o.timeline.map((step, i) => (
              <span key={step} className="inline-flex items-center gap-1.5">
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-white/85">
                  {step}
                </span>
                {i < o.timeline.length - 1 && (
                  <span className="text-white/70">→</span>
                )}
              </span>
            ))}
          </div>
        </BentoCard>
      </div>

      {/* Description */}
      <div className="mt-2.5 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 transition-colors hover:border-white/20 md:p-6">
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
          Project Description
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-white/85">
          {o.description}
        </p>
      </div>

      {/* Responsibilities */}
      <div className="mt-2.5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6">
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
          Responsibilities
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {o.responsibilities.map((r) => (
            <span
              key={r}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium text-white/85 transition-colors hover:border-white/25 hover:bg-white/[0.08]"
            >
              {r}
            </span>
          ))}
        </div>
      </div>

      {/* Tools */}
      <div className="mt-2.5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6">
        <div className="flex items-center justify-between">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
            Tools Used
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-white/70">
            {o.tools.length} tools
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {o.tools.map((t) => (
            <div
              key={t}
              className="group rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-3 text-center transition-all hover:-translate-y-0.5 hover:border-white/25"
            >
              <div className="mx-auto grid h-8 w-8 place-items-center rounded-lg bg-white/[0.06] text-[13px] font-bold text-white/85 group-hover:bg-white/10">
                {t[0]}
              </div>
              <div className="mt-2 text-[12px] font-medium text-white/80">{t}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Goals */}
      <div className="mt-2.5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 md:p-6">
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
          Project Goals
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {o.goals.map((g, i) => (
            <div
              key={g}
              className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 transition-colors hover:border-white/20"
            >
              <div className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/[0.06] text-[10px] font-semibold text-white/80">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="text-[13.5px] leading-snug text-white/85">{g}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="mt-2.5 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent p-5 md:p-6">
        <div className="flex items-baseline justify-between">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
            Key Metrics
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-white/70">
            At a glance
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {o.metrics.map((m) => (
            <div
              key={m.label}
              className="group rounded-xl border border-white/10 bg-[#0F0F12] p-4 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-[#141418]"
            >
              <div className="font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-none tracking-[-0.03em] text-white">
                {m.value}
              </div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.16em] text-white/80">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case study context (kept, restyled) */}
      <div className="mt-2.5 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-5 text-[13px] leading-relaxed text-white/70">
        <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
          {project.kind === "real" ? "Project context" : "Case study context"}
        </div>
        {project.context}
      </div>
    </div>
  );
}

function BentoCard({
  label,
  value,
  hint,
  chips,
  children,
}: {
  label: string;
  value?: string;
  hint?: string;
  chips?: string[];
  children?: React.ReactNode;
}) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.04]">
      <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/75">
        {label}
      </div>
      {value && (
        <div className="mt-3 font-display text-[1.35rem] leading-tight tracking-[-0.02em] text-white">
          {value}
        </div>
      )}
      {hint && (
        <div className="mt-1 text-[12px] text-white/80">{hint}</div>
      )}
      {chips && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <span
              key={c}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11.5px] font-medium text-white/85"
            >
              {c}
            </span>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return _ProjectModalImpl({ project, onClose });
}

function CaseStudyView({ project }: { project: Project }) {
  const cs = project.caseStudy!;
  return (
    <div className="mt-2">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-primary">
            Case Study · {project.year}
          </div>
          <h2 className="mt-2 font-display text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[0.98] tracking-[-0.03em] text-foreground">
            {project.brand}
          </h2>
          <p className="mt-2 max-w-[52ch] text-[15px] leading-snug text-muted-foreground">
            {cs.tagline}
          </p>
        </div>
      </div>

      {/* Meta strip */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cs.meta.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-border bg-muted/40 p-3.5"
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              {m.label}
            </div>
            <div className="mt-1.5 text-[13.5px] font-medium text-foreground">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Hero screenshot */}
      <figure className="mt-7 overflow-hidden rounded-3xl border border-border bg-muted/40">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-b from-[#EAF3EF] to-[#F4F1E8]">
          <img
            src={cs.heroImage}
            alt="LUCA Plus homepage — full-page screenshot of the redesigned experience"
            loading="lazy"
            decoding="async"
            className="absolute inset-x-0 top-0 mx-auto h-auto w-full max-w-[520px] rounded-b-2xl shadow-[0_30px_80px_-30px_rgba(17,24,39,0.35)]"
          />
        </div>
        <figcaption className="border-t border-border bg-white/60 px-5 py-3 text-[11.5px] uppercase tracking-[0.2em] text-muted-foreground">
          Live homepage — lucaplus.com
        </figcaption>
      </figure>

      {/* CTAs */}
      {(project.website || project.href) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5"
            >
              Visit Live Site <span aria-hidden>→</span>
            </a>
          )}
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-[13px] font-semibold text-primary transition-transform hover:-translate-y-0.5"
            >
              View on Behance <span aria-hidden>→</span>
            </a>
          )}
        </div>
      )}

      {/* The Problem */}
      <CaseSection index="01" kicker="Context" title="The Problem">
        <p className="text-[15px] leading-relaxed text-foreground/85">
          {cs.problem.intro}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {cs.problem.questions.map((q, i) => (
            <div
              key={q}
              className="rounded-2xl border border-border bg-white p-4"
            >
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-primary">
                Q0{i + 1}
              </div>
              <div className="mt-2 text-[14px] font-medium leading-snug text-foreground">
                {q}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
          {cs.problem.closing}
        </p>
      </CaseSection>

      {/* Challenge */}
      <CaseSection index="02" kicker="The Brief" title="Challenge">
        <div className="rounded-2xl border-l-4 border-primary bg-primary/5 p-5">
          <p className="font-display text-[clamp(1.05rem,1.8vw,1.4rem)] leading-snug tracking-[-0.02em] text-foreground">
            “{cs.challenge}”
          </p>
        </div>
      </CaseSection>

      {/* Solution */}
      <CaseSection index="03" kicker="Approach" title="The Solution">
        <p className="text-[15px] leading-relaxed text-foreground/85">
          {cs.solution.intro}
        </p>
        <div className="mt-5 space-y-3">
          {cs.solution.pillars.map((p, i) => (
            <div
              key={p.title}
              className="rounded-2xl border border-border bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_10px_30px_-15px_rgba(79,70,229,0.4)]"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-[12px] font-semibold text-white">
                  {i + 1}
                </span>
                <h4 className="font-display text-[1.15rem] tracking-[-0.02em] text-foreground">
                  {p.title}
                </h4>
              </div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-foreground/80">
                {p.body}
              </p>
              {p.bullets && (
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {p.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 rounded-xl bg-muted/50 px-3 py-2 text-[13.5px] text-foreground/85"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </CaseSection>

      {/* Impact */}
      <CaseSection index="04" kicker="Outcome" title="Impact">
        <p className="text-[15px] leading-relaxed text-foreground/85">
          {cs.impact.intro}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {cs.impact.wins.map((w) => (
            <div
              key={w}
              className="flex items-start gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-[14px] text-foreground/90"
            >
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-[11px] font-bold text-white">
                ✓
              </span>
              <span>{w}</span>
            </div>
          ))}
        </div>
      </CaseSection>

      {/* Learning */}
      <CaseSection index="05" kicker="Reflection" title="Key Learning">
        <p className="text-[15px] leading-relaxed text-foreground/85">
          {cs.learning}
        </p>
      </CaseSection>

      {/* Closing */}
      <div className="mt-10 rounded-3xl border border-border bg-gradient-to-br from-primary/5 via-white to-accent/5 p-6 sm:p-8">
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-primary">
          Closing Statement
        </div>
        <p className="mt-3 font-display text-[clamp(1.05rem,1.7vw,1.35rem)] leading-snug tracking-[-0.02em] text-foreground">
          {cs.closing}
        </p>
      </div>

      <div className="mt-8" />
    </div>
  );
}

function CaseSection({
  index,
  kicker,
  title,
  children,
}: {
  index: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10 border-t border-border pt-8">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-[1.5rem] leading-none tracking-[-0.03em] text-primary/40">
          {index}
        </span>
        <div>
          <div className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            {kicker}
          </div>
          <h3 className="mt-1 font-display text-[clamp(1.35rem,2.4vw,1.9rem)] leading-tight tracking-[-0.03em] text-foreground">
            {title}
          </h3>
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function _ProjectModalImpl({ project, onClose }: { project: Project; onClose: () => void }) {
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
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="fixed inset-0 z-[75] bg-black/60"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-4 top-4 bottom-4 mx-auto max-w-[1200px] overflow-hidden rounded-3xl border border-border bg-background will-change-transform"
      >
        <div className="h-full">
          <div
            className="relative h-full overflow-y-auto overscroll-contain p-5 md:p-7"
            style={{ WebkitOverflowScrolling: "touch" as const }}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full border border-border bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-muted"
            >
              Close ✕
            </button>
            {project.overview ? (
              <>
                <ProjectOverviewBento project={project} />
                {(project.website || project.href) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.website && (
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5"
                      >
                        Visit Website <span aria-hidden>→</span>
                      </a>
                    )}
                    {project.href && (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-[13px] font-semibold text-primary transition-transform hover:-translate-y-0.5"
                      >
                        View Full Case Study on Behance <span aria-hidden>→</span>
                      </a>
                    )}
                  </div>
                )}
              </>
            ) : project.caseStudy ? (
              <CaseStudyView project={project} />
            ) : (
            <>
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

            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:-translate-y-0.5"
              >
                Visit Website
                <span aria-hidden>→</span>
              </a>
            )}
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 ml-2 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-2.5 text-[13px] font-semibold text-primary transition-transform hover:-translate-y-0.5"
              >
                View Full Case Study on Behance
                <span aria-hidden>→</span>
              </a>
            )}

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
            </>
            )}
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
    size: "md", col: 1, span: 4, rot: 0, y: 0,
    approach: "Users feel anxiety when transactions fail or payment states are unclear — every ambiguous second erodes trust.",
    process: "Mapped the full transaction lifecycle, redesigned confirm/failure/pending states, and made every state visible with plain-language microcopy.",
    solution: "A payment flow that feels transparent by default — clear status, honest errors, and a way back for every wrong turn.",
    linkedProject: { label: "Linked Project", anchor: "#projects" },
  },
  {
    id: "complex",
    problem: "Complex financial products feel overwhelming.",
    category: "Fintech Product Design",
    accent: "#10B981", soft: "#E7FBF3",
    size: "md", col: 5, span: 4, rot: 0, y: 0,
    approach: "Finance tooling drowns users in tables, tabs, and jargon before they can make one decision.",
    process: "Rebuilt the homepage narrative around a single question — 'what should I do next?' — and layered detail on demand.",
    solution: "A homepage that reads like a story a founder can absorb in 15 seconds.",
    linkedProject: { label: "Linked Project", anchor: "#projects" },
  },
  {
    id: "ai",
    problem: "AI products often confuse users.",
    category: "AI UX",
    accent: "#8B5CF6", soft: "#F1ECFE",
    size: "md", col: 9, span: 4, rot: 0, y: 0,
    approach: "AI outputs feel like a black box — users don't know what to ask, what to trust, or what to do next.",
    process: "Designed guided prompts, streaming response states, and explainable citations so the AI feels like a knowledgeable friend.",
    solution: "An AI copilot that shows its thinking and hands control back to the user at every step.",
    linkedProject: { label: "Linked Project", anchor: "#projects" },
  },
  {
    id: "discover",
    problem: "People struggle to discover the right learning opportunities.",
    category: "Marketplace UX",
    accent: "#FF7A59", soft: "#FFEDE4",
    size: "md", col: 1, span: 4, rot: 0, y: 0,
    approach: "Category-based IA forced users to know what they wanted before they could find it.",
    process: "Rebuilt discovery around intent — outcomes, time-to-learn, and skill level — with cards that answer 'why this, why now'.",
    solution: "Workshop discovery that feels curated, not catalog.",
    linkedProject: { label: "Linked Project", anchor: "#projects" },
  },
  {
    id: "clutter",
    problem: "Users abandon products when information feels cluttered.",
    category: "Information Architecture",
    accent: "#00D4FF", soft: "#E1F8FF",
    size: "md", col: 5, span: 4, rot: 0, y: 0,
    approach: "Every screen tried to do everything — nothing had priority, so users chose nothing.",
    process: "Ran content audits, cut 40% of surface area, and rebuilt hierarchy around one primary action per screen.",
    solution: "Screens that feel calm — with the next step always the most obvious thing on the page.",
  },
  {
    id: "value",
    problem: "Businesses lose conversions because users don't understand the value.",
    category: "Product Strategy",
    accent: "#F59E0B", soft: "#FFF3D6",
    size: "md", col: 9, span: 4, rot: 0, y: 0,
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
      className="relative border-t border-border py-20 md:py-28"
      style={{ backgroundColor: "#F8F7F4" }}
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <SceneLabel n="07" title="The Problem Wall" />
            <Reveal>
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.02] tracking-[-0.035em]">
                The problems<br />behind the pixels.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
                Every project on this site started as a problem on a wall — before it became a screen. These are the ones that shaped how I design.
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

              <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {PROBLEMS.map((p, i) => (
                  <motion.button
                    key={p.id}
                    ref={(el) => { cardRefs.current[p.id] = el; }}
                    onClick={() => setOpenId(p.id)}
                    onMouseEnter={() => setHoverId(p.id)}
                    onMouseLeave={() => setHoverId(null)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ type: "spring", stiffness: 220, damping: 22, delay: i * 0.06 }}
                    whileHover={{ y: -4 }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border bg-white p-6 text-left min-h-[220px]"
                    style={{
                      borderColor: "rgba(17,24,39,0.08)",
                      boxShadow: "0 12px 32px -16px rgba(17,24,39,0.12), 0 4px 8px -4px rgba(17,24,39,0.05)",
                    }}
                  >
                    {/* Left accent border */}
                    <div
                      aria-hidden
                      className="absolute left-0 top-6 bottom-6 w-[3px] rounded-r-full opacity-60"
                      style={{ backgroundColor: p.accent }}
                    />

                    {/* Top row: dot + category */}
                    <div className="relative flex items-center gap-2.5 pl-1">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: p.accent }}
                      />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {p.category}
                      </span>
                    </div>

                    {/* Quote */}
                    <p className="relative mt-5 pl-1 text-left font-display text-[clamp(0.92rem,1.05vw,1.05rem)] leading-[1.3] tracking-[-0.01em] text-foreground">
                      "{p.problem}"
                    </p>

                    {/* Bottom row: label + arrow */}
                    <div className="relative mt-5 flex items-center justify-between pl-1">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                        {p.linkedProject ? "Linked Project" : "Design Principle"}
                      </span>
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-200"
                        style={{
                          borderColor: "rgba(17,24,39,0.08)",
                          color: p.accent,
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                          <path d="M3 7h8m0 0L7 3m4 4L7 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Final message */}
        <Reveal delay={0.1}>
          <div className="mt-10 border-t border-[rgba(17,24,39,0.08)] pt-12 text-center md:mt-10">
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
   THE JOURNEY SO FAR — Adventure Map
   ============================================================ */

function AdventureBadge({ icon, color }: { icon: ReactNode; color: string }) {
  return (
    <div
      className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl shadow-lg"
      style={{
        background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 60%, #111827))`,
        boxShadow: `0 12px 32px -8px ${color}40`,
      }}
    >
      {icon}
    </div>
  );
}

const MILESTONES = [
  {
    id: "lesson-01",
    title: "Good UX reduces anxiety.",
    story: "Designing OneTap taught me that in fintech the interface is not the product — the feeling of safety is. Users hesitate at confirm screens because we hand them ambiguity dressed as buttons.",
    lesson: "Every payment screen is a trust screen. Remove the ambiguity and you remove the anxiety.",
    skill: "Learned through OneTap",
    color: "#4F46E5",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 7L9 18l-5-5" />
      </svg>
    ),
  },
  {
    id: "lesson-02",
    title: "Users need clarity more than features.",
    story: "PropFlo AI is packed with capability — CRM, marketing automation, inventory, AI. But visitors don't buy capability; they buy comprehension. My job was to slow the page down so they could speed up.",
    lesson: "A feature nobody understands is worth less than a feature nobody has. Ship clarity first.",
    skill: "Learned through PropFlo AI",
    color: "#00D4FF",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6l3 2" />
      </svg>
    ),
  },
  {
    id: "lesson-03",
    title: "Trust is a design problem.",
    story: "LUCA Plus is a real fintech product. The hardest question wasn't 'what should this page say?' — it was 'why should anyone believe it?'. Trust doesn't come from copy alone; it comes from hierarchy, tone, and restraint.",
    lesson: "In finance, credibility beats creativity. Design the trust signal, then the value proposition.",
    skill: "Learned through LUCA Plus",
    color: "#FF6B6B",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    id: "lesson-04",
    title: "Business goals and user needs must coexist.",
    story: "Working on live client products taught me to stop defending 'good UX' in isolation. The right design is the one that moves a metric a stakeholder cares about while making a user's life easier — not one or the other.",
    lesson: "Design isn't user-first or business-first. It's the search for the answer that serves both.",
    skill: "Learned across live client work",
    color: "#F59E0B",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h4l3-8 4 16 3-8h4" />
      </svg>
    ),
  },
];

function SceneTimeline({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="timeline"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative overflow-hidden border-t border-border py-20 md:py-28"
    >
      {/* subtle adventure map background texture */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden>
        <svg width="100%" height="100%">
          <defs>
            <pattern id="map-dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#111827" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#map-dots)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10">
        <SceneLabel n="08" title="Design Lessons" />
        <Reveal>
          <h2 className="font-display text-[clamp(1.5rem,3.2vw,2.8rem)] leading-[1.02] tracking-[-0.03em]">
            What each project<br />
            <span className="text-muted-foreground">actually taught me.</span>
          </h2>
        </Reveal>

        <AdventureMap openId={openId} setOpenId={setOpenId} />
      </div>
    </section>
  );
}

function AdventureMap({
  openId,
  setOpenId,
}: {
  openId: string | null;
  setOpenId: (id: string | null) => void;
}) {
  // A flowing river path connects all milestones. On desktop it winds;
  // on mobile it becomes a straight vertical trail.
  const pathD = useMemo(() => {
    // Desktop: gentle sine-wave path from top to bottom, centered
    // We use a 100x100 viewBox and compute a smooth curve
    const steps = MILESTONES.length;
    const amplitude = 18; // horizontal sway
    const pts = Array.from({ length: steps }, (_, i) => {
      const y = ((i + 0.5) / steps) * 100;
      const x = 50 + Math.sin((i * Math.PI) / 2) * amplitude;
      return { x, y };
    });
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const cp1x = prev.x;
      const cp1y = (prev.y + cur.y) / 2;
      const cp2x = cur.x;
      const cp2y = cp1y;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${cur.x} ${cur.y}`;
    }
    return d;
  }, []);

  return (
    <div className="relative mt-10">
      {/* Mobile: vertical stack with a simple connecting line */}
      <div className="md:hidden space-y-4">
        {MILESTONES.map((m, i) => (
          <div key={m.id} className="relative">
            {i < MILESTONES.length - 1 && (
              <div className="absolute left-7 top-14 h-[calc(100%+16px)] w-px bg-gradient-to-b from-primary/30 to-transparent" />
            )}
            <MilestoneCard
              milestone={m}
              index={i}
              isOpen={openId === m.id}
              onToggle={() => setOpenId(openId === m.id ? null : m.id)}
            />
          </div>
        ))}
      </div>

      {/* Desktop: winding path with alternating card placement */}
      <div className="relative hidden md:block">
        <svg
          className="pointer-events-none absolute left-1/2 top-0 h-full w-full -translate-x-1/2"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
          style={{ height: `${MILESTONES.length * 260}px`, maxHeight: "100%" }}
        >
          <defs>
            <linearGradient id="river-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.45" />
              <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.75" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          {/* base trail */}
          <path
            d={pathD}
            fill="none"
            stroke="var(--primary)"
            strokeOpacity="0.15"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          {/* animated glow trail */}
          <motion.path
            d={pathD}
            fill="none"
            stroke="url(#river-grad)"
            strokeWidth="0.9"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 2.8, ease: "easeInOut" }}
          />
          {/* milestone nodes on the path */}
          {MILESTONES.map((m, i) => {
            const y = ((i + 0.5) / MILESTONES.length) * 100;
            const x = 50 + Math.sin((i * Math.PI) / 2) * 18;
            return (
              <motion.circle
                key={m.id}
                cx={x}
                cy={y}
                r="1.8"
                fill={m.color}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
              />
            );
          })}
        </svg>

        <div className="relative space-y-6" style={{ paddingTop: "20px", paddingBottom: "20px" }}>
          {MILESTONES.map((m, i) => {
            const leftSide = i % 2 === 0;
            return (
              <Reveal key={m.id} delay={i * 0.08}>
                <div
                  className={`flex items-start gap-5 ${
                    leftSide ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  {/* Card half */}
                  <div className="w-1/2">
                    <div className={leftSide ? "pr-10" : "pl-10"}>
                      <MilestoneCard
                        milestone={m}
                        index={i}
                        isOpen={openId === m.id}
                        onToggle={() => setOpenId(openId === m.id ? null : m.id)}
                      />
                    </div>
                  </div>
                  {/* Center spacer where the path lives */}
                  <div className="w-0 shrink-0" />
                  {/* Empty half for balance */}
                  <div className="w-1/2" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MilestoneCard({
  milestone,
  index,
  isOpen,
  onToggle,
}: {
  milestone: (typeof MILESTONES)[number];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      layout
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-white shadow-[0_8px_30px_-18px_rgba(17,24,39,0.22)] transition-shadow hover:shadow-[0_12px_40px_-18px_rgba(17,24,39,0.28)]"
      onClick={onToggle}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* top accent bar */}
      <div className="h-1 w-full" style={{ background: milestone.color }} />

      <div className="p-5">
        <div className="flex items-start gap-4">
          <AdventureBadge icon={milestone.icon} color={milestone.color} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white"
                style={{ background: milestone.color }}
              >
                {index + 1}
              </span>
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Lesson {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-1.5 font-display text-lg tracking-[-0.02em]">
              {milestone.title}
            </h3>
          </div>
        </div>

        {/* Always-visible story */}
        <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
          {milestone.story}
        </p>

        {/* Expandable details */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-3 border-t border-dashed border-border pt-4">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    The Lesson
                  </span>
                  <p className="mt-1 text-[14px] leading-relaxed text-foreground/85 italic">
                    "{milestone.lesson}"
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1.5 text-[12px] font-semibold">
                  <span className="h-2 w-2 rounded-full" style={{ background: milestone.color }} />
                  {milestone.skill}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* tap hint */}
            <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isOpen ? (
              <>
                <polyline points="18 15 12 9 6 15" />
              </>
            ) : (
              <>
                <polyline points="6 9 12 15 18 9" />
              </>
            )}
          </svg>
              {isOpen ? "Tap to collapse" : "Tap to reveal the lesson"}
        </div>
      </div>
    </motion.div>
  );
}

function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("bhupendrar255@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };
  return (
    <button
      onClick={handleCopy}
      aria-label="Copy email address"
      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:bg-muted"
    >
      {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
    </button>
  );
}

/* ============================================================
   CORE — secret unlock section
   ============================================================ */

/* ============================================================
   TOOLS & WORKFLOW
   ============================================================ */
const TOOL_GROUPS: { label: string; tools: string[] }[] = [
  {
    label: "Product Design",
    tools: [
      "UX Research",
      "User Flows",
      "Information Architecture",
      "Wireframing",
      "Interaction Design",
      "Visual Design",
      "Design Systems",
      "Responsive Design",
      "Accessibility",
      "Prototyping",
    ],
  },
  {
    label: "AI Workflow",
    tools: [
      "AI-assisted UX Research",
      "Prompt Engineering for Design",
      "UX Content Generation",
      "Design Exploration",
      "Rapid Ideation",
    ],
  },
  {
    label: "Tools",
    tools: [
      "Figma",
      "Figma Make",
      "Framer",
      "Notion",
      "FigJam",
      "ChatGPT",
      "Claude",
      "Stitch",
      "Replit",
    ],
  },
];

function SceneTools({ onView }: { onView: () => void }) {
  const ref = useOnView(onView);
  return (
    <section
      id="tools"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative border-t border-border py-20 md:py-28"
      style={{ backgroundColor: "#F8F7F4" }}
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <SceneLabel n="09" title="Tools & Workflow" />
        <Reveal>
          <h2 className="font-display text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.02] tracking-[-0.03em]">
            The kit I ship with.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            The skills, workflows, and tools I reach for — from framing a
            problem to shipping a screen.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_GROUPS.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-white p-5 md:p-6">
                <div className="flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  <span>{group.label}</span>
                  <span className="tabular-nums text-foreground/70">
                    {String(group.tools.length).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.tools.map((t) => (
                    <li
                      key={t}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-[12.5px] font-medium text-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SceneCore({ unlocked }: { unlocked: boolean }) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border py-20 md:py-28"
      style={{
        background:
          "radial-gradient(1000px 500px at 50% 20%, rgba(79,70,229,0.08), transparent 60%), radial-gradient(800px 400px at 80% 80%, rgba(0,212,255,0.08), transparent 60%)",
      }}
    >
      <div className="mx-auto max-w-[1100px] px-6 text-center md:px-10">
        <Reveal>
          <div className="mb-6 flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
            <span className="tabular-nums text-primary">10</span>
            <span className="h-px w-8 bg-border" />
            <span>Let's Talk</span>
          </div>
        </Reveal>
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em]">
            <span className={`h-2 w-2 rounded-full ${unlocked ? "bg-emerald-500" : "bg-muted-foreground"} animate-pulse-glow`} />
            {unlocked ? "You found the core" : "Explore the work to unlock"}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mt-6 font-display text-[clamp(1.8rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.035em]">
            Let's build products <br />
            people <span className="italic text-primary">love using</span>.
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
            Whether it's simplifying fintech experiences, designing AI-powered
            products, or shaping scalable systems — I'm always up for solving
            meaningful product challenges. Open to full-time and contract roles.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=bhupendrar255@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-4 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-glow" />
              Let's Connect
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href={cvAsset.url}
              download="Bhupendra_Rajput_UI_UX_Designer.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-4 text-sm font-semibold text-foreground hover:bg-muted"
            >
              View Resume ↓
            </a>
            <a
              href="https://www.linkedin.com/in/bhupendra-rajput-4872902b3/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-4 text-sm font-semibold text-foreground hover:bg-muted"
            >
              LinkedIn ↗
            </a>
            <CopyEmailButton />
          </div>
        </Reveal>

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
          <a href="https://www.linkedin.com/in/bhupendra-rajput-4872902b3/" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">LinkedIn</a>
          <a href="https://www.behance.net/bhupendrarajput03" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Behance</a>
          <a href={cvAsset.url} download="Bhupendra_Rajput_UI_UX_Designer.pdf" className="hover:text-foreground">Read.cv</a>
        </div>
      </div>
    </footer>
  );
}

// Silence unused-import warnings in strict configs
export const __unused = { useMemo, useTransform };