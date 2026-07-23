/**
 * Builds and merges the Phase 3 Academy English catalog into messages/en.json.
 * Idempotent: replaces only root `academy` and `meta.academy`.
 */
import fs from "node:fs";

function mapValues(ids, fn) {
  return Object.fromEntries(ids.map((id) => [id, fn(id)]));
}

function titleCase(id) {
  return id
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
}

const programs = {
  schoolPathways: "School Pathways",
  graduateLaunch: "Graduate Launch Program",
  universityBridge: "University Bridge Program",
  internship: "Aether Internship Program",
  employeeDevelopment: "Employee Development Program",
  professionalEnterprise: "Professional and Enterprise Training",
};

const schools = {
  softwareEngineering: "School of Software Engineering",
  artificialIntelligence: "School of Artificial Intelligence",
  cybersecurity: "School of Cybersecurity",
  cloudInfrastructure: "School of Cloud and Infrastructure",
  data: "School of Data",
  productDesign: "School of Product and Design",
  businessTechnology: "School of Business and Technology",
  researchAdvancedTechnology: "School of Research and Advanced Technology",
};

const levels = {
  discovery: "Level 0 — Discovery",
  foundation: "Level 1 — Foundation",
  coreSkills: "Level 2 — Core Skills",
  appliedPractice: "Level 3 — Applied Practice",
  professionalTrack: "Level 4 — Professional Track",
  internshipReadiness: "Level 5 — Internship Readiness",
  careerTrack: "Level 6 — Career Track",
};

const audiences = {
  highSchoolStudents: "High school students",
  highSchoolGraduates: "High school graduates",
  universityStudents: "University students",
  universityGraduates: "University graduates",
  professionals: "Professionals",
  careerChangers: "Career changers",
  aetherEmployees: "Aether employees",
  organizations: "Organizations and corporate teams",
};

const statuses = {
  notOpen: "Applications not yet open",
  open: "Applications open",
  reviewing: "Reviewing applications",
  full: "Cohort full",
  unavailable: "Program currently unavailable",
};

const journeySteps = [
  "assessment",
  "foundation",
  "specialization",
  "appliedPractice",
  "portfolioProject",
  "internshipReadiness",
  "careerPreparation",
  "opportunityConsideration",
];

const faqCategories = [
  "programs",
  "eligibility",
  "admissions",
  "studyFormats",
  "assessments",
  "projects",
  "internships",
  "certificates",
  "employment",
  "tuition",
  "scholarships",
  "privacy",
  "technicalRequirements",
];

const learningPaths = {
  softwareLaunch: {
    title: "Software launch path",
    description:
      "An illustrative path from foundation practice toward internship readiness in software engineering.",
  },
  aiBridge: {
    title: "Applied AI bridge path",
    description:
      "An illustrative path for university learners building applied AI capability through supervised practice.",
  },
  securityLaunch: {
    title: "Cybersecurity launch path",
    description:
      "An illustrative path from security foundations to readiness for supervised workplace experience.",
  },
  cloudBridge: {
    title: "Cloud infrastructure bridge path",
    description:
      "An illustrative path for learners strengthening cloud, automation, and operations practice.",
  },
  dataPathway: {
    title: "Data exploration pathway",
    description:
      "An illustrative early pathway introducing data foundations through guided practice.",
  },
  productTransition: {
    title: "Product and design transition path",
    description:
      "An illustrative path for professionals developing product, research, and design capability.",
  },
};

const conditionalEmployment =
  "High-performing participants may be considered for internships and employment opportunities at Aether Technologies or referred to participating partner organizations, subject to performance, eligibility, organizational needs, and role availability.";

const shared = {
  academy: "Aether Academy",
  programsLabel: "Programs",
  breadcrumbLabel: "Breadcrumb",
  audiences,
  programs,
  schools,
  levels,
  statuses,
  certificateTypes: {
    completion: "Certificate of completion",
    participation: "Certificate of participation",
  },
  languages: {
    toBeConfirmed: "Language of instruction to be confirmed",
  },
  deliveryModes: {
    inPerson: "In person",
    liveOnline: "Live online",
    hybrid: "Hybrid",
    flexible: "Flexible",
    customOnSite: "Customized on-site",
  },
  states: {
    deadlineUnavailable: "No application deadline published",
    tuitionUnavailable: "Contact admissions",
    durationUnavailable: "Duration to be confirmed",
    commitmentUnavailable: "Weekly commitment to be confirmed",
  },
  projectTypes: {
    practice: "Practice projects",
    portfolio: "Portfolio projects",
    simulatedClient: "Simulated client projects",
    supervisedAether: "Supervised Aether projects",
  },
  assessmentAreas: mapValues(
    [
      "attendance",
      "participation",
      "technicalUnderstanding",
      "problemSolving",
      "workQuality",
      "codeDesignQuality",
      "documentation",
      "communication",
      "teamwork",
      "deadlineDiscipline",
      "securityAwareness",
      "finalProject",
      "technicalInterview",
    ],
    titleCase,
  ),
  readinessLabels: {
    developing: "Developing",
    competent: "Competent",
    jobReady: "Job Ready",
    advanced: "Advanced",
    internshipRecommended: "Internship Recommended",
    employmentConsiderationRecommended: "Employment Consideration Recommended",
  },
  learningPaths,
  disciplines: {},
  skills: {},
  projects: {},
  entryRequirements: {},
  curriculum: {},
  policies: {},
  programAttributes: {
    projectWork: {},
    assessment: {},
    mentorship: {},
    internshipReadiness: {},
    careerSupport: {},
  },
};

// Populate shared label dictionaries from registry keys used in data/academy.ts
const disciplineLabels = {
  digitalFoundations: "Digital foundations",
  software: "Software",
  data: "Data",
  security: "Security",
  cloud: "Cloud",
  cybersecurity: "Cybersecurity",
  artificialIntelligence: "Artificial intelligence",
  productDesign: "Product and design",
  onboarding: "Onboarding",
  engineeringStandards: "Engineering standards",
  leadership: "Leadership",
  upskilling: "Upskilling",
  specialization: "Specialization",
  teamCapability: "Team capability",
  web: "Web development",
  applications: "Applications",
  mobile: "Mobile",
  apis: "APIs",
  databases: "Databases",
  quality: "Quality engineering",
  appliedAi: "Applied AI",
  machineLearning: "Machine learning",
  languageSystems: "Language systems",
  vision: "Computer vision",
  evaluation: "Evaluation",
  responsibleAi: "Responsible AI",
  securityFoundations: "Security foundations",
  applicationSecurity: "Application security",
  cloudSecurity: "Cloud security",
  identity: "Identity and access",
  monitoring: "Monitoring",
  governance: "Governance",
  cloudFoundations: "Cloud foundations",
  linux: "Linux",
  networking: "Networking",
  devops: "DevOps",
  containers: "Containers",
  observability: "Observability",
  dataFoundations: "Data foundations",
  engineering: "Data engineering",
  analytics: "Analytics",
  visualization: "Visualization",
  productThinking: "Product thinking",
  research: "Research",
  interaction: "Interaction design",
  visualDesign: "Visual design",
  prototyping: "Prototyping",
  accessibility: "Accessibility",
  businessAnalysis: "Business analysis",
  operations: "Operations",
  digitalTransformation: "Digital transformation",
  productManagement: "Product management",
  technologyLeadership: "Technology leadership",
  researchMethods: "Research methods",
  advancedComputing: "Advanced computing",
  distributedSystems: "Distributed systems",
  humanComputerInteraction: "Human–computer interaction",
  automation: "Automation",
  experimentalEngineering: "Experimental engineering",
};
shared.disciplines = disciplineLabels;

