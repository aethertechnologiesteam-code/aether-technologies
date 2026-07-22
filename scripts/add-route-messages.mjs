import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const enPath = join(root, "messages", "en.json");
const en = JSON.parse(readFileSync(enPath, "utf8"));

en.meta.products = {
  title: "Products",
  description:
    "Overview of Aether Technologies product direction — Nova AI OS, Aether Intelligence, Work, Cloud, Security, and developer technologies. Honest status labels throughout.",
};
en.meta.aiPage = {
  title: "Aether Intelligence",
  description:
    "Aether Intelligence direction — understand, create, organize, and act with responsible AI principles. Planned platform capabilities, not a shipped product.",
};
en.meta.newsroom = {
  title: "Newsroom",
  description:
    "News and updates from Aether Technologies. Placeholder articles are clearly labeled until official announcements are published.",
};
en.meta.support = {
  title: "Support",
  description:
    "Support resources for Aether Technologies. Help systems are in development — links and guidance are honest about availability.",
};

Object.assign(en.about, {
  definition: {
    title: "What Aether is",
    body: "Aether Technologies is a company building the foundations for intelligent computing platforms. We design systems where AI is infrastructure — shared, governed, and inspectable — rather than a feature bolted onto disconnected applications.",
  },
  mission: {
    title: "Mission",
    body: "Build intelligent systems that help people turn intent into durable, editable work — with clarity, provenance, and control that can be understood and reversed.",
  },
  vision: {
    title: "Vision",
    body: "A computing environment where intelligence, context, creation, automation, and safe action execution are platform services — available consistently across the desktop and applications, without surrendering ownership or trust.",
  },
  whatWeBuild: {
    title: "What we build",
    body: "Our work spans a flagship operating concept, intelligence services, productivity and cloud directions, security posture, and developer surfaces — each labeled honestly as concept, in development, planned, or proposed.",
    items: {
      nova: {
        title: "Nova AI OS",
        body: "An independent AI-native operating system concept — the anchor for how we think about platform intelligence.",
      },
      intelligence: {
        title: "Aether Intelligence",
        body: "Shared models, assistants, agents, and APIs designed to inherit context and permissions from the platform.",
      },
      work: {
        title: "Aether Work",
        body: "Productivity applications that share live objects and provenance instead of siloed files.",
      },
      cloud: {
        title: "Aether Cloud",
        body: "Compute, storage, and AI cloud services with visible escalation and policy boundaries.",
      },
      security: {
        title: "Aether Security",
        body: "Identity, endpoint, and threat intelligence direction aligned with permissions outside the model.",
      },
      developers: {
        title: "Developer technologies",
        body: "SDK, runtime, tools, and distribution designed so third-party work inherits platform trust.",
      },
    },
  },
  principles: {
    title: "Principles",
    body: "These constraints apply to product design, research, and how we communicate.",
    items: {
      clarity: {
        title: "Clarity over hype",
        body: "We describe intent and limits without implying a shipped product, certification, or customer base we do not have.",
      },
      systems: {
        title: "Systems thinking",
        body: "Shell, runtime, intelligence fabric, security model, and applications are one platform — not a collection of demos.",
      },
      trust: {
        title: "Trust as a requirement",
        body: "Permissions, provenance, local-first defaults, and reversibility are design constraints, not marketing adjectives.",
      },
      ownership: {
        title: "User ownership",
        body: "Editable artifacts, exportable formats, and inspectable history belong to the person doing the work.",
      },
    },
  },
  story: {
    title: "Founding motivation",
    body: "Aether began from a practical frustration: modern tools are powerful individually, but intelligence, context, and action remain fragmented across applications, accounts, and opaque assistants. We started designing Nova AI OS as a disciplined response — a platform where intent can become editable work with plans, sources, permissions, and undo. We are early. We publish direction and architecture honestly rather than inventing a founding myth or timeline we cannot stand behind.",
  },
  leadership: {
    title: "Leadership",
    body: "Leadership information will be introduced as the organization develops.",
  },
  culture: {
    title: "Culture",
    body: "We value precise writing, measurable evaluation, and the patience to gate releases on trust — not spectacle. We prefer small, inspectable steps over broad claims.",
  },
  research: {
    title: "Research",
    body: "Aether Labs explores intent planning, tool contracts, provenance, routing, and agent safety as engineering problems — not as demo theater.",
    cta: "Research at Aether",
  },
  trust: {
    title: "Trust & responsibility",
    body: "Security and privacy posture are designed alongside intelligence features. Models propose; policy, permissions, and human confirmation decide consequential action.",
    cta: "Security overview",
  },
  careersSection: {
    title: "Careers",
    body: "We will grow teams across systems, security, design, research, and product. Roles will be published when they are real — not invented for this site.",
    cta: "Careers",
  },
  brand: {
    title: "Brand",
    body: "Aether Technologies and Nova AI OS are distinct identities with a shared trust posture. Brand marks on this site are provisional raster assets until production vector guidelines ship.",
  },
  contactSection: {
    title: "Contact",
    body: "Partnerships, developer interest, enterprise questions, press, and future roles — reach us through the contact form.",
    cta: "Contact",
  },
});

