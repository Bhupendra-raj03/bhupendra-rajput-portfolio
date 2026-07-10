import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import lucaCover from "@/assets/luca-cover-v2.png.asset.json";
import propflopCover from "@/assets/propflop-cover-v2.png.asset.json";

type Section = { label: string; body: string };
type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  cover: string;
  liveUrl: string;
  role: string;
  sector: string;
  timeline: string;
  team: string;
  problem: string;
  approach: Section[];
  outcome: string;
  reflection: string;
};

const CASES: Record<string, CaseStudy> = {
  "luca-plus": {
    slug: "luca-plus",
    title: "LUCA Plus",
    tagline: "Rebuilding a fintech homepage around one buyer question.",
    summary:
      "LUCA Plus is an e-invoicing platform serving finance teams across Australia and New Zealand. I redesigned the homepage IA and hero narrative around the single question every finance buyer has before booking a demo: will this survive my audit?",
    cover: lucaCover.url,
    liveUrl: "https://www.lucaplus.com/",
    role: "Product Designer — homepage, IA, marketing UX",
    sector: "Fintech · B2B Payments",
    timeline: "6 weeks · 2025",
    team: "Solo design · working with founder & engineering",
    problem:
      "The previous homepage tried to explain every product surface at once — e-invoicing, PEPPOL access, ATO compliance, ERP integrations — and buried the outcome. Bounce was high on hero, scroll depth low, and demo requests were skewed toward existing customers rather than net-new pipeline.",
    approach: [
      {
        label: "Reframed the hero around a buyer question",
        body: "Instead of describing features, the hero now leads with the finance-team objection every buyer has: will this survive an audit? Compliance badges, PEPPOL access, and ATO messaging support the claim within one screen.",
      },
      {
        label: "Rebuilt IA around three decision stages",
        body: "Homepage is now sequenced as: what it is → proof it works → how it fits your stack. Each section answers a single question and links to a deeper page, so the homepage never has to be the whole product.",
      },
      {
        label: "Tightened the demo funnel",
        body: "One primary CTA per viewport, consistent language across sections, and social proof placed right before the request-a-demo module so decision moments happen with evidence, not adjectives.",
      },
    ],
    outcome:
      "Clearer funnel from hero to demo request, stronger qualified-lead intent from finance-team titles, and a homepage the founder can walk a prospect through in under 90 seconds.",
    reflection:
      "A B2B homepage isn't a product tour. It's a pitch. My job was to pick the one objection worth answering on the first screen — and let the rest of the site earn the next click.",
  },
  propflo: {
    slug: "propflo",
    title: "PropFlo AI",
    tagline: "Turning a dense enterprise story into a 30-second pitch.",
    summary:
      "PropFlo AI is an AI-native CRM for real-estate developers. I reshaped the marketing site and product narrative so a founder could pitch the platform in 30 seconds and a buyer could understand the value without a demo.",
    cover: propflopCover.url,
    liveUrl: "https://www.propflo.ai/",
    role: "Product Designer — marketing UX, narrative, product screens",
    sector: "AI · Real-estate CRM",
    timeline: "5 weeks · 2025",
    team: "Solo design · working with founder & marketing",
    problem:
      "The original site described the AI in abstract marketing language — intelligent, automated, smart — but buyers in real-estate sales couldn't map any of it to their day. The story was dense, the differentiator was buried, and the product screenshots did most of the convincing whenever prospects finally saw them.",
    approach: [
      {
        label: "Led with tangible outcomes, not adjectives",
        body: "Rewrote the hero and section headers as outcomes a sales manager can recognise: fewer missed follow-ups, faster lead qualification, cleaner pipeline hygiene. AI is the mechanism, not the promise.",
      },
      {
        label: "Showed the product early and often",
        body: "Replaced illustrative graphics with real dashboards and workflow screenshots inside the first two viewports. Evidence up front lets copy be quieter and more confident.",
      },
      {
        label: "Scoped the pitch to one story",
        body: "Cut side-features from the homepage and moved them to dedicated deep pages. The homepage now sells a single, testable idea — the CRM your team actually uses — and the rest of the site earns the depth.",
      },
    ],
    outcome:
      "A story the founder can pitch in 30 seconds, demo requests skewed toward qualified real-estate ops leaders, and a marketing surface that stops selling AI and starts selling outcomes.",
    reflection:
      "Users don't trust the words AI-powered or intelligent. They trust screenshots, workflows, and outcomes they recognise from their week. Show intelligence — don't describe it.",
  },
};

export const Route = createFileRoute("/case/$slug")({
  component: CaseStudyPage,
  loader: ({ params }) => {
    const study = CASES[params.slug];
    if (!study) throw notFound();
    return { study };
  },
  head: ({ loaderData }) => {
    const study = loaderData?.study;
    if (!study) return {};
    const title = `${study.title} — Case Study · Bhupendra Rajput`;
    const description = study.tagline;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:image", content: study.cover },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: study.cover },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold">Case study not found</h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>
      </div>
    </div>
  ),
  errorComponent: function ErrorComponent({ reset }) {
    const router = useRouter();
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 text-center">
        <div>
          <h1 className="font-display text-2xl font-semibold">This case study didn't load</h1>
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
          >
            Try again
          </button>
        </div>
      </div>
    );
  },
});

function CaseStudyPage() {
  const { study } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background text-foreground grain-overlay">
      <div className="mx-auto max-w-[1100px] px-4 pb-24 pt-10 sm:px-8 sm:pb-32 sm:pt-14">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to portfolio
        </Link>

        <header className="mt-10 border-b border-border/60 pb-10 sm:mt-14 sm:pb-14">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Case study · {study.sector}
          </p>
          <h1
            className="mt-4 font-display font-semibold tracking-[-0.035em]"
            style={{ fontSize: "clamp(2.25rem, 6vw, 4.5rem)", lineHeight: 0.98 }}
          >
            {study.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {study.tagline}
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 text-sm sm:grid-cols-4">
            <Meta label="Role" value={study.role} />
            <Meta label="Sector" value={study.sector} />
            <Meta label="Timeline" value={study.timeline} />
            <Meta label="Team" value={study.team} />
          </dl>
        </header>

        <div className="mt-10 overflow-hidden rounded-sm bg-muted sm:mt-14">
          <img
            src={study.cover}
            alt={`${study.title} cover`}
            className="h-full w-full object-cover"
          />
        </div>

        <Section label="Overview">
          <p className="text-lg leading-relaxed text-foreground sm:text-xl">{study.summary}</p>
        </Section>

        <Section label="Problem">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {study.problem}
          </p>
        </Section>

        <Section label="Approach">
          <ol className="space-y-8">
            {study.approach.map((step: Section, i: number) => (
              <li
                key={step.label}
                className="grid gap-3 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-6"
              >
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                    {step.label}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section label="Outcome">
          <p className="text-base leading-relaxed text-foreground sm:text-lg">{study.outcome}</p>
        </Section>

        <Section label="Reflection">
          <p
            className="max-w-3xl text-foreground"
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "clamp(1.5rem, 2.6vw, 2rem)",
              lineHeight: 1.2,
            }}
          >
            "{study.reflection}"
          </p>
        </Section>

        <div className="mt-14 flex flex-wrap items-center gap-4 border-t border-border/60 pt-8">
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
          >
            Visit live site <ArrowUpRight className="h-4 w-4" />
          </a>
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
      <div className="mt-5">{children}</div>
    </section>
  );
}
