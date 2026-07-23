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

export type PrimaryNavLink = {
  id: string;
  labelKey: string;
  href: string;
};

export type PrimaryNavItem = MegaMenuGroup | PrimaryNavLink;

export type FooterGroup = {
  titleKey: string;
  links: NavItem[];
};

export function isMegaMenuGroup(item: PrimaryNavItem): item is MegaMenuGroup {
  return "columns" in item;
}

export const primaryNav: PrimaryNavItem[] = [
  {
    id: "what-we-do",
    labelKey: "nav.whatWeDo",
    columns: [
      {
        titleKey: "nav.capabilityAreas",
        items: [
          { href: "/artificial-intelligence", labelKey: "nav.capabilitiesMenu.artificialIntelligence" },
          { href: "/software-engineering", labelKey: "nav.capabilitiesMenu.softwareEngineering" },
          { href: "/cloud-infrastructure", labelKey: "nav.capabilitiesMenu.cloudInfrastructure" },
          { href: "/cybersecurity", labelKey: "nav.capabilitiesMenu.cybersecurity" },
          { href: "/data-analytics", labelKey: "nav.capabilitiesMenu.dataAnalytics" },
          { href: "/enterprise-technology", labelKey: "nav.capabilitiesMenu.enterpriseTechnology" },
          { href: "/developer-platforms", labelKey: "nav.capabilitiesMenu.developerPlatforms" },
          { href: "/what-we-do", labelKey: "nav.capabilitiesMenu.viewAll" },
        ],
      },
    ],
  },
  { id: "industries", labelKey: "nav.industries", href: "/industries" },
  { id: "research", labelKey: "nav.research", href: "/research" },
  { id: "academy", labelKey: "nav.academy", href: "/academy" },
  {
    id: "company",
    labelKey: "nav.company",
    columns: [
      {
        titleKey: "nav.company",
        items: [
          { href: "/company", labelKey: "nav.companyMenu.about" },
          { href: "/company#mission", labelKey: "nav.companyMenu.mission" },
          { href: "/company#principles", labelKey: "nav.companyMenu.principles" },
          { href: "/careers", labelKey: "nav.companyMenu.careers" },
          { href: "/contact", labelKey: "nav.companyMenu.contact" },
        ],
      },
    ],
  },
  { id: "careers", labelKey: "nav.careers", href: "/careers" },
  { id: "insights", labelKey: "nav.insights", href: "/insights" },
];

export const footerGroups: FooterGroup[] = [
  {
    titleKey: "footer.whatWeDo",
    links: [
      { href: "/what-we-do", labelKey: "nav.whatWeDo" },
      { href: "/artificial-intelligence", labelKey: "nav.capabilitiesMenu.artificialIntelligence" },
      { href: "/software-engineering", labelKey: "nav.capabilitiesMenu.softwareEngineering" },
      { href: "/cloud-infrastructure", labelKey: "nav.capabilitiesMenu.cloudInfrastructure" },
      { href: "/cybersecurity", labelKey: "nav.capabilitiesMenu.cybersecurity" },
    ],
  },
  {
    titleKey: "footer.company",
    links: [
      { href: "/company", labelKey: "footer.about" },
      { href: "/research", labelKey: "nav.research" },
      { href: "/careers", labelKey: "nav.careers" },
      { href: "/insights", labelKey: "nav.insights" },
      { href: "/contact", labelKey: "nav.companyMenu.contact" },
    ],
  },
  {
    titleKey: "footer.academy",
    links: [
      { href: "/academy", labelKey: "footer.academyOverview" },
      { href: "/academy/admissions", labelKey: "footer.academyAdmissions" },
      { href: "/academy/enterprise-training", labelKey: "footer.enterpriseTraining" },
    ],
  },
  {
    titleKey: "footer.trust",
    links: [
      { href: "/privacy", labelKey: "footer.privacy" },
      { href: "/cybersecurity", labelKey: "footer.security" },
      { href: "/accessibility", labelKey: "footer.accessibility" },
    ],
  },
  {
    titleKey: "footer.legal",
    links: [
      { href: "/terms", labelKey: "footer.terms" },
      { href: "/cookies", labelKey: "footer.cookies" },
      { href: "/privacy", labelKey: "footer.privacy" },
      { href: "/candidate-privacy", labelKey: "footer.candidatePrivacy" },
      {
        href: "/academy/applicant-privacy",
        labelKey: "footer.academyApplicantPrivacy",
      },
    ],
  },
];

export const footerLegalLinks: NavItem[] = [
  { href: "/privacy", labelKey: "footer.privacy" },
  { href: "/terms", labelKey: "footer.terms" },
  { href: "/cookies", labelKey: "footer.cookies" },
  { href: "/accessibility", labelKey: "footer.accessibility" },
];