en.about.product.cta = "Explore Nova AI OS";
en.about.hero.supporting =
  "The company behind Nova AI OS — building with measured architecture and honest product language.";

en.developers.form = {
  title: "Developer interest",
  note: "Submission requires a configured backend. Until then, validation runs locally and we show an honest not-connected state rather than a fake success.",
  fields: {
    name: "Name",
    email: "Email",
    expertise: "Area of expertise",
    companyOrProject: "Company or project",
    interest: "Developer interest",
    consent:
      "I agree to be contacted about developer programs and have read the privacy notice.",
  },
  submit: "Register interest",
  backendDisconnected:
    "The developer interest backend is not connected yet. Your submission was validated but not stored.",
  success:
    "Interest registered. We will respond when the service is connected and staffed.",
};

en.research.labs = {
  title: "Aether Labs",
  body: "Aether Labs is our research and prototyping focus — where blueprint ideas meet evaluation harnesses, threat models, and workflow benchmarks before they become product claims.",
  status: "Active research direction",
};

en.research.themes = {
  title: "Research themes",
  body: "Three themes anchor current exploration. Direction labels describe intent — not published results.",
  items: {
    fabric: {
      title: "Intelligence Fabric",
      body: "Intent, planning, model routing, verification, and provenance as shared platform services.",
      direction: "Research direction · Core platform",
    },
    action: {
      title: "Governed action",
      body: "Tool contracts, Action Broker patterns, permission ladders, and rollback for consequential automation.",
      direction: "Research direction · Trust & safety",
    },
    semantic: {
      title: "Semantic work surfaces",
      body: "Projects, live objects, and cross-application context without silent overwrite of published artifacts.",
      direction: "Research direction · Information architecture",
    },
  },
};

en.careers.status = {
  open: "Open roles",
  planned: "Planned hiring areas",
  network: "Talent network",
};
en.careers.openings.status = "No public openings listed";
en.careers.openings.networkLabel = "Talent network";
en.careers.form = {
  title: "Join the talent network",
  note: "No backend is connected yet. This form validates input locally and does not store submissions until a service is configured.",
  fields: {
    name: "Name",
    email: "Email",
    discipline: "Primary discipline",
    location: "Location (optional)",
    link: "Portfolio or profile URL (optional)",
    message: "What you would like to build with us",
    consent:
      "I agree to be contacted about future roles and have read the privacy notice.",
  },
  submit: "Join talent network",
  backendDisconnected:
    "The talent network backend is not connected yet. Your submission was validated but not stored.",
  success:
    "Submission received. We will respond when hiring systems are connected.",
};

en.contact.channels.press = "Newsroom & press";

