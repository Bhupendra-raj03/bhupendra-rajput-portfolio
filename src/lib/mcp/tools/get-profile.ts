import { defineTool } from "@lovable.dev/mcp-js";
import { PROFILE } from "../data";

export default defineTool({
  name: "get_profile",
  title: "Get designer profile",
  description: "Returns Bhupendra Rajput's public profile: role, focus, skills, tools and contact links.",
  inputSchema: {},
  annotations: { readOnlyHint: true },
  handler: () => ({ content: [{ type: "text", text: JSON.stringify(PROFILE, null, 2) }] }),
});
