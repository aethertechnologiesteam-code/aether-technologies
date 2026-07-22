export type AppCategory =
  | "productivity"
  | "data"
  | "creativity"
  | "development"
  | "communication"
  | "system";

export type Application = {
  id: string;
  category: AppCategory;
  status: "concept" | "planned" | "vision";
};

export const applications: Application[] = [
  { id: "workspace-hub", category: "productivity", status: "concept" },
  { id: "create", category: "productivity", status: "concept" },
  { id: "slides", category: "productivity", status: "concept" },
  { id: "notes", category: "productivity", status: "planned" },
  { id: "data", category: "data", status: "concept" },
  { id: "research", category: "data", status: "concept" },
  { id: "knowledge", category: "data", status: "planned" },
  { id: "design", category: "creativity", status: "planned" },
  { id: "video", category: "creativity", status: "vision" },
  { id: "audio", category: "creativity", status: "vision" },
  { id: "media", category: "creativity", status: "planned" },
  { id: "code", category: "development", status: "concept" },
  { id: "assistant", category: "development", status: "concept" },
  { id: "automation", category: "development", status: "planned" },
  { id: "model-catalog", category: "development", status: "planned" },
  { id: "meetings", category: "communication", status: "planned" },
  { id: "mail", category: "communication", status: "planned" },
  { id: "calendar", category: "communication", status: "planned" },
  { id: "browser", category: "communication", status: "concept" },
  { id: "files", category: "system", status: "concept" },
  { id: "store", category: "system", status: "planned" },
  { id: "security", category: "system", status: "concept" },
  { id: "settings", category: "system", status: "concept" },
  { id: "devices", category: "system", status: "planned" },
  { id: "backup", category: "system", status: "planned" },
  { id: "performance", category: "system", status: "planned" },
  { id: "capture", category: "system", status: "planned" },
  { id: "continuum", category: "system", status: "vision" },
];