en.products = {
  hero: {
    eyebrow: "Products",
    title: "One platform direction. Many surfaces.",
    subtitle:
      "Aether Technologies is building toward an integrated stack — anchored by Nova AI OS and extended through intelligence, work, cloud, security, and developer technologies. Status labels are honest: nothing here claims general availability.",
    status: "Product vision · Mixed development stages",
  },
  hierarchy: {
    title: "Product hierarchy",
    body: "Nova is the flagship platform concept. Aether Intelligence, Work, Cloud, and Security describe planned layers that share context and trust boundaries. Developer technologies extend the fabric to partners.",
  },
  families: {
    nova: {
      title: "Nova AI OS",
      body: "Independent AI-native operating system concept — intent to editable artifacts with plans, sources, permissions, and undo.",
      status: "In development · Platform preview",
      cta: "Explore Nova",
    },
    intelligence: {
      title: "Aether Intelligence",
      body: "Assistants, agents, models, and APIs as shared platform services — not isolated chat features per app.",
      status: "Planned",
      cta: "Aether Intelligence",
    },
    work: {
      title: "Aether Work",
      body: "Productivity suite direction — write, sheets, present, mail, teams, and projects over shared live objects.",
      status: "Planned",
    },
    cloud: {
      title: "Aether Cloud",
      body: "Compute, storage, database, AI cloud, and backup with visible policy and escalation.",
      status: "Proposed",
    },
    security: {
      title: "Aether Security",
      body: "Defender, identity, endpoint, vault, and threat intelligence aligned with permissions outside the model.",
      status: "Proposed",
    },
    developers: {
      title: "Developer technologies",
      body: "Nova SDK, Aether Code, APIs, documentation, and marketplace direction for governed extensions.",
      status: "Developer preview planned",
      cta: "Developers",
    },
  },
  honesty: {
    title: "How to read this catalog",
    body: "Names and groupings describe product direction from our blueprint. They are not SKUs, shipping commitments, or pricing. When a surface becomes real, its page will say so explicitly.",
  },
  cta: {
    nova: "Nova AI OS",
    intelligence: "Aether Intelligence",
    developers: "Developers",
  },
};

en.novaPage = {
  hero: {
    eyebrow: "Flagship platform",
    title: "Nova AI OS",
    tagline: "Intelligent. Adaptive. Limitless.",
    subtitle:
      "An independent AI-native operating system concept that turns intent into editable artifacts and safely governed actions — across a unified application and context ecosystem.",
    status: "In development · Platform preview",
    primaryCta: "Architecture",
    secondaryCta: "Join updates",
  },
  uiPreview: {
    caption: "Abstract coded preview — not a screenshot or released interface.",
    label: "Platform preview",
  },
  definition: {
    title: "One-sentence definition",
    body: "An independent AI-native operating system that turns user intent into editable artifacts and safely governed actions across a unified application and context ecosystem.",
  },
  promise: {
    title: "Product promise",
    body: "From a clear request to an editable result — with plan, sources, permissions, history, and undo.",
  },
  thesis: {
    title: "What it is — and is not",
    body: "Nova AI OS is not a Windows skin, a Linux distribution with a chatbot attached, or a pile of generative apps. Intelligence, context, creation, automation, provenance, and safe action execution are platform services.",
    notClaimed:
      "This page does not claim a public release, finished OS, certified security, final pricing, or guaranteed delivery dates.",
  },
  pillars: {
    title: "Proposed pillars",
    items: {
      desktop: {
        title: "Calm premium desktop",
        body: "A legible shell designed for long work sessions — not gaming spectacle.",
      },
      semantic: {
        title: "Semantic project layer",
        body: "Projects, relationships, and meaning above — not instead of — real files and paths.",
      },
      suite: {
        title: "Integrated application suite",
        body: "Specialized tools that share context, live objects, and provenance.",
      },
      broker: {
        title: "Secure execution broker",
        body: "Consequential actions run through typed tools with preview and least privilege.",
      },
      routing: {
        title: "Local and cloud routing",
        body: "On-device by default for sensitive work; cloud escalation disclosed and policy-bound.",
      },
      ecosystem: {
        title: "Developer path",
        body: "SDK, Store, and services for compute and collaboration — not for locking your files.",
      },
    },
  },
  cta: {
    title: "Go deeper",
    technology: "Technology",
    applications: "Applications",
    security: "Security",
    roadmap: "Roadmap",
  },
};

