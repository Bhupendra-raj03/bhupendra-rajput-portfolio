import { createFileRoute } from "@tanstack/react-router";
import asset from "@/assets/Skillnest_case_study.pdf.asset.json";

// Re-serves the SkillNest case study PDF with `Content-Disposition: inline`
// so browsers open it as a page instead of downloading it.
export const Route = createFileRoute("/api/public/skillnest-case-study")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const upstream = await fetch(origin + asset.url);
        if (!upstream.ok || !upstream.body) {
          return new Response("Case study unavailable", { status: 502 });
        }
        return new Response(upstream.body, {
          status: 200,
          headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": 'inline; filename="Skillnest_case_study.pdf"',
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});