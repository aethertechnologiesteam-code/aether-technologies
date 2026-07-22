export type NavItem = {
  href: string;
  labelKey: string;
  descriptionKey?: string;
};

export type MegaColumn = { titleKey: string; items: NavItem[] };

export type MegaMenuGroup = {
  id: string;
  labelKey: string;
  columns: MegaColumn[];
};

export type FooterGroup = {
  titleKey: string;
  links: NavItem[];
};

const planned = "nav.descriptions.planned";

export const primaryNav: MegaMenuGroup[] = [
  {
    id: "products",
    labelKey: "nav.products",
    columns: [
      {
        titleKey: "nav.productsMenu.novaPlatform",
        items: [
          { href: "/nova", labelKey: "nav.productsMenu.novaOs" },
          { href: "/ai#nova-ai", labelKey: "nav.productsMenu.novaAi" },
          {
            href: "/nova#store",
            labelKey: "nav.productsMenu.novaStore",
            descriptionKey: planned,
          },
          {
            href: "/nova#sync",
            labelKey: "nav.productsMenu.novaSync",
            descriptionKey: planned,
          },
          {
            href: "/nova#enterprise",
            labelKey: "nav.productsMenu.novaEnterprise",
            descriptionKey: planned,
          },
        ],
      },
      {
        titleKey: "nav.productsMenu.aetherIntelligence",
        items: [
          { href: "/ai#assistant", labelKey: "nav.productsMenu.aiAssistant" },
          { href: "/ai#agents", labelKey: "nav.productsMenu.aiAgents" },
          { href: "/ai#studio", labelKey: "nav.productsMenu.aiStudio" },
          { href: "/ai#models", labelKey: "nav.productsMenu.aiModels" },
          { href: "/ai#apis", labelKey: "nav.productsMenu.aiApis" },
        ],
      },
      {
        titleKey: "nav.productsMenu.aetherWork",
        items: [
          { href: "/products#write", labelKey: "nav.productsMenu.write" },
          { href: "/products#sheets", labelKey: "nav.productsMenu.sheets" },
          { href: "/products#present", labelKey: "nav.productsMenu.present" },
          { href: "/products#mail", labelKey: "nav.productsMenu.mail" },
          { href: "/products#teams", labelKey: "nav.productsMenu.teams" },
          { href: "/products#projects", labelKey: "nav.productsMenu.projects" },
        ],
      },
      {
        titleKey: "nav.productsMenu.aetherCloud",
        items: [
          { href: "/products#compute", labelKey: "nav.productsMenu.compute" },
          { href: "/products#storage", labelKey: "nav.productsMenu.storage" },
          { href: "/products#database", labelKey: "nav.productsMenu.database" },
          { href: "/products#ai-cloud", labelKey: "nav.productsMenu.aiCloud" },
          { href: "/products#backup", labelKey: "nav.productsMenu.backup" },
        ],
      },
      {
        titleKey: "nav.productsMenu.aetherSecurity",
        items: [
          { href: "/products#defender", labelKey: "nav.productsMenu.defender" },
          { href: "/products#identity", labelKey: "nav.productsMenu.identity" },
          { href: "/products#endpoint", labelKey: "nav.productsMenu.endpoint" },
          { href: "/products#vault", labelKey: "nav.productsMenu.vault" },
          { href: "/products#threat-intel", labelKey: "nav.productsMenu.threatIntel" },
        ],
      },
      {
        titleKey: "nav.productsMenu.developerTechnologies",
        items: [
          { href: "/developers#sdk", labelKey: "nav.productsMenu.novaSdk" },
          { href: "/developers#code", labelKey: "nav.productsMenu.aetherCode" },
          { href: "/developers#apis", labelKey: "nav.productsMenu.apis" },
          {
            href: "/developers#documentation",
            labelKey: "nav.productsMenu.documentation",
          },
          { href: "/developers#marketplace", labelKey: "nav.productsMenu.marketplace" },
        ],
      },
    ],
  },
  {
    id: "solutions",
    labelKey: "nav.solutions",
    columns: [
      {
        titleKey: "nav.solutionsMenu.audiences",
        items: [
          { href: "/products#individuals", labelKey: "nav.solutionsMenu.individuals" },
          {
            href: "/products#small-business",
            labelKey: "nav.solutionsMenu.smallBusiness",
          },
          { href: "/products#enterprise", labelKey: "nav.solutionsMenu.enterprise" },
          { href: "/products#education", labelKey: "nav.solutionsMenu.education" },
          { href: "/products#developers", labelKey: "nav.solutionsMenu.developers" },
          { href: "/products#government", labelKey: "nav.solutionsMenu.government" },
        ],
      },
      {
        titleKey: "nav.solutionsMenu.capabilities",
        items: [
          {
            href: "/products#ai-transformation",
            labelKey: "nav.solutionsMenu.aiTransformation",
          },
          { href: "/products#modern-work", labelKey: "nav.solutionsMenu.modernWork" },
          {
            href: "/products#secure-computing",
            labelKey: "nav.solutionsMenu.secureComputing",
          },
          {
            href: "/products#cloud-infrastructure",
            labelKey: "nav.solutionsMenu.cloudInfrastructure",
          },
          {
            href: "/products#app-development",
            labelKey: "nav.solutionsMenu.appDevelopment",
          },
          {
            href: "/products#device-management",
            labelKey: "nav.solutionsMenu.deviceManagement",
          },
          {
            href: "/products#data-analytics",
            labelKey: "nav.solutionsMenu.dataAnalytics",
          },
        ],
      },
    ],
  },
  {
    id: "innovation",
    labelKey: "nav.innovation",
    columns: [
      {
        titleKey: "nav.innovationMenu.researchAreas",
        items: [
          { href: "/research", labelKey: "nav.innovationMenu.research" },
          { href: "/research#labs", labelKey: "nav.innovationMenu.labs" },
          {
            href: "/research#responsible-ai",
            labelKey: "nav.innovationMenu.responsibleAi",
          },
          {
            href: "/research#future-computing",
            labelKey: "nav.innovationMenu.futureComputing",
          },
          {
            href: "/research#security",
            labelKey: "nav.innovationMenu.securityResearch",
          },
          {
            href: "/research#accessibility",
            labelKey: "nav.innovationMenu.accessibility",
          },
          {
            href: "/research#sustainability",
            labelKey: "nav.innovationMenu.sustainability",
          },
          {
            href: "/research#publications",
            labelKey: "nav.innovationMenu.publications",
          },
        ],
      },
    ],
  },
  {
    id: "developers",
    labelKey: "nav.developers",
    columns: [
      {
        titleKey: "nav.developersMenu.platform",
        items: [
          { href: "/developers", labelKey: "nav.developersMenu.developerCenter" },
          { href: "/developers#sdk", labelKey: "nav.developersMenu.novaSdk" },
          {
            href: "/developers#documentation",
            labelKey: "nav.developersMenu.documentation",
          },
          {
            href: "/developers#api-reference",
            labelKey: "nav.developersMenu.apiReference",
          },
          {
            href: "/developers#design",
            labelKey: "nav.developersMenu.designGuidelines",
          },
        ],
      },
      {
        titleKey: "nav.developersMenu.resources",
        items: [
          { href: "/developers#samples", labelKey: "nav.developersMenu.codeSamples" },
          { href: "/developers#tools", labelKey: "nav.developersMenu.tools" },
          {
            href: "/developers#publishing",
            labelKey: "nav.developersMenu.appPublishing",
          },
          { href: "/developers#community", labelKey: "nav.developersMenu.community" },
          { href: "/support#status", labelKey: "nav.developersMenu.systemStatus" },
        ],
      },
    ],
  },
  {
    id: "company",
    labelKey: "nav.company",
    columns: [
      {
        titleKey: "nav.companyMenu.about",
        items: [
          { href: "/about", labelKey: "nav.companyMenu.aboutUs" },
          { href: "/about#mission", labelKey: "nav.companyMenu.mission" },
          { href: "/about#leadership", labelKey: "nav.companyMenu.leadership" },
          { href: "/about#story", labelKey: "nav.companyMenu.story" },
          { href: "/about#brand", labelKey: "nav.companyMenu.brand" },
        ],
      },
      {
        titleKey: "nav.companyMenu.connect",
        items: [
          { href: "/careers", labelKey: "nav.companyMenu.careers" },
          { href: "/newsroom", labelKey: "nav.companyMenu.newsroom" },
          { href: "/about#partners", labelKey: "nav.companyMenu.partners" },
          { href: "/contact", labelKey: "nav.companyMenu.contact" },
        ],
      },
    ],
  },
  {
    id: "support",
    labelKey: "nav.support",
    columns: [
      {
        titleKey: "nav.supportMenu.help",
        items: [
          { href: "/support", labelKey: "nav.supportMenu.aetherSupport" },
          { href: "/support#nova", labelKey: "nav.supportMenu.novaSupport" },
          { href: "/support#downloads", labelKey: "nav.supportMenu.downloads" },
          {
            href: "/support#installation",
            labelKey: "nav.supportMenu.installation",
          },
          {
            href: "/support#requirements",
            labelKey: "nav.supportMenu.systemRequirements",
          },
          {
            href: "/support#troubleshooting",
            labelKey: "nav.supportMenu.troubleshooting",
          },
          { href: "/support#account", labelKey: "nav.supportMenu.accountHelp" },
        ],
      },
      {
        titleKey: "nav.supportMenu.more",
        items: [
          { href: "/support#security", labelKey: "nav.supportMenu.securityCenter" },
          { href: "/support#status", labelKey: "nav.supportMenu.serviceStatus" },
          { href: "/support#contact", labelKey: "nav.supportMenu.contactSupport" },
          { href: "/support#community", labelKey: "nav.supportMenu.community" },
        ],
      },
    ],
  },
];

