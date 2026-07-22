export type Workflow = {
  id: string;
  apps: string[];
};

export const workflows: Workflow[] = [
  {
    id: "investor-package",
    apps: ["workspace-hub", "research", "data", "create", "slides"],
  },
  {
    id: "monthly-review",
    apps: ["data", "create", "slides", "meetings"],
  },
  {
    id: "contract-intake",
    apps: ["files", "research", "create", "automation", "mail"],
  },
  {
    id: "product-launch",
    apps: ["workspace-hub", "design", "create", "media", "calendar"],
  },
  {
    id: "research-lesson",
    apps: ["research", "knowledge", "create", "slides"],
  },
  {
    id: "feature-delivery",
    apps: ["code", "assistant", "create", "automation"],
  },
  {
    id: "content-campaign",
    apps: ["design", "create", "media", "video"],
  },
  {
    id: "device-troubleshoot",
    apps: ["devices", "performance", "assistant", "capture"],
  },
  {
    id: "disaster-recovery",
    apps: ["backup", "files", "security", "assistant"],
  },
];
