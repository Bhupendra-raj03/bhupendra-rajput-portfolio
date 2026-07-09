import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";

import lucaCover from "@/assets/luca-cover-v2.png.asset.json";
import lucaHomepage from "@/assets/luca-plus-homepage.png.asset.json";

const META = {
  role: "UI/UX Designer",
  company: "Averybit Solutions",
  scope: "Homepage Design Only",
  platform: "Responsive Website",
  industry: "Fintech",
  type: "Live Client Project",
};

const PROCESS = [
  "Homepage audit",
  "Identify UX problems",
  "Content prioritization",
  "Wireframes",
  "Visual exploration",
  "Final homepage",
  "Developer handoff",
];

const PROBLEMS = [
  {
    problem: "Too much information above the fold",
    impact:
      "Visitors couldn't understand what LUCA Plus actually offered in the first few seconds — features, benefits, and integrations all competed for attention at once.",
    decision:
      "Simplified the hierarchy so the hero communicates one clear value proposition, with supporting proof placed below rather than beside it.",
  },
  {
    problem: "Weak trust signals for a fintech audience",
    impact:
      "Finance buyers need to trust a platform before they explore it. Compliance, integrations, and credibility markers were buried lower on the page.",
    decision:
      "Elevated compliance badges, partner logos, and integration proof closer to the hero so trust is established before scroll.",
  },
  {
    problem: "Unclear primary action",
    impact:
      "Multiple CTAs of similar visual weight competed on the same viewport, so users hesitated on what to do next.",
    decision:
      "Established one primary CTA per section with consistent styling, and demoted secondary actions to quieter treatments.",
  },
  {
    problem: "Feature sections read like a list, not a story",
    impact:
      "Each feature was presented with equal weight, so nothing felt important and the page felt long without feeling useful.",
    decision:
      "Grouped features around outcomes finance teams recognise, and used spacing and rhythm to guide the eye from one idea to the next.",
  },
  {
    problem: "Inconsistent spacing and typographic scale",
    impact:
      "Small inconsistencies made the page feel busy and reduced perceived quality — a real problem for a product asking teams to trust it with invoicing.",
    decision:
      "Introduced a consistent type scale and spacing rhythm so the page reads calmly and feels considered on every breakpoint.",
  },
];

const BEFORE_AFTER = {
  before: [
    "Hero tried to explain every feature at once",
    "Trust signals hidden below the fold",
    "Competing CTAs on the same screen",
    "Uneven spacing and mixed type sizes",
  ],
  after: [
    "One clear value proposition on first view",
    "Compliance and integration proof near the hero",
    "One primary CTA per section",
    "Consistent type scale and spacing rhythm",
  ],
};

const HIERARCHY = [
  {
    label: "Typography",
    body:
      "Introduced a defined type scale so headings, sub-headings, and body copy have a clear relationship. Users can scan the page and understand section importance without reading every word.",
  },
  {
    label: "Spacing",
    body:
      "Applied a consistent vertical rhythm between sections so the page breathes. Related content sits closer together, unrelated content is separated — reducing cognitive load.",
  },
  {
    label: "Cards & sections",
    body:
      "Reorganised feature cards around outcomes rather than product surfaces, so a finance lead can match each block to a problem they recognise.",
  },
  {
    label: "Trust signals",
    body:
      "Compliance badges, integration logos, and customer proof were promoted into the upper half of the page where credibility decisions happen.",
  },
  {
    label: "CTAs",
    body:
      "One primary CTA per viewport, with consistent styling and clear language. Secondary actions were kept quiet so the primary path stays obvious.",
  },
];

const LEARNINGS = [
  "Good homepage design isn't about adding more information — it's about helping users understand the product faster.",
  "Balancing business requirements with usability meant prioritising content, not simply removing it.",
  "Design decisions became stronger when supported by reasoning, not visual preference.",
  "Working within existing branding forced sharper thinking about hierarchy, spacing, and rhythm.",
];