const skillLabels = {
  problemSolving: "Problem solving",
  digitalFluency: "Digital fluency",
  teamwork: "Teamwork",
  communication: "Communication",
  technicalPractice: "Technical practice",
  documentation: "Documentation",
  delivery: "Delivery discipline",
  portfolio: "Portfolio development",
  appliedEngineering: "Applied engineering",
  collaboration: "Collaboration",
  interviews: "Interview preparation",
  professionalPractice: "Professional practice",
  securityAwareness: "Security awareness",
  technicalGrowth: "Technical growth",
  leadership: "Leadership",
  mobility: "Internal mobility",
  appliedPractice: "Applied practice",
  teamCapability: "Team capability",
  decisionMaking: "Decision making",
  programming: "Programming",
  architecture: "Software architecture",
  testing: "Testing",
  versionControl: "Version control",
  secureDevelopment: "Secure development",
  dataPreparation: "Data preparation",
  modelUse: "Model use",
  evaluation: "Evaluation",
  integration: "Integration",
  governance: "Governance",
  threatAwareness: "Threat awareness",
  secureConfiguration: "Secure configuration",
  riskAssessment: "Risk assessment",
  incidentReadiness: "Incident readiness",
  infrastructure: "Infrastructure",
  automation: "Automation",
  deployment: "Deployment",
  monitoring: "Monitoring",
  reliability: "Reliability",
  sql: "SQL",
  pipelines: "Data pipelines",
  analysis: "Analysis",
  visualization: "Visualization",
  dataQuality: "Data quality",
  problemFraming: "Problem framing",
  userResearch: "User research",
  flows: "Interaction flows",
  prototypes: "Prototypes",
  designCommunication: "Design communication",
  requirements: "Requirements",
  processMapping: "Process mapping",
  prioritization: "Prioritization",
  changeManagement: "Change management",
  questionFraming: "Question framing",
  literatureReview: "Literature review",
  prototyping: "Prototyping",
  researchCommunication: "Research communication",
};
shared.skills = skillLabels;

const projectLabels = {
  webPlatform: "Web platform project",
  serviceIntegration: "Service integration project",
  mobilePrototype: "Mobile prototype",
  assistantPrototype: "Assistant prototype",
  retrievalSystem: "Retrieval system project",
  evaluationStudy: "Evaluation study",
  threatModel: "Threat model exercise",
  secureApplicationReview: "Secure application review",
  incidentExercise: "Incident exercise",
  deploymentPipeline: "Deployment pipeline",
  containerPlatform: "Container platform project",
  monitoringPlan: "Monitoring plan",
  dataPipeline: "Data pipeline project",
  analysisBrief: "Analysis brief",
  dashboard: "Dashboard project",
  serviceConcept: "Service concept",
  interfacePrototype: "Interface prototype",
  usabilityStudy: "Usability study",
  processStudy: "Process study",
  transformationPlan: "Transformation plan",
  productBrief: "Product brief",
  technicalExperiment: "Technical experiment",
  researchPrototype: "Research prototype",
  evaluationReport: "Evaluation report",
};
shared.projects = projectLabels;

shared.entryRequirements = {
  ageEligibility: "Age eligibility confirmation",
  learnerCommitment: "Learner commitment readiness",
  guardianProcess: "Guardian or school process where applicable",
  secondaryCompletion: "Secondary education completion or equivalent",
  assessment: "Initial assessment",
  universityStatus: "University enrolment or graduation status",
  readinessEvidence: "Evidence of internship readiness",
  selection: "Selection review",
  employmentEligibility: "Current Aether employment eligibility",
  managerAlignment: "Manager alignment where required",
  developmentNeed: "Confirmed development need",
  goalAlignment: "Goal alignment review",
};

shared.curriculum = {
  orientation: "Orientation",
  foundations: "Foundations",
  guidedPractice: "Guided practice",
  project: "Project work",
  foundationSemester: "Foundation semester",
  specialization: "Specialization",
  capstone: "Capstone",
  readiness: "Readiness preparation",
  skillsAssessment: "Skills assessment",
  appliedLabs: "Applied laboratories",
  teamProject: "Team project",
  careerPreparation: "Career preparation",
  supervisedWork: "Supervised workplace work",
  reviews: "Progress reviews",
  finalPresentation: "Final presentation",
  culture: "Culture and ways of working",
  standards: "Standards and practices",
  growthPlan: "Growth plan",
  mentorship: "Mentorship",
  assessment: "Needs assessment",
  customPlan: "Custom learning plan",
  workshops: "Workshops",
  followUp: "Follow-up development",
};

shared.policies = {
  attendance: "Attendance expectations",
  conduct: "Code of conduct",
  safeguarding: "Safeguarding expectations",
  academicIntegrity: "Academic integrity",
  confidentiality: "Confidentiality",
  security: "Security requirements",
  eligibility: "Eligibility conditions",
};

Object.assign(shared.programAttributes.projectWork, {
  guided: "Guided practice projects",
  capstone: "Applied capstone project",
  teamCapstone: "Team capstone project",
  supervised: "Supervised workplace project",
  roleBased: "Role-based applied work",
  workplaceRelevant: "Workplace-relevant project work",
});
Object.assign(shared.programAttributes.assessment, {
  foundation: "Foundation-level review",
  applied: "Applied technical assessment",
  workplace: "Workplace performance review",
  development: "Development progress review",
  custom: "Program-specific assessment",
});
Object.assign(shared.programAttributes.mentorship, {
  group: "Group mentorship",
  structured: "Structured mentorship",
  supervisor: "Workplace supervisor guidance",
  internal: "Internal mentorship",
  programDependent: "Program-dependent mentorship",
});
Object.assign(shared.programAttributes.internshipReadiness, {
  notPrimary: "Not the primary outcome of this program",
  included: "Internship readiness preparation included",
  required: "Internship readiness required for entry",
  notApplicable: "Not applicable",
});
Object.assign(shared.programAttributes.careerSupport, {
  orientation: "Career orientation support",
  included: "Career preparation support included",
  internalMobility: "Internal mobility support",
  programDependent: "Program-dependent career support",
});

function audiencePage(id) {
  const name = audiences[id];
  return {
    eyebrow: "Audience path",
    title: name,
    intro: `Guidance for ${name.toLowerCase()} considering structured learning through Aether Academy.`,
    who: {
      eyebrow: "Who this is for",
      title: `Designed for ${name.toLowerCase()}.`,
      body: `This path explains a practical starting point for ${name.toLowerCase()} without presenting an open course catalogue or guaranteed outcomes.`,
    },
    startingLevel: {
      title: "Likely starting level",
      body: "The recommended starting level is indicative and may change after assessment.",
    },
    recommendedFamily: {
      title: "Recommended program family",
      body: "This program family is a starting recommendation based on educational stage and goals. Availability remains subject to confirmation.",
    },
    commitment: {
      title: "Expected commitment",
      body: "Weekly commitment will be confirmed when a specific offering is published. Learners should expect structured study, practice, and project work.",
    },
    outcomes: {
      eyebrow: "Suitable outcomes",
      title: "What this path can support.",
      body: "Outcomes depend on participation, performance, and the specific offering selected.",
      items: {
        capability: {
          title: "Practical capability",
          body: "Build foundational or applied capability in a chosen discipline.",
        },
        evidence: {
          title: "Evidence of work",
          body: "Develop practice work, documentation, and portfolio evidence where appropriate.",
        },
        readiness: {
          title: "Next-step readiness",
          body: "Prepare for further study, internship readiness, or professional development—without employment guarantees.",
        },
      },
    },
    nextAction: {
      title: "Next action",
      body: "Use Find Your Path for informational guidance, or continue to the most relevant Academy page.",
      cta: "Continue",
    },
  };
}

