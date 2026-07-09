import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";

import propfloCover from "@/assets/propflop-cover-v2.png.asset.json";
import propfloHomepage from "@/assets/propflo-homepage.png.asset.json";

const META = {
  role: "UI/UX Designer",
  company: "Averybit Solutions",
  scope: "Homepage Design Only",
  platform: "Responsive Website",
  industry: "AI · Real-estate CRM",
  type: "Live Client Project",
};

const PROCESS = [
  "Current homepage review",
  "Identify communication problems",
  "Information architecture",
  "Wireframes",
  "Visual design",
  "Responsive refinement",
  "Developer collaboration",
];

const PROBLEMS = [
  {
    problem: "Too many product features competed for attention",
    impact:
      "Lead management, automation, AI, sales tracking, and inventory all fought for the same visual weight, so visitors couldn't quickly understand PropFlo's primary value.",
    decision:
      "Grouped related capabilities into meaningful sections and prioritised the message a real-estate developer or channel partner cares about first.",
  },
  {
    problem: "AI messaging felt abstract",
    impact:
      "Generic AI language didn't help users understand how the platform improved their day-to-day workflow, and made the product feel marketing-heavy instead of useful.",
    decision:
      "Reframed AI capabilities around practical outcomes — faster lead response, better follow-ups, cleaner pipeline — so the benefit lands before the technology is explained.",
  },
  {
    problem: "Weak visual hierarchy",
    impact:
      "Important information blended into supporting content, forcing users to read everything to figure out what mattered.",
    decision:
      "Rebuilt the typography scale, spacing rhythm, and section grouping so users can scan the page and identify key information without reading every paragraph.",
  },
  {
    problem: "Trust signals arrived too late",
    impact:
      "Enterprise buyers decide on credibility within seconds. Client logos, testimonials, and track record sat far down the page.",
    decision:
      "Promoted product screenshots, developer logos, and track-record numbers into the upper portion of the homepage where trust decisions actually happen.",
  },
  {
    problem: "Unclear primary action per section",
    impact:
      "Multiple CTAs of similar weight created hesitation, especially on longer sections describing features and integrations.",
    decision:
      "Established one clear primary action per section with consistent styling, and demoted supporting links so the intended path stays obvious.",
  },
];

const BEFORE_AFTER = {
  before: [
    "Hero packed with features and adjectives",
    "AI described in abstract marketing language",
    "Trust signals buried below the fold",
    "Flat hierarchy — everything felt equally important",
    "Multiple CTAs competing on the same screen",
  ],
  after: [
    "Hero leads with a clear product outcome",
    "AI presented through practical workflow benefits",
    "Client logos, testimonials and metrics promoted upward",
    "Strong type scale and grouping guide the eye",
    "One primary action per section, quieter secondaries",
  ],
};

const HIERARCHY = [
  {
    label: "Grouping",
    body:
      "Related capabilities — marketing, lead management, sales, inventory — were organised into distinct sections instead of listed side by side, so users can navigate by intent rather than by feature name.",
  },
  {
    label: "Prioritisation",
    body:
      "The homepage now leads with what the platform is and who it's for, followed by proof, then depth. Secondary information is available but no longer competes for the first impression.",
  },
  {
    label: "Progressive disclosure",
    body:
      "Enterprise products carry a lot of detail. Sections open with a headline outcome and expand into supporting information, so first-time visitors aren't overwhelmed while returning buyers still find depth.",
  },
  {
    label: "Scanning",
    body:
      "A clearer type scale and consistent spacing rhythm let decision-makers skim the page in under a minute and still leave with the right mental model of the product.",
  },
  {
    label: "Visual hierarchy",
    body:
      "Headlines, sub-headings, body, and metadata each have a defined role. Nothing is bold because it's important — it's important because the hierarchy tells you so.",
  },
];

const TRUST = [
  {
    label: "Product screenshots",
    body:
      "Real dashboards and workflow screens replaced illustrative graphics so users see the actual product early, not a marketing abstraction of it.",
  },
  {
    label: "Client & developer logos",
    body:
      "Logos of leading real-estate developers were promoted near the top of the page — social proof that mirrors the buyer's own peer group.",
  },
  {
    label: "Track record",
    body:
      "Numbers like projects handled, leads managed, and sales empowered give the platform tangible credibility beyond feature claims.",
  },
  {
    label: "Testimonials",
    body:
      "Customer success stories are placed near decision moments so evidence appears exactly when it's needed, not as an afterthought.",
  },
  {
    label: "Clear CTAs",
    body:
      "A single, consistent primary action per section removes ambiguity about the next step and signals a considered product.",
  },
  {
    label: "Spacing & rhythm",
    body:
      "Professional spacing and alignment communicate quality before any copy is read — an important signal for an enterprise buyer.",
  },
];

