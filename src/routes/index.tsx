import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useInView,
  AnimatePresence,
} from "motion/react";

import bhupendraPortrait from "@/assets/bhupendra-portrait.png.asset.json";
import lucaHomepage from "@/assets/luca-plus-homepage.png.asset.json";
import lucaCover from "@/assets/luca-cover-v2.png.asset.json";
import lucaPoster from "@/assets/luca-poster.png.asset.json";
import propfloWebsite from "@/assets/propflo-website.png.asset.json";
import propflopCover from "@/assets/propflop-cover-v2.png.asset.json";
import onetapCover from "@/assets/onetap-cover.png.asset.json";
import skillnestCover from "@/assets/skillnest-cover.png.asset.json";
import problemFrameAsset from "@/assets/problem-frame.png.asset.json";
import designFrameAsset from "@/assets/design-frame.png.asset.json";
import resultFrameAsset from "@/assets/result-frame.png.asset.json";
import researchFrameAsset from "@/assets/research-frame.png.asset.json";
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
          knowsAbout: [
            "UI/UX Design",
            "Fintech UX",
            "AI Product Design",
            "Design Systems",
            "UX Strategy",
          ],
          sameAs: ["https://www.linkedin.com/in/bhupendra-rajput"],
        }),
      },
    ],
  }),
});

/* ============================================================
   Bhupendra Rajput — A chaptered interactive walkthrough.
   Nine chapters, each with its own visual language.
   ============================================================ */

const CHAPTERS = [
  { id: "overture", label: "Who are you?" },
  { id: "signal", label: "Can I trust you?" },
  { id: "vault", label: "Best work" },
  { id: "method", label: "How you solve" },
  { id: "mind", label: "How you think" },
  { id: "concepts", label: "Self-initiated" },
  { id: "craft", label: "Collaboration" },
  { id: "lessons", label: "Honesty" },
  { id: "close", label: "Let's work" },
] as const;

function Portfolio() {
  const [active, setActive] = useState(0);
  return (
    <main className="relative bg-background text-foreground grain-overlay">
      <ChapterIndicator active={active} />
      <ScrollTracker onActiveChange={setActive} />
      <Chapter01Overture />
      <Chapter02Signal />
      <Chapter03Vault />
      <Chapter04Method />
      <Chapter05Mind />
      <Chapter06Concepts />
      <Chapter07Craft />
      <Chapter08Lessons />
      <Chapter09Close />
    </main>
  );
}

/* ---------- Global chrome ---------- */

function ChapterIndicator({ active }: { active: number }) {
  const ch = CHAPTERS[active] ?? CHAPTERS[0];
  return (
    <div className="fixed top-5 right-5 z-50 hidden md:flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-muted-foreground bg-background/60 backdrop-blur px-3 py-2 rounded-full border border-border/60">
      <span className="font-mono text-foreground">
        {String(active + 1).padStart(2, "0")}
        <span className="text-muted-foreground"> / {String(CHAPTERS.length).padStart(2, "0")}</span>
      </span>
      <span className="w-px h-3 bg-border" />
      <span>{ch.label}</span>
    </div>
  );
}