function programDetailItem(id, title) {
  return {
    title,
    intro: `${title} is a planned program family within Aether Academy. Details will be published when confirmed.`,
    overview: `${title} focuses on structured learning, applied practice, and professional habits. No active cohort, schedule, or tuition is currently published.`,
  };
}

function schoolDetailItem(id, title) {
  return {
    title,
    intro: `${title} organizes related disciplines and learning paths within Aether Academy.`,
    overview: `This school describes representative disciplines and possible progression. Individual courses are published only when real offerings are confirmed.`,
  };
}

const academy = {
  chrome: {
    name: "Aether Academy",
    division: "A division of Aether Technologies",
    academyHome: "Aether Academy home",
    navigationLabel: "Academy navigation",
    corporateSite: "Aether Technologies",
    openMenu: "Open Academy menu",
    closeMenu: "Close Academy menu",
    footerContext:
      "Aether Academy is a workforce development and education division of Aether Technologies. Use Find Your Path for guidance or prepare an application when you are ready.",
    findPathCta: "Find Your Path",
    applyCta: "Apply",
    nav: {
      programs: "Programs",
      learningPaths: "Learning Paths",
      schools: "Schools",
      internships: "Internships",
      careerServices: "Career Services",
      companies: "For Companies",
      admissions: "Admissions",
      apply: "Apply",
    },
  },
  employment: {
    conditional: conditionalEmployment,
  },
  shared,
  home: {
    hero: {
      eyebrow: "Aether Academy",
      title: "Developing practical technology capability.",
      intro:
        "Aether Academy combines structured learning, applied projects, mentorship, and workplace experience to prepare learners for real roles in technology.",
      findPathCta: "Find Your Path",
      programsCta: "Explore programs",
      media: {
        label: "Academy learning environment",
        description: "Photography placeholder for authentic Academy learning spaces.",
      },
    },
    value: {
      eyebrow: "Core proposition",
      title: "A workforce development and education division of Aether Technologies.",
      body: "The Academy is designed around structured learning, applied projects, mentorship, and workplace experience—not a course marketplace, university, or guaranteed employment program.",
      items: {
        structured: {
          title: "Structured learning",
          body: "Clear levels, progression criteria, and disciplined practice.",
        },
        applied: {
          title: "Applied work",
          body: "Projects, laboratories, and professional review that build usable evidence.",
        },
        supported: {
          title: "Guided development",
          body: "Mentorship, readiness preparation, and honest guidance about next steps.",
        },
      },
    },
    audiences: {
      eyebrow: "Who the Academy serves",
      title: "Paths for learners at different stages.",
      items: mapValues(Object.keys(audiences), (id) =>
        `Guidance and recommended program families for ${audiences[id].toLowerCase()}.`,
      ),
    },
    journey: {
      eyebrow: "Learning journey",
      title: "From assessment to opportunity consideration.",
      body: "Progression is earned through demonstrated readiness. Completing a step does not guarantee advancement, internship placement, or employment.",
      steps: mapValues(journeySteps, (id) => ({
        title: titleCase(id),
        body: `${titleCase(id)} is part of the Academy journey and is evaluated against clear criteria.`,
      })),
    },
    families: {
      title: "Program families",
      items: mapValues(Object.keys(programs), (id) =>
        `${programs[id]} — planned structure with honest availability status.`,
      ),
    },
    schools: {
      eyebrow: "Schools",
      title: "Eight schools across technology disciplines.",
      body: "Each school organizes disciplines and learning paths. Active courses are published only when confirmed.",
      cta: "View all schools",
    },
    findPath: {
      eyebrow: "Find Your Path",
      title: "Get an informational recommendation.",
      body: "Answer a short set of questions to receive a transparent, rule-based suggestion. It does not constitute admission.",
      cta: "Start Find Your Path",
    },
    appliedModel: {
      title: "Applied learning model",
      items: {
        learn: {
          title: "Learn",
          body: "Guided instruction and structured study.",
        },
        practice: {
          title: "Practice",
          body: "Exercises, laboratories, and deliberate drills.",
        },
        build: {
          title: "Build",
          body: "Projects that produce evidence of capability.",
        },
        reflect: {
          title: "Review",
          body: "Evaluation, feedback, and professional reflection.",
        },
      },
    },
    projects: {
      eyebrow: "Projects and mentorship",
      title: "Learning through real work patterns.",
      body: "Project types range from practice exercises to supervised Aether work, subject to eligibility, confidentiality, and security constraints.",
    },
    mentorship: {
      eyebrow: "Mentorship",
      title: "Guidance with professional standards.",
      body: "Mentorship supports technical growth, communication, and professional habits. It does not guarantee placement.",
    },
    internshipReadiness: {
      eyebrow: "Internship readiness",
      title: "Preparation before workplace experience.",
      body: "Internship readiness focuses on technical evidence, professional conduct, and security awareness. Formats are possible offerings, not guaranteed placements.",
      cta: "Explore internships",
      media: {
        label: "Supervised workplace preparation",
        description: "Photography placeholder for internship readiness environments.",
      },
    },
    careers: {
      eyebrow: "Career services",
      title: "Preparation for professional opportunities.",
      body: "Support may include CV, portfolio, interview, and communication preparation, with conditional consideration pathways.",
      cta: "Career services",
    },
    enterprise: {
      eyebrow: "Enterprise training",
      title: "Capability development for organizations.",
      body: "Organizations can explore assessment, customized curriculum, and instructor-led delivery once offerings are confirmed.",
      cta: "For companies",
    },
    employment: {
      eyebrow: "Employment wording",
      title: "Honest opportunity language.",
      body: conditionalEmployment,
    },
    admissions: {
      eyebrow: "Admissions",
      title: "A clear process without fictional dates.",
      cta: "Admissions overview",
      items: {
        explore: {
          title: "Explore",
          body: "Review programs, schools, and learning paths.",
        },
        assess: {
          title: "Assess fit",
          body: "Use Find Your Path for informational guidance.",
        },
        apply: {
          title: "Apply",
          body: "Submit an application when the process is open.",
        },
        review: {
          title: "Review",
          body: "Complete assessment and receive a decision.",
        },
      },
    },
    faq: {
      title: "Common questions",
      cta: "View all FAQs",
      items: Object.fromEntries(
        faqCategories.slice(0, 4).map((id) => [
          id,
          {
            question:
              id === "programs"
                ? "What programs does the Academy offer?"
                : id === "eligibility"
                  ? "Who can apply?"
                  : id === "admissions"
                    ? "How does admissions work?"
                    : "What study formats are possible?",
            answer:
              id === "programs"
                ? "The Academy publishes program families and schools as planning structures. Active cohorts appear only when confirmed."
                : id === "eligibility"
                  ? "Eligibility depends on educational stage, readiness, and the specific program. Assessment may be required."
                  : id === "admissions"
                    ? "Admissions follows explore, path guidance, application, assessment, interview or orientation, decision, and enrolment requirements."
                    : "Possible formats include in person, live online, hybrid, and customized on-site delivery. Locations are not claimed until configured.",
          },
        ]),
      ),
    },
    apply: {
      title: "Prepare an application",
      body: "The public application form validates your information and uses an honest non-production state until a secure backend is configured.",
      cta: "Start application",
    },
  },
  programs: {
    eyebrow: "Programs",
    title: "Program families",
    intro:
      "Six principal program families describe how Aether Academy organizes learning. Availability states are honest and no fictional cohorts are published.",
    items: mapValues(Object.keys(programs), (id) => ({
      summary: `${programs[id]} for the audiences and levels defined in the Academy model.`,
    })),
  },
  programDetail: {
    eyebrow: "Program family",
    applyCta: "Apply",
    allProgramsCta: "All programs",
    requestInfoCta: "Request information",
    facts: {
      status: "Status",
      deadline: "Application deadline",
      tuition: "Tuition",
      duration: "Duration",
      durationValue: "{weeks} weeks",
      commitment: "Weekly commitment",
      commitmentValue: "{hours} hours",
      language: "Language",
      delivery: "Delivery modes",
      certificate: "Certificate",
    },
    overview: { title: "Overview" },
    media: {
      label: "Program context",
      description: "Photography placeholder for program learning environments.",
    },
    groups: {
      audiences: "Audiences",
      levels: "Learning levels",
      entryRequirements: "Entry requirements",
      disciplines: "Disciplines",
      curriculum: "Curriculum structure",
      skills: "Skills",
      policies: "Policies",
    },
    support: {
      title: "Learning support",
      projectWork: "Project work",
      assessment: "Assessment",
      mentorship: "Mentorship",
      internshipReadiness: "Internship readiness",
      careerSupport: "Career support",
    },
    availability: {
      eyebrow: "Availability",
      title: "Current status",
      statuses: mapValues(Object.keys(statuses), (id) => statuses[id]),
    },
    items: mapValues(Object.keys(programs), (id) =>
      programDetailItem(id, programs[id]),
    ),
  },
  schools: {
    eyebrow: "Schools",
    title: "Academy schools",
    intro:
      "Eight schools organize disciplines and possible learning paths. Disciplines are not automatically published as active courses.",
    disciplineSeparator: " · ",
    items: mapValues(Object.keys(schools), (id) => ({
      summary: `${schools[id]} covers related disciplines and skill areas.`,
    })),
  },
  schoolDetail: {
    eyebrow: "School",
    findPathCta: "Find Your Path",
    media: {
      label: "School context",
      description: "Photography placeholder for school practice environments.",
    },
    overview: { title: "Overview" },
    groups: {
      disciplines: "Disciplines",
      skills: "Skill areas",
      projects: "Project types",
      levels: "Progression levels",
      audiences: "Recommended audiences",
    },
    possiblePaths: { title: "Possible learning paths" },
    relatedPrograms: { title: "Related programs" },
    items: mapValues(Object.keys(schools), (id) =>
      schoolDetailItem(id, schools[id]),
    ),
  },
  learningPaths: {
    eyebrow: "Learning paths",
    title: "Levels, journey, and assessment",
    intro:
      "Learning paths describe progression models. They are guidance structures, not automatic advancement or admission offers.",
    paths: {
      title: "Illustrative paths",
      body: "These examples show how a program family, school, and level range can combine. They are not open enrolments.",
    },
    levels: {
      title: "Learning levels",
      body: "Seven levels describe purpose, competencies, activities, assessment style, and progression criteria. Progression is not automatic.",
      labels: {
        purpose: "Purpose",
        competencies: "Expected competencies",
        activities: "Common activities",
        assessment: "Assessment style",
        progression: "Progression criteria",
      },
      items: mapValues(Object.keys(levels), (id) => ({
        purpose: `${levels[id]} develops readiness for the next stage of applied learning.`,
        competencies: "Demonstrate the competencies expected at this level through practice and review.",
        activities: "Typical activities include guided study, exercises, projects, and professional review.",
        assessment: "Assessment emphasizes evidence of understanding, work quality, and professional habits.",
        progression: "Progression requires meeting criteria for the level. Advancement is not automatic.",
      })),
    },
    progression: {
      title: "Teaching model ratios",
      early: {
        ratioLabel: "Early levels",
        title: "20 / 30 / 30 / 10 / 10",
        body: "Early levels typically allocate 20% guided instruction, 30% exercises and laboratories, 30% projects, 10% collaboration and presentation, and 10% evaluation and review. Ratios vary by program.",
      },
      advanced: {
        ratioLabel: "Advanced levels",
        title: "10 / 20 / 50 / 20",
        body: "Advanced levels typically allocate 10% structured study, 20% laboratories, 50% applied project work, and 20% professional review and collaboration. Ratios vary by program.",
      },
    },
    journey: {
      title: "Core learning journey",
      body: "The journey moves from assessment through applied practice and career preparation toward opportunity consideration.",
      steps: mapValues(journeySteps, (id) => ({
        title: titleCase(id),
        body: `${titleCase(id)} is a defined stage with review criteria and no guaranteed outcome.`,
      })),
    },
    assessment: {
      title: "Assessment areas",
      body: "Assessment may include attendance, participation, technical understanding, problem solving, work quality, documentation, communication, teamwork, deadline discipline, security awareness, final project work, and technical interview readiness.",
    },
    readiness: {
      title: "Readiness labels",
      body: "Readiness labels describe observed progress. They are not guaranteed outcomes and do not constitute employment offers.",
    },
  },
  findYourPath: {
    eyebrow: "Find Your Path",
    title: "Rule-based pathway guidance",
    intro:
      "Answer these questions to receive a transparent recommendation. Answers stay in your browser and are not stored by the Academy.",
    toolTitle: "Pathway recommendation tool",
    breadcrumbs: {
      home: "Home",
      academy: "Aether Academy",
      current: "Find Your Path",
    },
    progress: "Step {current} of {total}",
    progressLabel: "Recommendation progress",
    status: {
      started: "Recommendation questions ready.",
      incomplete: "Complete the required answers before continuing.",
      stepChanged: "Moved to the next set of questions.",
      completed: "Recommendation ready.",
      restarted: "Recommendation restarted.",
    },
    validation: {
      completeStep: "Please answer every question in this step.",
    },
    privacy: {
      title: "Privacy",
      body: "This tool does not collect sensitive identity data and does not permanently store your answers.",
    },
    actions: {
      previous: "Back",
      restart: "Start again",
      print: "Print",
    },
    disclaimer: {
      title: "Important",
      body: "This recommendation is informational and does not constitute admission.",
    },
    steps: {
      0: {
        title: "Your stage and goals",
        description: "Tell us about your educational stage, experience, and primary goal.",
      },
      1: {
        title: "Availability and interests",
        description: "Share weekly availability, preferred learning mode, and fields of interest.",
      },
      2: {
        title: "Duration and readiness signals",
        description: "Confirm duration preference, internship interest, and technical English confidence.",
      },
    },
    questions: {
      educationalStage: {
        label: "Educational stage",
        hint: "Select the stage that best matches your current situation.",
        options: {
          highSchool: "High school student",
          highSchoolGraduate: "High school graduate",
          universityStudent: "University student",
          universityGraduate: "University graduate",
          professional: "Working professional",
        },
      },
      experienceLevel: {
        label: "Experience level",
        hint: "Choose your current level of relevant technical experience.",
        options: {
          none: "No experience",
          beginner: "Beginner",
          intermediate: "Intermediate",
          advanced: "Advanced",
        },
      },
      primaryGoal: {
        label: "Primary goal",
        hint: "Select the outcome you are most focused on now.",
        options: {
          explore: "Explore technology fields",
          buildSkills: "Build practical skills",
          careerChange: "Change careers",
          advanceCareer: "Advance in my current field",
          internship: "Prepare for internship experience",
        },
      },
      weeklyAvailability: {
        label: "Weekly availability",
        hint: "Estimate the time you can commit each week.",
        options: {
          underFive: "Under 5 hours",
          fiveToTen: "5 to 10 hours",
          tenToTwenty: "10 to 20 hours",
          overTwenty: "More than 20 hours",
        },
      },
      learningMode: {
        label: "Preferred learning mode",
        hint: "Choose the delivery style that fits you best.",
        options: {
          inPerson: "In person",
          liveOnline: "Live online",
          hybrid: "Hybrid",
          flexible: "Flexible",
        },
      },
      fieldsOfInterest: {
        label: "Fields of interest",
        hint: "Select one or more Academy schools.",
        options: mapValues(Object.keys(schools), (id) => schools[id]),
      },
      desiredDuration: {
        label: "Desired program duration",
        hint: "Indicate how long you prefer to study.",
        options: {
          short: "Short intensive",
          medium: "Medium duration",
          long: "Longer pathway",
          flexible: "Flexible",
        },
      },
      internshipInterest: {
        label: "Internship interest",
        hint: "Tell us whether supervised workplace experience is of interest.",
        options: {
          yes: "Yes",
          maybe: "Maybe",
          no: "No",
        },
      },
      technicalEnglishConfidence: {
        label: "Technical English confidence",
        hint: "Select your confidence using English in technical settings.",
        options: {
          developing: "Developing",
          working: "Working proficiency",
          confident: "Confident",
        },
      },
    },
    results: {
      eyebrow: "Recommendation",
      title: "Suggested learning path",
      intro:
        "This path was generated by transparent rules based on your answers. It is informational guidance only.",
      listSeparator: ", ",
      reasonsTitle: "Why this path was recommended",
      labels: {
        programFamily: "Program family",
        startingLevel: "Starting level",
        school: "School",
        indicativeTrack: "Indicative track",
        projectStage: "Project stage",
        readinessStage: "Readiness stage",
        learningMode: "Learning mode",
        weeklyAvailability: "Weekly availability",
        desiredDuration: "Desired duration",
      },
      values: {
        programFamily: programs,
        startingLevel: levels,
        school: schools,
        indicativeTrack: Object.fromEntries(
          Object.keys(schools).flatMap((schoolId) =>
            Object.keys(disciplineLabels).map((discipline) => [
              `${schoolId}.${discipline}`,
              disciplineLabels[discipline],
            ]),
          ),
        ),
        projectStage: {
          guidedPractice: "Guided practice",
          practiceProject: "Practice project",
          portfolioProject: "Portfolio project",
          capstoneProject: "Capstone project",
        },
        readinessStage: {
          continuedDevelopment: "Continued development",
          careerPreparation: "Career preparation",
          internshipReadiness: "Internship readiness",
        },
        learningMode: {
          inPerson: "In person",
          liveOnline: "Live online",
          hybrid: "Hybrid",
          flexible: "Flexible",
        },
        weeklyAvailability: {
          underFive: "Under 5 hours",
          fiveToTen: "5 to 10 hours",
          tenToTwenty: "10 to 20 hours",
          overTwenty: "More than 20 hours",
        },
        desiredDuration: {
          short: "Short intensive",
          medium: "Medium duration",
          long: "Longer pathway",
          flexible: "Flexible",
        },
      },
      reasons: {
        educationalStage: "Educational stage: {value}.",
        primaryGoal: "Primary goal: {value}.",
        experienceLevel: "Experience level: {value}.",
        fieldInterest: "Fields of interest: {value}.",
        availability: "Weekly availability: {value}.",
        duration: "Desired duration: {value}.",
        internshipInterest: "Internship interest: {value}.",
        technicalEnglish: "Technical English confidence: {value}.",
      },
    },
  },
  apply: {
    eyebrow: "Apply",
    title: "Academy application",
    intro:
      "Complete this multi-step form to prepare an Academy application. Until a production backend is configured, validated submissions are not accepted for storage.",
    formSectionLabel: "Application form",
    breadcrumb: {
      home: "Home",
      academy: "Aether Academy",
      current: "Apply",
    },
  },
  forms: {
    application: {
      title: "Application form",
      note: "Do not submit passport details, national ID numbers, exact home addresses, health information, or other unnecessary sensitive data.",
      progress: {
        label: "Application progress",
        step: "Step {current} of {total}",
      },
      errorSummary: {
        title: "Please correct the following",
        description: "Review the highlighted fields before continuing.",
      },
      steps: {
        0: {
          shortTitle: "Contact",
          title: "Contact details",
          description: "Provide basic contact information and confirm age eligibility.",
        },
        1: {
          shortTitle: "Education",
          title: "Education and experience",
          description: "Tell us about your educational stage and experience level.",
        },
        2: {
          shortTitle: "Preferences",
          title: "Program preferences",
          description: "Select a preferred program family and areas of interest.",
        },
        3: {
          shortTitle: "Statement",
          title: "Motivation and consent",
          description: "Share your motivation and confirm required consents.",
        },
        4: {
          shortTitle: "Review",
          title: "Review and submit",
          description: "Confirm your answers before submitting for validation.",
        },
      },
      fields: {
        fullName: "Full name",
        email: "Email",
        phone: "Phone",
        countryRegion: "Country or region",
        city: "City",
        ageEligible: "I confirm that I meet the age eligibility requirements for the program I am applying to.",
        educationalStage: "Educational stage",
        currentInstitution: "Current institution (optional)",
        graduationStatus: "Graduation status",
        fieldOfStudy: "Field of study (optional)",
        experienceLevel: "Experience level",
        preferredProgram: "Preferred program",
        areasOfInterest: "Areas of interest",
        areasOfInterestHint: "Select one or more schools.",
        weeklyAvailability: "Weekly availability",
        learningMode: "Learning mode preference",
        englishConfidence: "Technical English confidence",
        motivation: "Motivation statement",
        portfolioUrl: "Portfolio URL (optional)",
        portfolioPlaceholder: "https://",
        privacyConsentPrefix: "I have read the",
        privacyLink: "Academy applicant privacy notice",
        privacyConsentSuffix: " and agree to the processing of my application information as described.",
        processingConsent:
          "I consent to Aether Academy processing this application for admissions review when a secure production system is available.",
        website: "Website",
        selectPlaceholder: "Select an option",
      },
      options: {
        educationalStage: {
          highSchool: "High school student",
          highSchoolGraduate: "High school graduate",
          universityStudent: "University student",
          universityGraduate: "University graduate",
          professional: "Working professional",
        },
        graduationStatus: {
          notApplicable: "Not applicable",
          studying: "Currently studying",
          graduated: "Graduated",
        },
        experienceLevel: {
          none: "No experience",
          beginner: "Beginner",
          intermediate: "Intermediate",
          advanced: "Advanced",
        },
        weeklyAvailability: {
          underFive: "Under 5 hours",
          fiveToTen: "5 to 10 hours",
          tenToTwenty: "10 to 20 hours",
          overTwenty: "More than 20 hours",
        },
        learningMode: {
          inPerson: "In person",
          liveOnline: "Live online",
          hybrid: "Hybrid",
          flexible: "Flexible",
        },
        englishConfidence: {
          developing: "Developing",
          working: "Working proficiency",
          confident: "Confident",
        },
        programs,
        interests: schools,
      },
      validation: mapValues(
        [
          "fullName",
          "email",
          "phone",
          "countryRegion",
          "city",
          "ageEligible",
          "educationalStage",
          "currentInstitution",
          "graduationStatus",
          "fieldOfStudy",
          "experienceLevel",
          "preferredProgram",
          "areasOfInterest",
          "weeklyAvailability",
          "learningMode",
          "englishConfidence",
          "motivation",
          "portfolioUrl",
          "privacyConsent",
          "processingConsent",
        ],
        (field) => `Please provide a valid ${titleCase(field).toLowerCase()}.`,
      ),
      cv: {
        title: "CV upload",
        unavailable:
          "File upload is unavailable until secure storage is configured. Do not send files by email unless a secure channel is provided.",
        notProvided: "Not available in this form",
      },
      review: {
        listSeparator: ", ",
        confirmed: "Confirmed",
        notProvided: "Not provided",
      },
      actions: {
        back: "Back",
        next: "Continue",
        review: "Review answers",
        submit: "Submit for validation",
        submitting: "Submitting…",
      },
      status: {
        notConfigured:
          "Application delivery is not configured. Your information was validated but was not accepted for permanent storage.",
        serverValidation: "Some fields could not be validated. Please review and try again.",
        networkError: "The request could not be completed. Please try again later.",
        spamError: "The submission could not be processed.",
      },
    },
  },
  audiences: mapValues(Object.keys(audiences), audiencePage),
  supporting: {
    internships: {
      eyebrow: "Internships",
      title: "Aether Internship Program",
      intro:
        "Internships provide supervised workplace experience for prepared learners. Formats below are possible offerings, not currently guaranteed placements.",
      primaryCta: "Find Your Path",
      details: {
        eyebrow: "Overview",
        title: "Supervised workplace experience",
        body: "Internship participation depends on eligibility, readiness, organizational needs, and available roles.",
        items: {
          eligibility: {
            title: "Eligibility",
            body: "Eligibility typically depends on educational stage, demonstrated readiness, and selection review.",
          },
          supervision: {
            title: "Supervision",
            body: "Interns work under supervision with clear expectations for conduct, security, and delivery.",
          },
          commitment: {
            title: "Time commitment",
            body: "Commitment varies by format and will be confirmed for each offering.",
          },
          projectStructure: {
            title: "Project structure",
            body: "Work is organized around supervised projects with reviews and a final presentation where appropriate.",
          },
          evaluation: {
            title: "Evaluation",
            body: "Evaluation considers technical contribution, communication, reliability, and security awareness.",
          },
          certificate: {
            title: "Certificate information",
            body: "Certificate wording, if any, will be confirmed for each published offering.",
          },
          nextSteps: {
            title: "Possible next steps",
            body: "Possible next steps include continued development, talent network inclusion, or conditional opportunity consideration.",
          },
        },
      },
      disciplines: {
        eyebrow: "Disciplines",
        title: "Possible internship disciplines",
        body: "Disciplines depend on available supervised work and organizational need.",
      },
      formats: {
        eyebrow: "Possible formats",
        title: "Internship formats under consideration",
        body: "These formats describe possibilities. None are guaranteed until published.",
        items: {
          eightWeeks: {
            title: "8 weeks",
            body: "A short supervised placement format.",
          },
          twelveWeeks: {
            title: "12 weeks",
            body: "A medium supervised placement format.",
          },
          sixMonths: {
            title: "6 months",
            body: "An extended supervised placement format.",
          },
          universityPlacement: {
            title: "Cooperative university placement",
            body: "A cooperative format coordinated with university requirements where applicable.",
          },
          partTime: {
            title: "Part-time internship",
            body: "A part-time supervised format for eligible learners.",
          },
        },
      },
      availability:
        "Internship availability depends on readiness, eligibility, organizational needs, and role availability. No open internship cohort is currently published.",
    },
    employeeDevelopment: {
      eyebrow: "Employee development",
      title: "Development for Aether employees",
      intro:
        "Public overview of employee development themes. Internal materials and confidential programs are not published here.",
      primaryCta: "Employee audience path",
      topics: {
        eyebrow: "Themes",
        title: "Development areas",
        body: "Employee development may cover onboarding, culture, security, engineering standards, and growth pathways.",
        items: {
          onboarding: {
            title: "New employee onboarding",
            body: "Orientation to ways of working, tools, and expectations.",
          },
          culture: {
            title: "Company culture",
            body: "Shared standards for collaboration, quality, and responsibility.",
          },
          securityPrivacy: {
            title: "Security and privacy",
            body: "Foundational security and privacy practices for internal work.",
          },
          engineeringStandards: {
            title: "Engineering standards",
            body: "Consistent engineering practices and review habits.",
          },
          documentation: {
            title: "Documentation",
            body: "Clear documentation as part of durable delivery.",
          },
          technicalGrowth: {
            title: "Technical growth",
            body: "Structured technical development aligned to role needs.",
          },
          leadership: {
            title: "Leadership development",
            body: "Leadership habits for people who guide work and decisions.",
          },
          mentorship: {
            title: "Mentorship",
            body: "Internal mentorship that supports growth and mobility.",
          },
          internalMobility: {
            title: "Internal mobility",
            body: "Preparation for movement across roles where appropriate.",
          },
        },
      },
      boundaries: {
        title: "Public boundary",
        body: "This page does not publish confidential internal curricula, access-controlled materials, or employee-only systems.",
      },
    },
    professionalTraining: {
      eyebrow: "Professional training",
      title: "Training for professionals",
      intro:
        "Professional training supports upskilling, career transition, advanced specialization, and short intensive programs when offerings are confirmed.",
      primaryCta: "Find Your Path",
      topics: {
        eyebrow: "Focus areas",
        title: "What professionals can explore",
        body: "Offerings are published only when confirmed. No fictional schedules are listed.",
        items: {
          upskilling: {
            title: "Upskilling",
            body: "Strengthen capability in a current discipline.",
          },
          careerTransition: {
            title: "Career transition",
            body: "Build readiness for a related technology path.",
          },
          advancedSpecialization: {
            title: "Advanced specialization",
            body: "Deepen expertise through applied practice.",
          },
          shortIntensive: {
            title: "Short intensive programs",
            body: "Focused study over a shorter period when available.",
          },
        },
      },
      delivery: {
        eyebrow: "Delivery",
        title: "Possible delivery modes",
        body: "Delivery modes depend on the confirmed offering. Physical locations are not claimed unless configured.",
        locationNote:
          "No physical training locations are currently published on this website.",
        items: {
          inPerson: {
            title: "In person",
            body: "Instructor-led sessions in an approved venue when available.",
          },
          liveOnline: {
            title: "Live online",
            body: "Scheduled remote instruction with live participation.",
          },
          hybrid: {
            title: "Hybrid",
            body: "A combination of remote and in-person participation.",
          },
          customOnSite: {
            title: "Customized on-site",
            body: "Organization-specific delivery arranged by agreement.",
          },
        },
      },
    },
    enterpriseTraining: {
      eyebrow: "For companies",
      title: "Enterprise training",
      intro:
        "Organizations can explore team assessment, customized curriculum, workshops, and follow-up development once offerings are confirmed.",
      primaryCta: "Contact about enterprise training",
      topics: {
        eyebrow: "Organizational paths",
        title: "Possible enterprise services",
        body: "Enterprise training is scoped to organizational needs and does not invent partners, locations, or outcomes.",
        items: {
          capabilityAssessment: {
            title: "Team capability assessment",
            body: "Clarify current capability and development priorities.",
          },
          customCurriculum: {
            title: "Customized curriculum",
            body: "Shape learning around agreed goals and constraints.",
          },
          instructorLed: {
            title: "Instructor-led training",
            body: "Structured facilitation for teams when scheduled.",
          },
          hybridDelivery: {
            title: "Hybrid delivery",
            body: "Combine remote and on-site participation where appropriate.",
          },
          appliedWorkshops: {
            title: "Applied workshops",
            body: "Focused practice around realistic work scenarios.",
          },
          reporting: {
            title: "Reporting",
            body: "Progress reporting aligned to the agreed engagement.",
          },
          followUp: {
            title: "Follow-up development",
            body: "Continued development planning after initial delivery.",
          },
        },
      },
      delivery: {
        eyebrow: "Delivery",
        title: "Possible delivery modes",
        body: "Delivery is confirmed per engagement. No physical locations are published unless configured.",
        locationNote:
          "No physical training locations are currently published on this website.",
        items: {
          inPerson: {
            title: "In person",
            body: "On-site or venue-based delivery by agreement.",
          },
          liveOnline: {
            title: "Live online",
            body: "Live remote delivery for distributed teams.",
          },
          hybrid: {
            title: "Hybrid",
            body: "Mixed remote and in-person participation.",
          },
          customOnSite: {
            title: "Customized on-site",
            body: "Custom delivery at an agreed organizational site.",
          },
        },
      },
    },
    careerServices: {
      eyebrow: "Career services",
      title: "Career preparation support",
      intro:
        "Career services help learners prepare professional materials and communication. They do not guarantee employment.",
      primaryCta: "Find Your Path",
      services: {
        eyebrow: "Services",
        title: "Preparation areas",
        body: "Support may include the following areas when available.",
        items: {
          cv: {
            title: "CV development",
            body: "Structure and clarify professional experience and evidence.",
          },
          portfolio: {
            title: "Portfolio development",
            body: "Present project work with clear problem, process, and outcome.",
          },
          linkedin: {
            title: "LinkedIn preparation",
            body: "Present a coherent professional profile.",
          },
          technicalInterviews: {
            title: "Technical interviews",
            body: "Practice explaining technical decisions and solving problems.",
          },
          behavioralInterviews: {
            title: "Behavioral interviews",
            body: "Practice clear communication about collaboration and judgment.",
          },
          presentation: {
            title: "Presentation skills",
            body: "Present work clearly to technical and non-technical audiences.",
          },
          professionalCommunication: {
            title: "Professional communication",
            body: "Strengthen written and spoken professional communication.",
          },
          technicalEnglish: {
            title: "Technical English",
            body: "Build confidence using English in technical contexts.",
          },
          talentNetwork: {
            title: "Talent network",
            body: "Possible inclusion in the Aether talent network after review.",
          },
          referrals: {
            title: "Opportunity referrals",
            body: "Possible referral to participating partners when confirmed.",
          },
          continuedMentorship: {
            title: "Continued mentorship",
            body: "Further guidance for continued development when appropriate.",
          },
        },
      },
      outcomes: {
        eyebrow: "Possible outcomes",
        title: "Four possible outcomes",
        body: "Outcomes depend on performance, eligibility, organizational needs, and role availability.",
        items: {
          aetherConsideration: {
            title: "Consideration for Aether roles",
            body: "High-performing participants may be considered for available Aether roles.",
          },
          talentNetwork: {
            title: "Inclusion in the Aether talent network",
            body: "Participants may be included for future consideration.",
          },
          partnerReferral: {
            title: "Referral to participating partner organizations",
            body: "Referrals occur only when partners are confirmed and roles are available.",
          },
          continuedDevelopment: {
            title: "Continued development and future reassessment",
            body: "Further development may be recommended before opportunity consideration.",
          },
        },
      },
      partnerNote:
        "No partner organizations are identified on this page until confirmed in configuration.",
    },
    admissions: {
      eyebrow: "Admissions",
      title: "Admissions process",
      intro:
        "Admissions follows a clear sequence. No fictional application dates or open cohorts are published here.",
      primaryCta: "Prepare an application",
      process: {
        eyebrow: "Process",
        title: "Seven admissions steps",
        body: "Each step supports careful review. Completing a step does not guarantee admission.",
        items: {
          explore: {
            title: "Explore programs",
            body: "Review program families, schools, and learning paths.",
          },
          findPath: {
            title: "Find your path",
            body: "Use informational guidance to identify a suitable starting point.",
          },
          apply: {
            title: "Submit application",
            body: "Complete the application form when applications are open.",
          },
          assessment: {
            title: "Complete initial assessment",
            body: "Assessment components depend on the program and applicant profile.",
          },
          orientation: {
            title: "Attend orientation or interview",
            body: "A conversation or orientation may be required before a decision.",
          },
          decision: {
            title: "Receive admission decision",
            body: "Decisions are issued after review of eligibility and readiness.",
          },
          requirements: {
            title: "Complete enrolment requirements",
            body: "Accepted applicants complete any remaining enrolment requirements.",
          },
        },
      },
      assessment: {
        eyebrow: "Assessment",
        title: "Possible assessment components",
        body: "Not every component is used for every applicant or program.",
        items: {
          application: {
            title: "Application form",
            body: "Structured information about background, goals, and availability.",
          },
          levelAssessment: {
            title: "Basic level assessment",
            body: "A review of current readiness for the intended starting level.",
          },
          problemSolving: {
            title: "Logic and problem-solving exercise",
            body: "A short exercise focused on reasoning and approach.",
          },
          technicalEnglish: {
            title: "Technical English evaluation",
            body: "A review of confidence using English in technical settings.",
          },
          interview: {
            title: "Short interview",
            body: "A conversation about goals, commitment, and readiness.",
          },
          availability: {
            title: "Availability review",
            body: "Confirmation of weekly commitment and schedule fit.",
          },
          goals: {
            title: "Goal clarification",
            body: "Alignment between applicant goals and Academy offerings.",
          },
        },
      },
      statuses: {
        eyebrow: "Status states",
        title: "Honest application states",
        body: "These labels describe possible states. They are not a live calendar of open cohorts.",
        items: mapValues(Object.keys(statuses), (id) => statuses[id]),
      },
      availability:
        "Applications are not currently open for published cohorts. Status updates will appear when confirmed.",
    },
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    intro:
      "Answers describe the Academy model honestly. Completing a program does not guarantee employment.",
    contactCta: "Contact admissions",
    categoriesTitle: "FAQ categories",
    categories: mapValues(faqCategories, titleCase),
    items: Object.fromEntries(
      faqCategories.map((id) => [
        id,
        {
          question:
            id === "employment"
              ? "Does completing a program guarantee employment?"
              : id === "programs"
                ? "What programs are available?"
                : id === "eligibility"
                  ? "Who is eligible to apply?"
                  : id === "admissions"
                    ? "How do admissions work?"
                    : id === "studyFormats"
                      ? "What study formats are possible?"
                      : id === "assessments"
                        ? "How are learners assessed?"
                        : id === "projects"
                          ? "What kinds of projects are used?"
                          : id === "internships"
                            ? "Are internships guaranteed?"
                            : id === "certificates"
                              ? "What certificates are issued?"
                              : id === "tuition"
                                ? "Is tuition published?"
                                : id === "scholarships"
                                  ? "Are scholarships available?"
                                  : id === "privacy"
                                    ? "How is applicant information handled?"
                                    : "What technical requirements apply?",
          answer:
            id === "employment"
              ? "No. Completing a program does not guarantee employment. High-performing participants may be considered for internships and employment opportunities at Aether Technologies or referred to participating partner organizations, subject to performance, eligibility, organizational needs, and role availability."
              : id === "programs"
                ? "The Academy currently publishes program families and schools as planning structures. Active cohorts, schedules, and prices appear only when confirmed."
                : id === "eligibility"
                  ? "Eligibility depends on educational stage, readiness, and the program family. Assessment may be required before admission."
                  : id === "admissions"
                    ? "Admissions follows explore, path guidance, application, assessment, orientation or interview, decision, and enrolment requirements."
                    : id === "studyFormats"
                      ? "Possible formats include in person, live online, hybrid, and customized on-site delivery. Locations are published only when configured."
                      : id === "assessments"
                        ? "Assessment may include attendance, participation, technical understanding, problem solving, work quality, documentation, communication, teamwork, security awareness, projects, and interviews."
                        : id === "projects"
                          ? "Project types may include practice, portfolio, simulated client, and supervised Aether projects, subject to confidentiality and eligibility."
                          : id === "internships"
                            ? "Internships are not guaranteed. Possible formats are described for planning and depend on readiness and available roles."
                            : id === "certificates"
                              ? "Certificate wording is confirmed per offering. The Academy does not claim accreditation or degree status."
                              : id === "tuition"
                                ? "Tuition is not invented on this website. Where unpublished, applicants should contact admissions."
                                : id === "scholarships"
                                  ? "No active scholarships are published until confirmed support opportunities exist."
                                  : id === "privacy"
                                    ? "Applicant information is handled according to the Academy applicant privacy notice and is not permanently stored until a secure production backend is configured."
                                    : "Technical requirements depend on the program and will be published with each confirmed offering.",
        },
      ]),
    ),
  },
  scholarships: {
    eyebrow: "Scholarships",
    title: "Future support pathways",
    intro:
      "This page describes possible support types. No active scholarships are published without confirmed data.",
    contactCta: "Contact admissions",
    types: {
      title: "Possible support types",
      body: "These categories are preparatory. They do not announce open funding.",
      items: {
        merit: {
          title: "Merit-based support",
          body: "Support based on demonstrated capability and performance.",
        },
        need: {
          title: "Need-based support",
          body: "Support based on confirmed need and eligibility criteria.",
        },
        community: {
          title: "Community programs",
          body: "Support connected to community access initiatives.",
        },
        schoolPartnerships: {
          title: "School partnerships",
          body: "Support coordinated with school partners when confirmed.",
        },
        universityCollaboration: {
          title: "University collaboration",
          body: "Support connected to university collaboration when confirmed.",
        },
        accessInitiatives: {
          title: "Access initiatives",
          body: "Initiatives designed to broaden access to learning pathways.",
        },
      },
    },
    opportunities: {
      title: "Published opportunities",
    },
    empty: {
      title: "No scholarships published",
      body: "There are currently no confirmed scholarship opportunities to list.",
      cta: "Review admissions",
    },
  },
  studentProjects: {
    eyebrow: "Student projects",
    title: "Project showcase",
    intro:
      "Published projects appear here only after review and consent. No sample projects are invented for this website.",
    programsCta: "Explore programs",
    showcase: {
      title: "Published work",
      body: "Each project entry can include summary, process, technologies, outcome, gallery, and privacy status.",
    },
    empty: {
      title: "No projects published yet",
      body: "Student projects will appear here when authentic, approved work is ready for publication.",
      cta: "Explore programs",
    },
    card: {
      attribution: "Team: {team}",
      discipline: "Discipline",
      program: "Program",
      completed: "Completed",
      supervisor: "Supervisor",
      privacy: "Privacy status",
      problem: "Problem",
      process: "Process",
      outcome: "Outcome",
      technologies: "Technologies",
      gallery: "Gallery",
      galleryItem: "Gallery item {number}",
      repository: "Repository",
      demo: "Demo",
    },
    privacyStatuses: {
      public: "Public",
      anonymized: "Anonymized",
      restricted: "Restricted",
    },
  },
};

