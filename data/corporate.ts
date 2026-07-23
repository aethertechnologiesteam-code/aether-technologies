export const capabilityIds = [
  "artificialIntelligence",
  "softwareEngineering",
  "cloudInfrastructure",
  "cybersecurity",
  "dataAnalytics",
  "enterpriseTechnology",
  "developerPlatforms",
] as const;

export type CapabilityId = (typeof capabilityIds)[number];

export type CapabilityDefinition = {
  id: CapabilityId;
  href: string;
  problemKeys: readonly string[];
  serviceKeys: readonly string[];
  principleKeys: readonly string[];
  focusKeys: readonly string[];
};

export const capabilities: readonly CapabilityDefinition[] = [
  {
    id: "artificialIntelligence",
    href: "/artificial-intelligence",
    problemKeys: ["knowledgeAccess", "manualDecisions", "unstructuredContent"],
    serviceKeys: [
      "appliedAi",
      "assistants",
      "automation",
      "knowledgeRetrieval",
      "naturalLanguage",
      "computerVision",
      "integration",
      "evaluation",
      "operations",
    ],
    principleKeys: ["responsible", "governance", "security", "oversight"],
    focusKeys: ["privacy", "transparency", "dataQuality", "monitoring"],
  },
  {
    id: "softwareEngineering",
    href: "/software-engineering",
    problemKeys: ["fragmentedSystems", "legacyConstraints", "deliveryQuality"],
    serviceKeys: [
      "webPlatforms",
      "enterpriseApplications",
      "internalSystems",
      "mobileApplications",
      "apis",
      "integration",
      "databases",
      "modernization",
      "architecture",
      "quality",
      "performance",
      "secureDevelopment",
      "maintenance",
    ],
    principleKeys: ["clarity", "quality", "security", "operability"],
    focusKeys: ["discovery", "architecture", "implementation", "verification"],
  },
  {
    id: "cloudInfrastructure",
    href: "/cloud-infrastructure",
    problemKeys: ["operationalComplexity", "migrationRisk", "serviceReliability"],
    serviceKeys: [
      "architecture",
      "migration",
      "hybrid",
      "devops",
      "cicd",
      "containers",
      "automation",
      "monitoring",
      "observability",
      "reliability",
      "backup",
      "disasterRecovery",
      "operationalSecurity",
    ],
    principleKeys: ["reliability", "visibility", "automation", "security"],
    focusKeys: ["assess", "design", "transition", "operate"],
  },
  {
    id: "cybersecurity",
    href: "/cybersecurity",
    problemKeys: ["expandingRisk", "identityControl", "incidentReadiness"],
    serviceKeys: [
      "securityByDesign",
      "applicationSecurity",
      "cloudSecurity",
      "identityAccess",
      "secureArchitecture",
      "dataProtection",
      "vulnerabilityManagement",
      "monitoring",
      "incidentReadiness",
      "secureDevelopment",
      "grcSupport",
    ],
    principleKeys: ["lawful", "defensive", "riskBased", "accountable"],
    focusKeys: ["identify", "protect", "detect", "prepare"],
  },
  {
    id: "dataAnalytics",
    href: "/data-analytics",
    problemKeys: ["fragmentedData", "lowConfidence", "limitedVisibility"],
    serviceKeys: [
      "platforms",
      "engineering",
      "integration",
      "businessIntelligence",
      "reporting",
      "dashboards",
      "visualization",
      "governance",
      "secureManagement",
      "predictiveAnalytics",
      "analyticsEngineering",
      "quality",
    ],
    principleKeys: ["quality", "governance", "security", "usefulness"],
    focusKeys: ["collect", "organize", "understand", "improve"],
  },
  {
    id: "enterpriseTechnology",
    href: "/enterprise-technology",
    problemKeys: ["processFriction", "systemSprawl", "changeDelivery"],
    serviceKeys: [
      "transformation",
      "workflowAutomation",
      "portals",
      "internalSystems",
      "processIntegration",
      "operationalPlatforms",
      "modernization",
      "customSolutions",
      "advisory",
      "lifecycleSupport",
    ],
    principleKeys: ["practical", "integrated", "measurable", "sustainable"],
    focusKeys: ["understand", "prioritize", "deliver", "support"],
  },
  {
    id: "developerPlatforms",
    href: "/developer-platforms",
    problemKeys: ["inconsistentDelivery", "integrationFriction", "platformGovernance"],
    serviceKeys: [
      "apis",
      "sdkFoundations",
      "integrationTools",
      "documentation",
      "testingEnvironments",
      "automationTooling",
      "developerExperience",
      "governance",
    ],
    principleKeys: ["clearContracts", "selfService", "reliability", "governance"],
    focusKeys: ["design", "enable", "measure", "evolve"],
  },
] as const;

export const capabilityById = Object.fromEntries(
  capabilities.map((capability) => [capability.id, capability]),
) as Record<CapabilityId, CapabilityDefinition>;

export const industryIds = [
  "publicSector",
  "financialServices",
  "healthcare",
  "education",
  "retail",
  "transportation",
  "technologyOrganizations",
  "industrialOrganizations",
] as const;

export type IndustryId = (typeof industryIds)[number];

export const researchAreaIds = [
  "responsibleAi",
  "humanComputerInteraction",
  "secureSystems",
  "distributedSystems",
  "automation",
  "advancedComputing",
  "emergingPlatforms",
  "experimentalEngineering",
  "prototyping",
] as const;

export const researchEmptyStateIds = [
  "notes",
  "publications",
  "experiments",
  "roles",
] as const;

export const companyValueIds = [
  "purpose",
  "longTerm",
  "trust",
  "precision",
  "curiosity",
  "responsibility",
] as const;

export const careerFieldIds = [
  "softwareEngineering",
  "artificialIntelligence",
  "cybersecurity",
  "dataEngineering",
  "cloudInfrastructure",
  "productDesign",
  "research",
  "businessOperations",
  "educationTraining",
] as const;

export const hiringStepIds = [
  "application",
  "review",
  "conversation",
  "assessment",
  "decision",
] as const;

export type Job = {
  id: string;
  titleKey: string;
  locationKey: string;
  published: boolean;
};

/** Only approved, currently open roles belong here. */
export const jobs: readonly Job[] = [];