en.aiPage = {
  hero: {
    eyebrow: "Aether Intelligence",
    title: "Intelligence as platform infrastructure.",
    subtitle:
      "Assistants, agents, models, and APIs designed to understand context, create artifacts, organize work, and act through governed tools — not ambient privilege.",
    status: "Planned · Not generally available",
  },
  capabilities: {
    title: "Four capabilities",
    body: "Aether Intelligence groups planned services around how people actually work — with professional controls preserved at every step.",
    items: {
      understand: {
        title: "Understand",
        body: "Interpret intent, surface relevant context, cite sources, and expose assumptions before work is treated as finished.",
      },
      create: {
        title: "Create",
        body: "Draft documents, visuals, data views, and automations as editable artifacts — never opaque blobs.",
      },
      organize: {
        title: "Organize",
        body: "Relate projects, people, files, and decisions in permission-aware graphs you can inspect and adjust.",
      },
      act: {
        title: "Act",
        body: "Run consequential steps through typed tools, previews, confirmations, and rollback — permissions live outside the model.",
      },
    },
  },
  surfaces: {
    title: "Planned surfaces",
    body: "Assistant, agents, Aether AI Studio, model catalog, and AI APIs are direction labels — not live product names on a shelf.",
    items: {
      assistant: "AI Assistant",
      agents: "AI Agents",
      studio: "Aether AI Studio",
      models: "AI Models",
      apis: "AI APIs",
    },
  },
  responsible: {
    title: "Responsible AI",
    body: "We treat evaluation, provenance, permission boundaries, and reversibility as success criteria equal to generation quality. Personal content is not used to train shared models by default. Durable memory requires explicit scope and delete controls. Consequential automation stays behind human-meaningful confirmation.",
  },
  cta: {
    primary: "Nova AI OS overview",
    secondary: "Security & trust",
  },
};

en.newsroom = {
  hero: {
    eyebrow: "Newsroom",
    title: "Updates from Aether",
    subtitle:
      "Official announcements, research notes, and milestone updates will appear here. Until then, placeholder entries are clearly labeled.",
  },
  notice: {
    title: "Publication status",
    body: "The newsroom is being built. Articles below are placeholders — not historical press releases.",
  },
  articles: {
    "1": {
      date: "Placeholder · 2026",
      title: "Aether Technologies product direction overview",
      excerpt:
        "A planned announcement summarizing Nova AI OS and the broader Aether product hierarchy — pending editorial and legal review.",
      status: "Placeholder",
    },
    "2": {
      date: "Planned · TBD",
      title: "Research themes from Aether Labs",
      excerpt:
        "A planned note on Intelligence Fabric, governed action, and semantic work surfaces — when findings are ready to share.",
      status: "Planned",
    },
    "3": {
      date: "Planned · TBD",
      title: "Developer preview principles",
      excerpt:
        "A planned post describing SDK direction, tool contracts, and partner program gates — not a preview availability notice.",
      status: "Planned",
    },
  },
  press: {
    title: "Press & assets",
    body: "For press enquiries and brand asset requests, use the contact form with enquiry type Press.",
    cta: "Press enquiry",
  },
};

en.support = {
  hero: {
    eyebrow: "Support",
    title: "Help for Aether products",
    subtitle:
      "Support systems are in development. Links below describe intended destinations — many are not live yet.",
    status: "Support hub · In development",
  },
  notice: {
    title: "Honest availability",
    body: "We do not simulate working ticket queues or downloads. When support services connect, this page will reflect real status and hours.",
  },
  groups: {
    itemStatus: "In development",
    help: {
      title: "Help",
      items: {
        aether: "Aether Support",
        nova: "Nova Support",
        account: "Account help",
        troubleshooting: "Troubleshooting",
      },
    },
    resources: {
      title: "Resources",
      items: {
        downloads: "Downloads",
        installation: "Installation",
        requirements: "System requirements",
        status: "Service status",
      },
    },
    trust: {
      title: "Trust & community",
      items: {
        security: "Security center",
        community: "Community",
        contact: "Contact support",
      },
    },
  },
  cta: {
    contact: "Contact support",
    security: "Security center",
  },
};

writeFileSync(enPath, `${JSON.stringify(en, null, 4)}\n`, "utf8");
console.log("Updated en.json with route page translations.");