const metaAcademy = {
  home: {
    title: "Aether Academy",
    description:
      "A workforce development and education division of Aether Technologies offering structured learning, applied projects, mentorship, and workplace experience.",
  },
  programs: {
    title: "Academy programs",
    description: "Explore Aether Academy program families and honest availability states.",
  },
  programDetail: {
    items: mapValues(Object.keys(programs), (id) => ({
      title: programs[id],
      description: `${programs[id]} at Aether Academy.`,
    })),
  },
  schools: {
    title: "Academy schools",
    description: "Explore the eight Aether Academy schools and related disciplines.",
  },
  schoolDetail: {
    items: mapValues(Object.keys(schools), (id) => ({
      title: schools[id],
      description: `${schools[id]} at Aether Academy.`,
    })),
  },
  learningPaths: {
    title: "Learning paths",
    description: "Learning levels, journey stages, teaching ratios, and assessment guidance.",
  },
  findYourPath: {
    title: "Find Your Path",
    description:
      "Receive informational, rule-based pathway guidance from Aether Academy.",
  },
  apply: {
    title: "Apply to Aether Academy",
    description:
      "Prepare an Academy application. Submissions are not permanently stored until a secure backend is configured.",
  },
  highSchoolStudents: {
    title: "High school students",
    description: "Academy guidance for high school students.",
  },
  highSchoolGraduates: {
    title: "High school graduates",
    description: "Academy guidance for high school graduates.",
  },
  universityStudents: {
    title: "University students",
    description: "Academy guidance for university students.",
  },
  universityGraduates: {
    title: "University graduates",
    description: "Academy guidance for university graduates.",
  },
  professionals: {
    title: "Professionals",
    description: "Academy guidance for working professionals.",
  },
  careerChangers: {
    title: "Career changers",
    description: "Academy guidance for career changers.",
  },
  aetherEmployees: {
    title: "Aether employees",
    description: "Public overview of employee development themes.",
  },
  organizations: {
    title: "Organizations",
    description: "Enterprise training guidance for organizations and corporate teams.",
  },
  internships: {
    title: "Internships",
    description: "Possible internship formats and readiness expectations at Aether Academy.",
  },
  employeeDevelopment: {
    title: "Employee development",
    description: "Public high-level employee development themes at Aether Academy.",
  },
  professionalTraining: {
    title: "Professional training",
    description: "Professional upskilling and specialization pathways.",
  },
  enterpriseTraining: {
    title: "Enterprise training",
    description: "Enterprise capability development for organizations.",
  },
  careerServices: {
    title: "Career services",
    description: "Career preparation support and conditional opportunity pathways.",
  },
  admissions: {
    title: "Admissions",
    description: "Aether Academy admissions process and honest application states.",
  },
  scholarships: {
    title: "Scholarships",
    description: "Future scholarship pathways. No active opportunities are currently published.",
  },
  studentProjects: {
    title: "Student projects",
    description: "Approved Academy project showcase. Empty until authentic work is published.",
  },
  faq: {
    title: "Academy FAQ",
    description: "Frequently asked questions about Aether Academy programs and admissions.",
  },
};

const enPath = "messages/en.json";
const en = JSON.parse(fs.readFileSync(enPath, "utf8"));
en.academy = academy;
en.meta = en.meta || {};
en.meta.academy = metaAcademy;
fs.writeFileSync(enPath, `${JSON.stringify(en, null, 2)}\n`);
console.log("Merged academy + meta.academy into messages/en.json");