export const footerGroups: FooterGroup[] = [
  {
    titleKey: "footer.products",
    links: [
      { href: "/nova", labelKey: "nav.productsMenu.novaOs" },
      { href: "/ai", labelKey: "nav.productsMenu.aetherIntelligence" },
      { href: "/products#work", labelKey: "nav.productsMenu.aetherWork" },
      { href: "/products#cloud", labelKey: "nav.productsMenu.aetherCloud" },
      { href: "/products#security", labelKey: "nav.productsMenu.aetherSecurity" },
    ],
  },
  {
    titleKey: "footer.developers",
    links: [
      { href: "/developers", labelKey: "nav.developersMenu.developerCenter" },
      { href: "/developers#documentation", labelKey: "nav.developersMenu.documentation" },
      { href: "/developers#sdk", labelKey: "nav.developersMenu.novaSdk" },
      { href: "/developers#api-reference", labelKey: "nav.developersMenu.apiReference" },
      { href: "/developers#community", labelKey: "nav.developersMenu.developerProgram" },
    ],
  },
  {
    titleKey: "footer.company",
    links: [
      { href: "/about", labelKey: "nav.companyMenu.aboutUs" },
      { href: "/leadership", labelKey: "nav.companyMenu.leadership" },
      { href: "/careers", labelKey: "nav.companyMenu.careers" },
      { href: "/newsroom", labelKey: "nav.companyMenu.newsroom" },
      { href: "/partners", labelKey: "nav.companyMenu.partners" },
      { href: "/contact", labelKey: "nav.companyMenu.contact" },
    ],
  },
  {
    titleKey: "footer.resources",
    links: [
      { href: "/support", labelKey: "nav.supportMenu.aetherSupport" },
      { href: "/support#downloads", labelKey: "nav.supportMenu.downloads" },
      { href: "/system-status", labelKey: "nav.developersMenu.systemStatus" },
      { href: "/support#community", labelKey: "nav.supportMenu.community" },
      { href: "/about#brand", labelKey: "nav.companyMenu.brand" },
    ],
  },
  {
    titleKey: "footer.trust",
    links: [
      { href: "/privacy", labelKey: "footer.privacy" },
      { href: "/security", labelKey: "nav.supportMenu.securityCenter" },
      { href: "/responsible-ai", labelKey: "nav.innovationMenu.responsibleAi" },
      { href: "/accessibility", labelKey: "nav.innovationMenu.accessibility" },
      { href: "/sustainability", labelKey: "nav.innovationMenu.sustainability" },
    ],
  },
  {
    titleKey: "footer.legal",
    links: [
      { href: "/terms", labelKey: "footer.terms" },
      { href: "/privacy", labelKey: "footer.privacy" },
      { href: "/cookie-policy", labelKey: "footer.cookies" },
      { href: "/terms#trademarks", labelKey: "footer.trademarks" },
      { href: "/terms#acceptable-use", labelKey: "footer.acceptableUse" },
      { href: "/security-reporting", labelKey: "footer.securityReporting" },
    ],
  },
];

export const footerLegalLinks: NavItem[] = [
  { href: "/privacy", labelKey: "footer.privacy" },
  { href: "/terms", labelKey: "footer.terms" },
  { href: "/cookie-policy", labelKey: "footer.cookies" },
  { href: "/contact", labelKey: "footer.legalContact" },
];