export const Route = createFileRoute("/case/luca-plus")({
  component: LucaPlusCase,
  head: () => {
    const title = "LUCA Plus — Homepage UX Case Study · Bhupendra Rajput";
    const description =
      "A live client project for a fintech platform. Homepage redesign focused on clarity, trust, hierarchy, and guiding users toward one primary action.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:image", content: lucaCover.url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: lucaCover.url },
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

function LucaPlusCase() {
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
            LUCA Plus — a homepage that
            <br className="hidden sm:block" /> earns a finance team's trust.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            A live client project for a fintech platform. I was responsible only for the
            homepage — redesigning it around clarity, trust, and a single primary action,
            while respecting existing branding and business constraints.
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
          <img src={lucaCover.url} alt="LUCA Plus homepage cover" className="h-full w-full object-cover" />
        </div>

        <Section label="Overview">
          <div className="grid gap-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              What LUCA Plus is
            </p>
            <p className="text-lg leading-relaxed text-foreground sm:text-xl">
              LUCA Plus is a fintech platform that simplifies financial workflows for
              businesses. My responsibility was redesigning the homepage to improve clarity,
              trust, hierarchy, and conversion — working entirely within existing branding
              and business constraints.
            </p>
          </div>
        </Section>

        <Section label="Scope">
          <div className="grid gap-6 sm:grid-cols-2">
            <Note tone="do" title="What I did">
              Homepage design only — audit, IA, wireframes, high-fidelity UI, and
              developer handoff within an existing design system.
            </Note>
            <Note tone="dont" title="What this isn't">
              Not an end-to-end product redesign. No user interviews were conducted for
              this engagement. Metrics belong to the client and aren't published here.
            </Note>
          </div>
        </Section>

        <Section label="The challenge">
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            The existing homepage tried to communicate every capability at once. Features,
            integrations, and marketing messages competed for the same visual weight, and
            trust signals — critical for a fintech buyer — were buried below the fold. The
            page needed to balance marketing goals with usability, without changing brand
            or product.
          </p>
        </Section>

        <Section label="Goals">
          <ul className="grid gap-x-8 gap-y-3 text-base text-foreground sm:grid-cols-2 sm:text-lg">
            {[
              "Improve clarity of what the product does",
              "Reduce cognitive load on first view",
              "Communicate value within seconds",
              "Strengthen trust signals for a fintech audience",
              "Create a stronger visual hierarchy",
              "Guide users toward one primary action",
              "Stay within existing brand identity",
              "Work consistently across all breakpoints",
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
                "Audited the existing homepage",
                "Identified usability and communication issues",
                "Improved content hierarchy",
                "Created wireframes and IA",
                "Designed high-fidelity homepage UI",
                "Prepared assets and collaborated with developers",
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
                <li>— Existing brand identity had to be respected</li>
                <li>— Homepage-only scope; no other pages redesigned</li>
                <li>— Most existing copy had to be retained</li>
                <li>— Business priorities influenced section order</li>
                <li>— Every decision had to be feasible for the dev team</li>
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

        <Section label="Key UX problems">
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
              src={lucaHomepage.url}
              alt="Redesigned LUCA Plus homepage"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Redesigned homepage — clearer hero, promoted trust signals, one primary action.
          </p>
        </Section>

        <Section label="Visual hierarchy">
          <div className="grid gap-6 sm:grid-cols-2">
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

        <Section label="Responsive thinking">
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            The homepage was designed to work consistently across desktop, tablet, and
            mobile. Type scale, spacing rhythm, and section order were tuned per breakpoint
            so that readability and interaction quality stay the same — the story doesn't
            change just because the screen does.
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
            "This project strengthened my understanding of designing within real business
            constraints. Unlike concept work where everything is flexible, LUCA Plus
            required balancing existing branding, stakeholder priorities, technical
            feasibility, and user needs — and reinforced that successful UX is often
            about simplifying complexity without changing the product itself."
          </p>
        </Section>

        <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-border/60 pt-8">
          <a
            href="https://www.lucaplus.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            Visit live site <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            to="/case/$slug"
            params={{ slug: "propflo" }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Next case study: PropFlo AI <ArrowUpRight className="h-4 w-4" />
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
