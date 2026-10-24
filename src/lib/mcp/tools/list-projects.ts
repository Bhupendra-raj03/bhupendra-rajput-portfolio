import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { PROJECTS } from "../data";

export default defineTool({
  name: "list_projects",
  title: "List portfolio projects",
  description: "Lists portfolio projects with summary and link. Optionally filter by kind (Live or Concept).",
  inputSchema: { kind: z.enum(["Live", "Concept"]).optional() },
  annotations: { readOnlyHint: true },
  handler: ({ kind }) => {
    const items = kind ? PROJECTS.filter((p) => p.kind === kind) : PROJECTS;
    return { content: [{ type: "text", text: JSON.stringify(items, null, 2) }] };
  },
});