const LEARNINGS = [
  "Enterprise products don't become easier by removing features — they become easier when information is organised around user priorities instead of business priorities.",
  "AI products should demonstrate practical outcomes before discussing the technology behind them.",
  "Information architecture is a UX tool, not just a content exercise — grouping and order carry as much meaning as the words themselves.",
  "Working inside an existing design system sharpened decisions about hierarchy, rhythm, and restraint.",
];

export const Route = createFileRoute("/case/propflo")({
  component: PropFloCase,
  head: () => {
    const title = "PropFlo AI — Homepage UX Case Study · Bhupendra Rajput";
    const description =
      "A live client project for an AI-powered real-estate CRM. Homepage redesign focused on clarity, information architecture, trust, and enterprise UX.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:image", content: propfloCover.url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: propfloCover.url },
      ],
    };
  },
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
        <div>
          <h1 className="font-display text-2xl font-semibold">This case study didn't load</h1>
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
          >
            Try again
          </button>
        </div>
      </div>
    );
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">Not found</p>
    </div>
  ),
});

function PropFloCase() {
  return (
    <div className="min-h-screen bg-background text-foreground grain-overlay">
      <div className="mx-auto max-w-[1120px] px-4 pb-24 pt-10 sm:px-8 sm:pb-32 sm:pt-14">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to portfolio
        </Link>

        <header className="mt-10 border-b border-border/60 pb-10 sm:mt-14 sm:pb-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Case study · {META.industry} · {META.type}
          </p>
          <h1
            className="mt-4 font-display font-semibold tracking-[-0.035em]"
            style={{ fontSize: "clamp(2.25rem, 6.4vw, 5rem)", lineHeight: 0.98 }}
          >
            PropFlo AI — making a
            <br className="hidden sm:block" /> complex CRM understandable.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            A live client project for an AI-powered real-estate CRM built for developers and
            channel partners. I was responsible only for the homepage — redesigning it around
            clarity, information architecture, and enterprise trust, without changing the
            product or brand.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 text-sm sm:grid-cols-3 lg:grid-cols-6">
            <Meta label="Role" value={META.role} />
            <Meta label="Company" value={META.company} />
            <Meta label="Scope" value={META.scope} />
            <Meta label="Platform" value={META.platform} />
            <Meta label="Industry" value={META.industry} />
            <Meta label="Type" value={META.type} />
          </dl>
        </header>

        <div className="mt-10 overflow-hidden rounded-sm bg-muted sm:mt-14">
          <img
            src={propfloHomepage.url}
            alt="PropFlo AI homepage cover"
            className="h-full w-full object-cover"
          />
        </div>

        <Section label="Overview">
          <div className="grid gap-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              What PropFlo AI is
            </p>
            <p className="text-lg leading-relaxed text-foreground sm:text-xl">
              PropFlo AI is an AI-powered real-estate CRM for developers and channel
              partners. It brings lead management, automation, sales tracking, inventory,
              and customer relationship tools into one platform. My responsibility was
              redesigning the homepage to communicate that value more clearly, simplify
              complex information, and increase user confidence — all within existing
              branding.
            </p>
          </div>
        </Section>

        <Section label="Scope">
          <div className="grid gap-6 sm:grid-cols-2">
            <Note tone="do" title="What I did">
              Homepage design only — audit, information architecture, wireframes,
              high-fidelity UI, responsive layouts, and developer handoff within an
              existing design system.
            </Note>
            <Note tone="dont" title="What this isn't">
              Not a CRM dashboard redesign. Not an end-to-end product redesign. No
              user interviews were conducted for this engagement. Business metrics
              belong to the client and aren't published here.
            </Note>
          </div>
        </Section>

        <Section label="The challenge">
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            PropFlo AI has genuinely powerful capabilities, but the previous homepage tried
            to communicate all of them at once. Enterprise software already feels
            overwhelming to first-time visitors, and AI messaging relied on marketing
            language instead of demonstrating value. The homepage needed to explain a
            complex product without increasing cognitive load, while establishing trust
            within the first few seconds.
          </p>
        </Section>

        <Section label="Goals">
          <ul className="grid gap-x-8 gap-y-3 text-base text-foreground sm:grid-cols-2 sm:text-lg">
            {[
              "Simplify complex product communication",
              "Improve information hierarchy",
              "Create stronger visual hierarchy",
              "Increase trust through product-focused storytelling",
              "Present AI capabilities more clearly",
              "Guide users toward product exploration",
              "Support business conversion goals",
              "Maintain the existing brand identity",
            ].map((g) => (
              <li key={g} className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-foreground/70" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section label="My role">
          <div className="grid gap-8 sm:grid-cols-2">
            <ul className="space-y-3 text-base text-foreground sm:text-lg">
              {[
                "Homepage UX audit",
                "Content hierarchy improvements",
                "Information architecture",
                "Wireframing",
                "Visual design",
                "Responsive layouts",
                "Developer handoff and collaboration",
              ].map((r) => (
                <li key={r} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <div className="rounded-sm border border-border/60 bg-surface p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Constraints
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground sm:text-base">
                <li>— Worked within an established design system</li>
                <li>— Homepage-only scope; no other pages redesigned</li>
                <li>— Existing content and messaging had to be retained</li>
                <li>— Business stakeholders influenced priorities</li>
                <li>— Technical feasibility shaped design decisions</li>
                <li>— Limited timeline</li>
              </ul>
            </div>
          </div>
        </Section>

        <Section label="Process">
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-4">
            {PROCESS.map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground sm:text-sm">
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {step}
                </span>
                {i < PROCESS.length - 1 && (
                  <span className="text-muted-foreground/60">→</span>
                )}
              </li>
            ))}
          </ol>
        </Section>

        <Section label="Key UX challenges">
          <ol className="space-y-10">
            {PROBLEMS.map((p, i) => (
              <li key={p.problem} className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="grid gap-5 sm:grid-cols-3">
                  <ProblemCol label="Problem" value={p.problem} strong />
                  <ProblemCol label="Why it mattered" value={p.impact} />
                  <ProblemCol label="Design decision" value={p.decision} />
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section label="Information architecture">
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Enterprise software often carries a large amount of information. Rather than
            reducing content, I reorganised it into logical groups that let users
            understand the platform progressively — from what it is, to proof it works,
            to how deep it goes.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {HIERARCHY.map((h) => (
              <div key={h.label} className="rounded-sm border border-border/60 bg-surface p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  {h.label}
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground sm:text-[1.05rem]">
                  {h.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section label="Trust & credibility">
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Enterprise buyers form credibility judgements in seconds. Every element on the
            homepage was chosen or repositioned to reinforce that PropFlo AI is a serious,
            production-ready platform — not a demo.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TRUST.map((t) => (
              <div key={t.label} className="rounded-sm border border-border/60 bg-surface p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  {t.label}
                </p>
                <p className="mt-3 text-base leading-relaxed text-foreground sm:text-[1.05rem]">
                  {t.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section label="Before & after">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-sm border border-border/60 bg-surface p-6 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Before
              </p>
              <ul className="mt-5 space-y-3 text-sm text-foreground sm:text-base">
                {BEFORE_AFTER.before.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <X className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-sm border border-foreground/20 bg-foreground/[0.03] p-6 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                After
              </p>
              <ul className="mt-5 space-y-3 text-sm text-foreground sm:text-base">
                {BEFORE_AFTER.after.map((a) => (
                  <li key={a} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-foreground" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-sm border border-border/60 bg-muted">
            <img
              src={propfloHomepage.url}
              alt="Redesigned PropFlo AI homepage"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Redesigned homepage — clearer hero, grouped capabilities, promoted trust signals, one primary action per section.
          </p>
        </Section>

        <Section label="Responsive thinking">
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Enterprise decision-makers evaluate products across desktop, tablet, and
            mobile. The homepage was designed to remain readable, organised, and visually
            consistent on every breakpoint — spacing, type scale, and section order were
            tuned so the story doesn't change with the screen.
          </p>
        </Section>

        <Section label="What I learned">
          <ul className="space-y-5">
            {LEARNINGS.map((l) => (
              <li
                key={l}
                className="max-w-3xl border-l-2 border-foreground/30 pl-5 text-base leading-relaxed text-foreground sm:text-lg"
              >
                {l}
              </li>
            ))}
          </ul>
        </Section>

        <Section label="Final reflection">
          <p
            className="max-w-3xl text-foreground"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "clamp(1.5rem, 2.6vw, 2rem)",
              lineHeight: 1.25,
            }}
          >
            "Designing PropFlo AI strengthened my understanding of enterprise product
            design. Unlike consumer products, enterprise platforms require balancing
            complexity, business requirements, and usability without oversimplifying
            important information. Good UX here isn't about reducing complexity — it's
            about making complexity understandable."
          </p>
        </Section>

        <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-border/60 pt-8">
          <a
            href="https://www.propflo.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            Visit live site <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            to="/case/luca-plus"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Next case study: LUCA Plus <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1.5 text-foreground">{value}</dd>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mt-14 border-t border-border/60 pt-10 sm:mt-20 sm:pt-14">
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </p>
      <div className="mt-6">{children}</div>
    </section>
  );
}

function ProblemCol({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </p>
      <p
        className={
          strong
            ? "mt-2 font-display text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl"
            : "mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base"
        }
      >
        {value}
      </p>
    </div>
  );
}

function Note({
  tone,
  title,
  children,
}: {
  tone: "do" | "dont";
  title: string;
  children: React.ReactNode;
}) {
  const isDo = tone === "do";
  return (
    <div
      className={
        "rounded-sm border p-6 " +
        (isDo
          ? "border-foreground/20 bg-foreground/[0.03]"
          : "border-border/60 bg-surface")
      }
    >
      <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {isDo ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
        {title}
      </p>
      <p className="mt-3 text-base leading-relaxed text-foreground sm:text-[1.05rem]">
        {children}
      </p>
    </div>
  );
}