function ScrollTracker({ onActiveChange }: { onActiveChange: (i: number) => void }) {
  useEffect(() => {
    const handler = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let idx = 0;
      for (let i = 0; i < CHAPTERS.length; i++) {
        const el = document.getElementById(`ch-${CHAPTERS[i].id}`);
        if (el && el.offsetTop <= y) idx = i;
      }
      onActiveChange(idx);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [onActiveChange]);
  return null;
}

/* ============================================================
   01 — OVERTURE
   ============================================================ */

function Chapter01Overture() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const smx = useSpring(mx, { stiffness: 60, damping: 20 });
  const smy = useSpring(my, { stiffness: 60, damping: 20 });

  const [typed, setTyped] = useState("");
  const full = "Product designer. Fintech · AI · Enterprise.";
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(t);
    }, 42);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="ch-overture"
      ref={wrapRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between px-6 md:px-12 pt-16 pb-10"
    >
      {/* spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: useTransform(
            [smx, smy],
            ([x, y]) =>
              `radial-gradient(600px circle at ${x}% ${y}%, color-mix(in oklab, var(--primary) 10%, transparent), transparent 60%)`
          ),
        }}
      />
      {/* top rail */}
      <div className="relative flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
        <span className="font-mono">BR — Portfolio · v2</span>
        <span className="hidden sm:inline">India · GMT+5:30</span>
      </div>

      {/* Center oversized type */}
      <div className="relative">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[15vw] md:text-[13vw] leading-[0.88] tracking-[-0.04em] text-foreground"
        >
          Bhupendra
          <br />
          <span className="italic text-primary font-normal">Rajput.</span>
        </motion.h1>
        <div className="mt-6 md:mt-8 flex items-end justify-between gap-6 flex-wrap">
          <p className="font-mono text-sm md:text-base text-muted-foreground max-w-md">
            {typed}
            <span className="inline-block w-[8px] h-[1em] align-[-2px] bg-foreground/70 ml-0.5 animate-pulse-glow" />
          </p>
          <div className="text-right text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            <div>01 / 09</div>
            <div className="text-foreground mt-1">Overture</div>
          </div>
        </div>
      </div>

      {/* bottom row */}
      <div className="relative flex items-end justify-between gap-6 flex-wrap">
        <div className="flex items-center gap-4">
          <img
            src={bhupendraPortrait.url}
            alt="Portrait of Bhupendra Rajput"
            className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover ring-1 ring-border shadow-sm"
          />
          <div className="text-sm">
            <div className="font-display text-foreground">Bhupendra Rajput</div>
            <div className="text-muted-foreground">UI/UX Designer · 1+ yr shipping</div>
          </div>
        </div>
        <p className="max-w-sm text-sm text-foreground/80 italic">
          Scroll. This isn't a portfolio — it's a walkthrough of how I think.
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   02 — SIGNAL (ticker → fact block)
   ============================================================ */

const FACTS = [
  { k: "Experience", v: "1+ year, full-time" },
  { k: "Previously", v: "Averybit Solutions" },
  { k: "Base", v: "India · Remote-ready" },
  { k: "Live products", v: "LUCA Plus · PropFlo AI" },
  { k: "Concepts", v: "OneTap · SkillNest" },
  { k: "Focus", v: "Fintech · AI · Enterprise SaaS" },
];

function Chapter02Signal() {
  const ticker =
    "1+ yr · India · Fintech · AI · SaaS · Marketplace · Enterprise · Previously Averybit Solutions · 2 live products · 2 concept explorations · ";
  return (
    <section id="ch-signal" className="relative py-24 md:py-32 bg-[#F8F7F4] border-y border-border/60">
      {/* ticker */}
      <div className="overflow-hidden whitespace-nowrap">
        <div className="inline-flex animate-marquee font-display text-[8vw] md:text-[5vw] tracking-[-0.03em] text-foreground/90">
          <span className="pr-12">{ticker.repeat(4)}</span>
          <span className="pr-12">{ticker.repeat(4)}</span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-12 mt-16 md:mt-24">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-section text-foreground">Here's what's real.</h2>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-mono">02 / Signal</div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border/70 border-y border-border/70">
          {FACTS.map((f) => (
            <div key={f.k} className="py-6 sm:py-8 px-0 sm:px-6 first:pl-0">
              <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{f.k}</div>
              <div className="mt-2 font-display text-xl md:text-2xl text-foreground">{f.v}</div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground max-w-xl">
          One year in, focused on shipping — not on inflating scope. Every project below is either live in production or a self-initiated concept, clearly labeled.
        </p>
      </div>
    </section>
  );
}

/* ============================================================
   03 — VAULT (Live work, emphasized)
   ============================================================ */

function Chapter03Vault() {
  return (
    <section id="ch-vault" className="relative">
      <div className="mx-auto max-w-6xl px-6 md:px-12 pt-24 md:pt-32 pb-12">
        <div className="flex items-baseline justify-between">
          <h2 className="text-section">The work that shipped.</h2>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-mono">03 / Vault</div>
        </div>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Two live products. Real users. Real constraints. Concepts live in a later chapter.
        </p>
      </div>

      <LucaEditorial />
      <PropfloDemo />
    </section>
  );
}

function LucaEditorial() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <article ref={ref} className="relative border-t border-border/60 py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 grid grid-cols-12 gap-6">
        {/* vertical marginalia */}
        <div className="hidden md:flex col-span-1 items-start justify-center">
          <div className="sticky top-24 [writing-mode:vertical-rl] rotate-180 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Live · LUCA Plus · Homepage
          </div>
        </div>

        {/* prose */}
        <div className="col-span-12 md:col-span-6 md:col-start-2">
          <div className="text-xs uppercase tracking-[0.22em] text-primary font-mono">Editorial story · 01</div>
          <h3 className="mt-3 font-display text-4xl md:text-6xl leading-[0.95] tracking-[-0.03em]">
            LUCA Plus.
            <br />
            <span className="text-muted-foreground italic font-normal">Making B2B invoicing feel human.</span>
          </h3>
          <div className="mt-8 space-y-5 text-[15px] leading-[1.7] text-foreground/85">
            <p>
              LUCA Plus is a live e-invoicing platform serving accountants and finance teams. I designed the public homepage — the surface that decides whether a busy CFO reads the next screen or closes the tab.
            </p>
            <p>
              The old page led with features. The rebuild leads with a single promise: <em>compliance without the paperwork</em>. Everything below earns that claim — proof, mechanics, calm typography, one clear action.
            </p>
            <p>
              Shipped in production. Design owned by me end-to-end — brief, wireframes, iteration with engineering, handoff.
            </p>
          </div>
          <a
            href="https://lucaplus.com"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-mono uppercase tracking-[0.18em] text-foreground border-b border-foreground/40 hover:border-primary hover:text-primary transition-colors"
          >
            Visit live site ↗
          </a>
        </div>

        {/* stacked frames */}
        <motion.div style={{ y }} className="col-span-12 md:col-span-4 md:col-start-9 space-y-5">
          <FrameCard src={lucaHomepage.url} alt="LUCA Plus homepage — hero" label="01 · Problem" note="Homepage led with features, buried the promise." />
          <FrameCard src={lucaCover.url} alt="LUCA Plus homepage — layout" label="02 · Design" note="Single-promise hero, calm proof, one action." />
          <FrameCard src={lucaPoster.url} alt="LUCA Plus poster" label="03 · Result" note="Live in production. Owned end-to-end." />
        </motion.div>
      </div>
    </article>
  );
}

function FrameCard({ src, alt, label, note }: { src: string; alt: string; label: string; note: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4, once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-sm">
        <img src={src} alt={alt} className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-700" />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <div className="text-[11px] uppercase tracking-[0.2em] font-mono text-primary">{label}</div>
        <div className="text-xs text-muted-foreground italic text-right max-w-[70%]">{note}</div>
      </div>
    </motion.div>
  );
}

function PropfloDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // 3 states of the walkthrough
  const stages = [
    { title: "Frame the pitch", body: "Real-estate agents scan, they don't read. The hero has to answer 'what and for who' in one line." },
    { title: "Show the product", body: "AI features aren't sold with a badge — they're sold with a screenshot of the output someone actually needs." },
    { title: "Earn the click", body: "One primary CTA, one secondary. Trust cluster below, not above. The click is the whole point of the page." },
  ];

  return (
    <article ref={ref} className="relative border-t border-border/60 bg-[#FCFBF7]">
      <div className="mx-auto max-w-7xl px-6 md:px-12 grid grid-cols-12 gap-8 py-20 md:py-28">
        {/* left narration */}
        <div className="col-span-12 md:col-span-5 space-y-24 md:space-y-40">
          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-primary font-mono">Interactive demo · 02</div>
            <h3 className="mt-3 font-display text-4xl md:text-5xl leading-[0.95] tracking-[-0.03em]">
              PropFlo AI.
              <br />
              <span className="text-muted-foreground italic font-normal">A real-estate CRM that closes deals.</span>
            </h3>
            <p className="mt-6 text-[15px] leading-[1.7] text-foreground/85">
              I designed the homepage for PropFlo AI — a live product used by real-estate brokerages. Scroll through the three moves that shaped the page.
            </p>
          </div>
          {stages.map((s, i) => (
            <PropfloStage key={i} index={i} title={s.title} body={s.body} />
          ))}
          <a
            href="https://propflo.ai"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-[0.18em] text-foreground border-b border-foreground/40 hover:border-primary hover:text-primary transition-colors"
          >
            See it live ↗
          </a>
        </div>

        {/* sticky device */}
        <div className="col-span-12 md:col-span-7">
          <div className="sticky top-24">
            <div className="relative aspect-[4/3] rounded-xl border border-border overflow-hidden bg-white shadow-[0_30px_80px_-40px_rgba(17,24,39,0.25)]">
              <PropfloCrossfade progress={scrollYProgress} images={[propflopCover.url, propfloWebsite.url, propflopCover.url]} />
              <div className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-[0.22em] bg-background/80 backdrop-blur px-2 py-1 rounded">
                LIVE · propflo.ai
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-glow" />
              Scroll left column to advance
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function PropfloStage({ index, title, body }: { index: number; title: string; body: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6, once: false });
  return (
    <motion.div
      ref={ref}
      animate={{ opacity: inView ? 1 : 0.35 }}
      transition={{ duration: 0.5 }}
      className="pl-6 border-l-2 border-foreground/10 [&.active]:border-primary"
    >
      <div className="text-[11px] uppercase tracking-[0.22em] font-mono text-muted-foreground">
        Move {String(index + 1).padStart(2, "0")}
      </div>
      <div className="mt-2 font-display text-2xl md:text-3xl">{title}</div>
      <p className="mt-3 text-[15px] leading-[1.7] text-foreground/80">{body}</p>
    </motion.div>
  );
}

function PropfloCrossfade({
  progress,
  images,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  images: string[];
}) {
  const opacities = images.map((_, i) => {
    const start = i / images.length;
    const mid = (i + 0.5) / images.length;
    const end = (i + 1) / images.length;
    return useTransform(progress, [start, mid, end], [0, 1, 0]);
  });
  return (
    <>
      {images.map((src, i) => (
        <motion.img
          key={i}
          src={src}
          alt=""
          style={{ opacity: opacities[i] }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ))}
      <motion.img
        src={images[0]}
        alt="PropFlo AI homepage"
        style={{ opacity: useTransform(progress, [0, 0.05], [1, 0]) }}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </>
  );
}

/* ============================================================
   04 — METHOD (horizontal snap)
   ============================================================ */

const METHOD_STEPS = [
  {
    n: "01",
    title: "Listen",
    body: "Every project starts by writing down the exact sentence the user would say when frustrated. That sentence becomes the north star.",
    tag: "Discovery",
    img: researchFrameAsset.url,
  },
  {
    n: "02",
    title: "Frame",
    body: "Before touching Figma, I write the problem in one line and the success metric in one line. If I can't, I don't know the problem yet.",
    tag: "Problem framing",
    img: problemFrameAsset.url,
  },
  {
    n: "03",
    title: "Prototype",
    body: "Low fidelity first, always. The ugliest version reveals whether the flow makes sense — polish hides broken flows.",
    tag: "Design",
    img: designFrameAsset.url,
  },
  {
    n: "04",
    title: "Ship",
    body: "Handoff is a conversation, not a folder. I sit with engineering, watch the first build, and iterate before it goes live.",
    tag: "Delivery",
    img: resultFrameAsset.url,
  },
];

function Chapter04Method() {
  return (
    <section id="ch-method" className="relative py-24 md:py-32 bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-6 md:px-12 flex items-baseline justify-between">
        <h2 className="text-section text-background">How the sausage gets made.</h2>
        <div className="text-[11px] uppercase tracking-[0.22em] text-background/60 font-mono">04 / Method</div>
      </div>
      <p className="mx-auto max-w-6xl px-6 md:px-12 mt-4 max-w-xl text-background/70">
        Four moves I repeat, in order, on every project — big or small. Drag or scroll →
      </p>

      <div className="mt-12 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-6 px-6 md:px-12 pb-8">
          {METHOD_STEPS.map((s) => (
            <div
              key={s.n}
              className="snap-center shrink-0 w-[85vw] md:w-[560px] rounded-2xl border border-background/15 bg-background/5 backdrop-blur overflow-hidden"
            >
              <div className="aspect-[16/10] bg-background/10 overflow-hidden">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover opacity-90" />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] font-mono text-background/60">
                  <span>Step {s.n}</span>
                  <span>{s.tag}</span>
                </div>
                <h3 className="mt-3 font-display text-3xl md:text-4xl">{s.title}.</h3>
                <p className="mt-3 text-background/75 text-[15px] leading-[1.6]">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-6 md:px-12 mt-2 text-[11px] font-mono uppercase tracking-[0.22em] text-background/50">
        01 → 02 → 03 → 04
      </div>
    </section>
  );
}

/* ============================================================
   05 — MIND (typographic manifesto)
   ============================================================ */

const PRINCIPLES = [
  { n: "01", claim: "Users don't read. They scan.", proof: "So LUCA Plus's hero says one thing, not five." },
  { n: "02", claim: "Constraints beat inspiration.", proof: "Every PropFlo section was written before it was designed." },
  { n: "03", claim: "The ugliest version tells the truth.", proof: "Low-fi mocks caught two broken flows before handoff." },
  { n: "04", claim: "Details are not decoration.", proof: "A 2px radius change moved a CTA's perceived weight." },
  { n: "05", claim: "Design is a conversation with engineering.", proof: "I sit with devs on day one, not day thirty." },
  { n: "06", claim: "Ship, then learn. Don't polish, then hope.", proof: "Every live surface I've shipped taught me something the file didn't." },
];

function Chapter05Mind() {
  return (
    <section id="ch-mind" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        <div className="flex items-baseline justify-between">
          <h2 className="text-section">Six things I actually believe.</h2>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-mono">05 / Mind</div>
        </div>
        <p className="mt-4 max-w-xl text-muted-foreground">Hover any line to see where it came from.</p>

        <ol className="mt-14 md:mt-20 divide-y divide-border/60">
          {PRINCIPLES.map((p) => (
            <PrincipleRow key={p.n} n={p.n} claim={p.claim} proof={p.proof} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function PrincipleRow({ n, claim, proof }: { n: string; claim: string; proof: string }) {
  const [open, setOpen] = useState(false);
  return (
    <li
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
      className="group py-6 md:py-8 outline-none cursor-default"
    >
      <div className="flex items-baseline gap-6 md:gap-10">
        <span className="font-mono text-xs text-muted-foreground w-8 shrink-0">{n}</span>
        <span
          className="font-display text-3xl md:text-5xl leading-[1.05] tracking-[-0.03em] text-foreground/90 group-hover:text-primary transition-colors"
        >
          {claim}
        </span>
      </div>
      <AnimatePresence>
        {open && (
          <motion.p
            initial={{ opacity: 0, y: -6, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="ml-14 md:ml-[4.5rem] mt-3 text-sm md:text-base italic text-muted-foreground max-w-2xl overflow-hidden"
          >
            → {proof}
          </motion.p>
        )}
      </AnimatePresence>
    </li>
  );
}

/* ============================================================
   06 — CONCEPTS (asymmetric: phone + journey ribbon)
   ============================================================ */

function Chapter06Concepts() {
  return (
    <section id="ch-concepts" className="relative py-24 md:py-32 bg-[#F4F1E8]">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="flex items-baseline justify-between">
          <h2 className="text-section">What I explore on my own.</h2>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-mono">06 / Concepts</div>
        </div>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Not client work. Self-initiated concepts — a way to stretch outside the day job. Labeled clearly.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-12 mt-16 grid grid-cols-12 gap-8 items-center">
        <OneTapPhone />
        <SkillNestJourney />
      </div>
    </section>
  );
}

function OneTapPhone() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-50, 50], [8, -8]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-50, 50], [-8, 8]), { stiffness: 80, damping: 15 });
  return (
    <div className="col-span-12 md:col-span-5">
      <div className="text-[11px] uppercase tracking-[0.22em] font-mono text-secondary">Concept · self-initiated</div>
      <h3 className="mt-2 font-display text-3xl md:text-4xl">OneTap.</h3>
      <p className="mt-2 text-muted-foreground italic">Fintech · one-tap payment concept.</p>

      <div
        ref={ref}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(e.clientX - r.left - r.width / 2);
          my.set(e.clientY - r.top - r.height / 2);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        className="mt-8 flex justify-center [perspective:1200px]"
      >
        <motion.div
          style={{ rotateX: rx, rotateY: ry }}
          className="relative w-[220px] md:w-[260px] aspect-[9/19] rounded-[36px] border border-foreground/20 bg-foreground shadow-[0_40px_80px_-30px_rgba(17,24,39,0.4)] overflow-hidden"
        >
          <img src={onetapCover.url} alt="OneTap concept — mobile screen" className="w-full h-full object-cover" />
          <div className="absolute top-2 left-1/2 -translate-x-1/2 h-1.5 w-16 rounded-full bg-foreground/40" />
        </motion.div>
      </div>
      <p className="mt-6 text-sm text-foreground/75 max-w-sm mx-auto text-center">
        Exploring what "one tap" really means when the underlying flow still needs auth, confirmation, and receipt.
      </p>
    </div>
  );
}

function SkillNestJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4, once: true });
  const steps = [
    { t: "Discover", d: "Learner lands, needs proof this isn't another course dump." },
    { t: "Commit", d: "Small first action — 60-second skill check, not signup." },
    { t: "Build", d: "Project-based path with a visible finish line." },
    { t: "Prove", d: "Portfolio artifact the learner actually wants to share." },
  ];
  return (
    <div className="col-span-12 md:col-span-7">
      <div className="text-[11px] uppercase tracking-[0.22em] font-mono text-secondary">Concept · self-initiated</div>
      <h3 className="mt-2 font-display text-3xl md:text-4xl">SkillNest.</h3>
      <p className="mt-2 text-muted-foreground italic">Marketplace · learn-by-doing concept.</p>

      <div className="mt-8 rounded-xl border border-border bg-surface p-6 md:p-8 overflow-hidden">
        <img src={skillnestCover.url} alt="SkillNest concept — cover" className="w-full h-40 object-cover rounded-md mb-6 opacity-90" />

        <div ref={ref} className="relative">
          {/* horizontal line */}
          <svg className="absolute left-0 right-0 top-4 h-2 w-full" viewBox="0 0 400 4" preserveAspectRatio="none">
            <motion.line
              x1="0"
              y1="2"
              x2="400"
              y2="2"
              stroke="currentColor"
              strokeWidth="1"
              className="text-foreground/30"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              strokeDasharray="4 4"
            />
          </svg>
          <div className="grid grid-cols-4 gap-3 relative">
            {steps.map((s, i) => (
              <motion.div
                key={s.t}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 * i + 0.3, duration: 0.5 }}
                className="pt-1"
              >
                <div className="h-3 w-3 rounded-full bg-primary ring-4 ring-surface mb-3" />
                <div className="text-[11px] uppercase font-mono tracking-[0.15em] text-primary">0{i + 1}</div>
                <div className="font-display text-base md:text-lg mt-1">{s.t}</div>
                <div className="text-xs text-muted-foreground leading-snug mt-1">{s.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   07 — CRAFT (three-column editorial)
   ============================================================ */

const CRAFT_COLS = [
  {
    kicker: "Design tools",
    title: "Where I actually work.",
    body: "Figma is home. Auto-layout, variants, a shared token file — the boring plumbing that lets me move fast without breaking the design system.",
    tags: ["Figma", "Auto-layout", "Variants", "Tokens", "Prototyping", "FigJam"],
  },
  {
    kicker: "Product thinking",
    title: "What I ask before I open Figma.",
    body: "Who is this for, what job are they hiring the screen to do, what's the one thing they need to leave with, and how will we know it worked?",
    tags: ["User flows", "JTBD", "Heuristics", "Competitive teardown", "Metrics"],
  },
  {
    kicker: "Developer handoff",
    title: "How the file becomes a product.",
    body: "Named layers, consistent tokens, annotated interactions. I stay in the Slack channel through the first build — a Figma file isn't a deliverable, a shipped screen is.",
    tags: ["Specs", "Tokens", "QA passes", "Motion notes", "Reviews"],
  },
];

function Chapter07Craft() {
  return (
    <section id="ch-craft" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="flex items-baseline justify-between">
          <h2 className="text-section">Craft &amp; collaboration.</h2>
          <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-mono">07 / Craft</div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {CRAFT_COLS.map((c) => (
            <div key={c.kicker} className="md:border-l md:border-border/60 md:pl-6 first:md:border-l-0 first:md:pl-0">
              <div className="text-[11px] uppercase tracking-[0.22em] font-mono text-primary">{c.kicker}</div>
              <h3 className="mt-3 font-display text-2xl md:text-[26px] leading-tight">{c.title}</h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-foreground/80">{c.body}</p>
              <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground">
                {c.tags.map((t, i) => (
                  <span key={t}>
                    {t}
                    {i < c.tags.length - 1 && <span className="ml-3 text-border">·</span>}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   08 — LESSONS (sticky prompt + notes)
   ============================================================ */

const LESSONS = [
  {
    at: "Month 3",
    body: "Shipped a hero I loved and users ignored. Learned: the design that wins in critique isn't the one that wins in analytics. Test the promise, not the pixels.",
  },
  {
    at: "Month 5",
    body: "Handed off a beautiful file with no motion notes. Dev built it flat. Learned: interaction lives in the handoff doc, not in your head.",
  },
  {
    at: "Month 8",
    body: "Argued for a feature the CFO didn't ask for. It shipped. Nobody used it. Learned: your best argument is a user quote, not your taste.",
  },
  {
    at: "Month 11",
    body: "Redesigned a page three times chasing polish. Missed the deadline by a week. Learned: 'done' is a design decision.",
  },
];

function Chapter08Lessons() {
  return (
    <section id="ch-lessons" className="relative py-24 md:py-32 bg-[#FBFAF5]">
      <div className="mx-auto max-w-6xl px-6 md:px-12 grid grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-5">
          <div className="md:sticky md:top-24">
            <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-mono">08 / Lessons</div>
            <h2 className="mt-3 font-display text-4xl md:text-6xl leading-[0.95] tracking-[-0.03em]">
              What I got<br />
              <span className="italic text-secondary">wrong.</span>
            </h2>
            <p className="mt-6 text-muted-foreground max-w-xs">
              A designer who won't tell you their mistakes is either lying or hasn't shipped enough. Four honest notes from year one.
            </p>
          </div>
        </div>
        <div className="col-span-12 md:col-span-7 space-y-12">
          {LESSONS.map((l, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="border-l-2 border-secondary/60 pl-5"
            >
              <div className="text-[11px] uppercase tracking-[0.22em] font-mono text-secondary">{l.at}</div>
              <p className="mt-3 text-lg md:text-xl leading-[1.55] text-foreground/90">{l.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   09 — CLOSE
   ============================================================ */

function Chapter09Close() {
  return (
    <section id="ch-close" className="relative min-h-screen flex flex-col justify-center items-center px-6 py-24 text-center overflow-hidden">
      <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-mono">09 / Close</div>
      <h2 className="mt-6 font-display text-[10vw] md:text-[6.5vw] leading-[0.95] tracking-[-0.035em] max-w-5xl">
        I'm looking for a<br />
        <span className="italic text-primary">product team that ships.</span>
      </h2>
      <p className="mt-6 max-w-md text-muted-foreground">
        Fintech, AI, or serious SaaS. Remote or India-based. Comfortable being the youngest voice in the room, and useful there.
      </p>

      <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-lg md:text-xl font-display">
        <MagneticLink href="mailto:bhupendra.rajput.design@gmail.com">Email →</MagneticLink>
        <span className="text-border">·</span>
        <MagneticLink href="https://www.linkedin.com/in/bhupendra-rajput" external>LinkedIn ↗</MagneticLink>
        <span className="text-border">·</span>
        <MagneticLink href={cvAsset.url} download>Download CV ↓</MagneticLink>
      </div>

      <div className="mt-20 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-glow" />
        Bhupendra Rajput · India · GMT+5:30 · Open to roles
      </div>
      <div className="mt-6 text-[11px] font-mono uppercase tracking-[0.22em] text-muted-foreground/70">
        End of walkthrough. Thanks for scrolling.
      </div>
    </section>
  );
}

function MagneticLink({
  href,
  children,
  external,
  download,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  download?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      download={download}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="relative inline-block border-b border-foreground/40 hover:border-primary hover:text-primary transition-colors pb-1"
    >
      {children}
    </motion.a>
  );
}
