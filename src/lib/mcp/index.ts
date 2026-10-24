import { defineMcp } from "@lovable.dev/mcp-js";
import getProfile from "./tools/get-profile";
import listProjects from "./tools/list-projects";

export default defineMcp({
  name: "bhupendra-s-design-odyssey",
  title: "Bhupendra's Design Odyssey",
  version: "0.1.0",
  instructions:
    "Public read-only tools for Bhupendra Rajput's design portfolio. Use `get_profile` for skills and contact, `list_projects` for work samples.",
  tools: [getProfile, listProjects],
});
