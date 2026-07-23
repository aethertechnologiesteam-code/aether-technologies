import type { Locale } from "@/lib/i18n/config";

export const academyBasePath = "/academy";

export const academyNavItems = [
  { id: "programs", href: "/academy/programs" },
  { id: "learningPaths", href: "/academy/learning-paths" },
  { id: "schools", href: "/academy/schools" },
  { id: "internships", href: "/academy/internships" },
  { id: "careerServices", href: "/academy/career-services" },
  { id: "admissions", href: "/academy/admissions" },
  { id: "apply", href: "/academy/apply" },
] as const;

export const programFamilyIds = [
  "schoolPathways",
  "graduateLaunch",
  "universityBridge",
  "internship",
  "employeeDevelopment",
  "professionalEnterprise",
] as const;

export type ProgramFamilyId = (typeof programFamilyIds)[number];

export const learningLevelIds = [
  "discovery",
  "foundation",
  "coreSkills",
  "appliedPractice",
  "professionalTrack",
  "internshipReadiness",
  "careerTrack",
] as const;

export type LearningLevelId = (typeof learningLevelIds)[number];

export const admissionStatusIds = [
  "notOpen",
  "open",
  "reviewing",
  "full",
  "unavailable",
] as const;

export type AdmissionStatusId = (typeof admissionStatusIds)[number];

export const schoolIds = [
  "softwareEngineering",
  "artificialIntelligence",
  "cybersecurity",
  "cloudInfrastructure",
  "data",
  "productDesign",
  "businessTechnology",
  "researchAdvancedTechnology",
] as const;

export type AcademySchoolId = (typeof schoolIds)[number];

export type AcademySchool = {
  id: AcademySchoolId;
  slug: string;
  disciplineKeys: readonly string[];
  skillKeys: readonly string[];
  projectKeys: readonly string[];
  levelIds: readonly LearningLevelId[];
  audienceIds: readonly AcademyAudienceId[];
  relatedProgramIds: readonly ProgramFamilyId[];
};

export const audienceIds = [
  "highSchoolStudents",
  "highSchoolGraduates",
  "universityStudents",
  "universityGraduates",
  "professionals",
  "careerChangers",
  "aetherEmployees",
  "organizations",
] as const;

export type AcademyAudienceId = (typeof audienceIds)[number];

export const academyAudiences: ReadonlyArray<{
  id: AcademyAudienceId;
  href: string;
  recommendedProgramId: ProgramFamilyId;
  startingLevel: LearningLevelId;
}> = [
  {
    id: "highSchoolStudents",
    href: "/academy/high-school-students",
    recommendedProgramId: "schoolPathways",
    startingLevel: "discovery",
  },
  {
    id: "highSchoolGraduates",
    href: "/academy/high-school-graduates",
    recommendedProgramId: "graduateLaunch",
    startingLevel: "foundation",
  },
  {
    id: "universityStudents",
    href: "/academy/university-students",
    recommendedProgramId: "universityBridge",
    startingLevel: "coreSkills",
  },
  {
    id: "universityGraduates",
    href: "/academy/university-graduates",
    recommendedProgramId: "universityBridge",
    startingLevel: "coreSkills",
  },
  {
    id: "professionals",
    href: "/academy/professionals",
    recommendedProgramId: "professionalEnterprise",
    startingLevel: "coreSkills",
  },
  {
    id: "careerChangers",
    href: "/academy/career-changers",
    recommendedProgramId: "graduateLaunch",
    startingLevel: "foundation",
  },
  {
    id: "aetherEmployees",
    href: "/academy/aether-employees",
    recommendedProgramId: "employeeDevelopment",
    startingLevel: "coreSkills",
  },
  {
    id: "organizations",
    href: "/academy/organizations",
    recommendedProgramId: "professionalEnterprise",
    startingLevel: "coreSkills",
  },
];

export type AcademyProgram = {
  id: ProgramFamilyId;
  slug: string;
  audienceIds: readonly AcademyAudienceId[];
  levelIds: readonly LearningLevelId[];
  entryRequirementKeys: readonly string[];
  durationWeeks: number | null;
  weeklyCommitmentHours: number | null;
  languageKey: string;
  deliveryModeKeys: readonly string[];
  disciplineKeys: readonly string[];
  curriculumKeys: readonly string[];
  skillKeys: readonly string[];
  projectWorkKey: string;
  assessmentKey: string;
  mentorshipKey: string;
  internshipReadinessKey: string;
  careerSupportKey: string;
  policyKeys: readonly string[];
  status: AdmissionStatusId;
  applicationDeadline: string | null;
  tuition: string | null;
  certificateType: "completion" | "participation";
};

export const academyPrograms: readonly AcademyProgram[] = [
  {
    id: "schoolPathways",
    slug: "school-pathways",
    audienceIds: ["highSchoolStudents"],
    levelIds: ["discovery", "foundation", "coreSkills"],
    entryRequirementKeys: ["ageEligibility", "learnerCommitment", "guardianProcess"],
    durationWeeks: null,
    weeklyCommitmentHours: null,
    languageKey: "toBeConfirmed",
    deliveryModeKeys: ["liveOnline", "hybrid", "inPerson"],
    disciplineKeys: ["digitalFoundations", "software", "data", "security"],
    curriculumKeys: ["orientation", "foundations", "guidedPractice", "project"],
    skillKeys: ["problemSolving", "digitalFluency", "teamwork", "communication"],
    projectWorkKey: "guided",
    assessmentKey: "foundation",
    mentorshipKey: "group",
    internshipReadinessKey: "notPrimary",
    careerSupportKey: "orientation",
    policyKeys: ["attendance", "conduct", "safeguarding"],
    status: "notOpen",
    applicationDeadline: null,
    tuition: null,
    certificateType: "completion",
  },
  {
    id: "graduateLaunch",
    slug: "graduate-launch",
    audienceIds: ["highSchoolGraduates", "careerChangers"],
    levelIds: ["foundation", "coreSkills", "appliedPractice", "internshipReadiness"],
    entryRequirementKeys: ["ageEligibility", "secondaryCompletion", "assessment"],
    durationWeeks: null,
    weeklyCommitmentHours: null,
    languageKey: "toBeConfirmed",
    deliveryModeKeys: ["liveOnline", "hybrid", "inPerson"],
    disciplineKeys: ["software", "cloud", "data", "cybersecurity"],
    curriculumKeys: ["foundationSemester", "specialization", "capstone", "readiness"],
    skillKeys: ["technicalPractice", "documentation", "delivery", "portfolio"],
    projectWorkKey: "capstone",
    assessmentKey: "applied",
    mentorshipKey: "structured",
    internshipReadinessKey: "included",
    careerSupportKey: "included",
    policyKeys: ["attendance", "conduct", "academicIntegrity"],
    status: "notOpen",
    applicationDeadline: null,
    tuition: null,
    certificateType: "completion",
  },
  {
    id: "universityBridge",
    slug: "university-bridge",
    audienceIds: ["universityStudents", "universityGraduates"],
    levelIds: ["coreSkills", "appliedPractice", "professionalTrack", "internshipReadiness"],
    entryRequirementKeys: ["ageEligibility", "universityStatus", "assessment"],
    durationWeeks: null,
    weeklyCommitmentHours: null,
    languageKey: "toBeConfirmed",
    deliveryModeKeys: ["liveOnline", "hybrid", "inPerson"],
    disciplineKeys: ["software", "artificialIntelligence", "data", "productDesign"],
    curriculumKeys: ["skillsAssessment", "appliedLabs", "teamProject", "careerPreparation"],
    skillKeys: ["appliedEngineering", "collaboration", "portfolio", "interviews"],
    projectWorkKey: "teamCapstone",
    assessmentKey: "applied",
    mentorshipKey: "structured",
    internshipReadinessKey: "included",
    careerSupportKey: "included",
    policyKeys: ["attendance", "conduct", "academicIntegrity"],
    status: "notOpen",
    applicationDeadline: null,
    tuition: null,
    certificateType: "completion",
  },
  {
    id: "internship",
    slug: "internship-program",
    audienceIds: ["universityStudents", "universityGraduates", "highSchoolGraduates"],
    levelIds: ["internshipReadiness", "careerTrack"],
    entryRequirementKeys: ["ageEligibility", "readinessEvidence", "selection"],
    durationWeeks: null,
    weeklyCommitmentHours: null,
    languageKey: "toBeConfirmed",
    deliveryModeKeys: ["inPerson", "hybrid", "liveOnline"],
    disciplineKeys: ["software", "artificialIntelligence", "cloud", "cybersecurity", "data"],
    curriculumKeys: ["orientation", "supervisedWork", "reviews", "finalPresentation"],
    skillKeys: ["professionalPractice", "securityAwareness", "communication", "delivery"],
    projectWorkKey: "supervised",
    assessmentKey: "workplace",
    mentorshipKey: "supervisor",
    internshipReadinessKey: "required",
    careerSupportKey: "included",
    policyKeys: ["confidentiality", "security", "conduct", "eligibility"],
    status: "unavailable",
    applicationDeadline: null,
    tuition: null,
    certificateType: "completion",
  },
  {
    id: "employeeDevelopment",
    slug: "employee-development",
    audienceIds: ["aetherEmployees"],
    levelIds: ["foundation", "coreSkills", "professionalTrack", "careerTrack"],
    entryRequirementKeys: ["employmentEligibility", "managerAlignment", "developmentNeed"],
    durationWeeks: null,
    weeklyCommitmentHours: null,
    languageKey: "toBeConfirmed",
    deliveryModeKeys: ["liveOnline", "hybrid", "inPerson"],
    disciplineKeys: ["onboarding", "engineeringStandards", "security", "leadership"],
    curriculumKeys: ["culture", "standards", "growthPlan", "mentorship"],
    skillKeys: ["documentation", "technicalGrowth", "leadership", "mobility"],
    projectWorkKey: "roleBased",
    assessmentKey: "development",
    mentorshipKey: "internal",
    internshipReadinessKey: "notApplicable",
    careerSupportKey: "internalMobility",
    policyKeys: ["confidentiality", "security", "conduct"],
    status: "unavailable",
    applicationDeadline: null,
    tuition: null,
    certificateType: "completion",
  },
  {
    id: "professionalEnterprise",
    slug: "professional-enterprise-training",
    audienceIds: ["professionals", "organizations"],
    levelIds: ["coreSkills", "appliedPractice", "professionalTrack", "careerTrack"],
    entryRequirementKeys: ["ageEligibility", "goalAlignment", "assessment"],
    durationWeeks: null,
    weeklyCommitmentHours: null,
    languageKey: "toBeConfirmed",
    deliveryModeKeys: ["inPerson", "liveOnline", "hybrid", "customOnSite"],
    disciplineKeys: ["upskilling", "specialization", "teamCapability", "leadership"],
    curriculumKeys: ["assessment", "customPlan", "workshops", "followUp"],
    skillKeys: ["appliedPractice", "teamCapability", "decisionMaking", "leadership"],
    projectWorkKey: "workplaceRelevant",
    assessmentKey: "custom",
    mentorshipKey: "programDependent",
    internshipReadinessKey: "notPrimary",
    careerSupportKey: "programDependent",
    policyKeys: ["attendance", "conduct", "confidentiality"],
    status: "notOpen",
    applicationDeadline: null,
    tuition: null,
    certificateType: "completion",
  },
] as const;

export const academySchools: readonly AcademySchool[] = [
  {
    id: "softwareEngineering",
    slug: "software-engineering",
    disciplineKeys: ["web", "applications", "mobile", "apis", "databases", "quality"],
    skillKeys: ["programming", "architecture", "testing", "versionControl", "secureDevelopment"],
    projectKeys: ["webPlatform", "serviceIntegration", "mobilePrototype"],
    levelIds: ["discovery", "foundation", "coreSkills", "appliedPractice", "professionalTrack"],
    audienceIds: ["highSchoolStudents", "highSchoolGraduates", "universityStudents", "universityGraduates", "careerChangers", "professionals"],
    relatedProgramIds: ["schoolPathways", "graduateLaunch", "universityBridge", "professionalEnterprise"],
  },
  {
    id: "artificialIntelligence",
    slug: "artificial-intelligence",
    disciplineKeys: ["appliedAi", "machineLearning", "languageSystems", "vision", "evaluation", "responsibleAi"],
    skillKeys: ["dataPreparation", "modelUse", "evaluation", "integration", "governance"],
    projectKeys: ["assistantPrototype", "retrievalSystem", "evaluationStudy"],
    levelIds: ["foundation", "coreSkills", "appliedPractice", "professionalTrack"],
    audienceIds: ["universityStudents", "universityGraduates", "professionals"],
    relatedProgramIds: ["universityBridge", "professionalEnterprise"],
  },
  {
    id: "cybersecurity",
    slug: "cybersecurity",
    disciplineKeys: ["securityFoundations", "applicationSecurity", "cloudSecurity", "identity", "monitoring", "governance"],
    skillKeys: ["threatAwareness", "secureConfiguration", "riskAssessment", "incidentReadiness", "documentation"],
    projectKeys: ["threatModel", "secureApplicationReview", "incidentExercise"],
    levelIds: ["discovery", "foundation", "coreSkills", "appliedPractice", "professionalTrack"],
    audienceIds: ["highSchoolGraduates", "universityStudents", "universityGraduates", "professionals"],
    relatedProgramIds: ["graduateLaunch", "universityBridge", "professionalEnterprise"],
  },
  {
    id: "cloudInfrastructure",
    slug: "cloud-infrastructure",
    disciplineKeys: ["cloudFoundations", "linux", "networking", "devops", "containers", "observability"],
    skillKeys: ["infrastructure", "automation", "deployment", "monitoring", "reliability"],
    projectKeys: ["deploymentPipeline", "containerPlatform", "monitoringPlan"],
    levelIds: ["foundation", "coreSkills", "appliedPractice", "professionalTrack"],
    audienceIds: ["highSchoolGraduates", "universityStudents", "universityGraduates", "professionals"],
    relatedProgramIds: ["graduateLaunch", "universityBridge", "professionalEnterprise"],
  },
  {
    id: "data",
    slug: "data",
    disciplineKeys: ["dataFoundations", "engineering", "analytics", "visualization", "governance", "quality"],
    skillKeys: ["sql", "pipelines", "analysis", "visualization", "dataQuality"],
    projectKeys: ["dataPipeline", "analysisBrief", "dashboard"],
    levelIds: ["discovery", "foundation", "coreSkills", "appliedPractice", "professionalTrack"],
    audienceIds: ["highSchoolStudents", "highSchoolGraduates", "universityStudents", "universityGraduates", "professionals"],
    relatedProgramIds: ["schoolPathways", "graduateLaunch", "universityBridge", "professionalEnterprise"],
  },
  {
    id: "productDesign",
    slug: "product-design",
    disciplineKeys: ["productThinking", "research", "interaction", "visualDesign", "prototyping", "accessibility"],
    skillKeys: ["problemFraming", "userResearch", "flows", "prototypes", "designCommunication"],
    projectKeys: ["serviceConcept", "interfacePrototype", "usabilityStudy"],
    levelIds: ["discovery", "foundation", "coreSkills", "appliedPractice", "professionalTrack"],
    audienceIds: ["highSchoolStudents", "universityStudents", "universityGraduates", "careerChangers", "professionals"],
    relatedProgramIds: ["schoolPathways", "universityBridge", "professionalEnterprise"],
  },
  {
    id: "businessTechnology",
    slug: "business-technology",
    disciplineKeys: ["businessAnalysis", "operations", "digitalTransformation", "productManagement", "analytics", "technologyLeadership"],
    skillKeys: ["requirements", "processMapping", "prioritization", "communication", "changeManagement"],
    projectKeys: ["processStudy", "transformationPlan", "productBrief"],
    levelIds: ["discovery", "foundation", "coreSkills", "appliedPractice", "professionalTrack"],
    audienceIds: ["universityStudents", "universityGraduates", "professionals", "organizations"],
    relatedProgramIds: ["universityBridge", "professionalEnterprise", "employeeDevelopment"],
  },
  {
    id: "researchAdvancedTechnology",
    slug: "research-advanced-technology",
    disciplineKeys: ["researchMethods", "advancedComputing", "distributedSystems", "humanComputerInteraction", "automation", "experimentalEngineering"],
    skillKeys: ["questionFraming", "literatureReview", "prototyping", "evaluation", "researchCommunication"],
    projectKeys: ["technicalExperiment", "researchPrototype", "evaluationReport"],
    levelIds: ["coreSkills", "appliedPractice", "professionalTrack", "careerTrack"],
    audienceIds: ["universityStudents", "universityGraduates", "professionals"],
    relatedProgramIds: ["universityBridge", "professionalEnterprise"],
  },
] as const;

export const learningJourneyStepIds = [
  "assessment",
  "foundation",
  "specialization",
  "appliedPractice",
  "portfolioProject",
  "internshipReadiness",
  "careerPreparation",
  "opportunityConsideration",
] as const;

export type AcademyLearningPath = {
  id: string;
  programId: ProgramFamilyId;
  schoolId: AcademySchoolId;
  startLevel: LearningLevelId;
  targetLevel: LearningLevelId;
  status: "illustrative";
};

export const academyLearningPaths: readonly AcademyLearningPath[] = [
  {
    id: "softwareLaunch",
    programId: "graduateLaunch",
    schoolId: "softwareEngineering",
    startLevel: "foundation",
    targetLevel: "internshipReadiness",
    status: "illustrative",
  },
  {
    id: "aiBridge",
    programId: "universityBridge",
    schoolId: "artificialIntelligence",
    startLevel: "coreSkills",
    targetLevel: "professionalTrack",
    status: "illustrative",
  },
  {
    id: "securityLaunch",
    programId: "graduateLaunch",
    schoolId: "cybersecurity",
    startLevel: "foundation",
    targetLevel: "internshipReadiness",
    status: "illustrative",
  },
  {
    id: "cloudBridge",
    programId: "universityBridge",
    schoolId: "cloudInfrastructure",
    startLevel: "coreSkills",
    targetLevel: "professionalTrack",
    status: "illustrative",
  },
  {
    id: "dataPathway",
    programId: "schoolPathways",
    schoolId: "data",
    startLevel: "discovery",
    targetLevel: "coreSkills",
    status: "illustrative",
  },
  {
    id: "productTransition",
    programId: "professionalEnterprise",
    schoolId: "productDesign",
    startLevel: "coreSkills",
    targetLevel: "professionalTrack",
    status: "illustrative",
  },
] as const;

export const assessmentAreaIds = [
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
] as const;

export const readinessLabelIds = [
  "developing",
  "competent",
  "jobReady",
  "advanced",
  "internshipRecommended",
  "employmentConsiderationRecommended",
] as const;

export const projectTypeIds = [
  "practice",
  "portfolio",
  "simulatedClient",
  "supervisedAether",
] as const;

export const internshipFormatIds = [
  "eightWeeks",
  "twelveWeeks",
  "sixMonths",
  "universityPlacement",
  "partTime",
] as const;

export type AcademyInternshipModel = {
  id: (typeof internshipFormatIds)[number];
  status: "possible";
  durationConfirmed: false;
};

export const academyInternshipModels: readonly AcademyInternshipModel[] =
  internshipFormatIds.map((id) => ({
    id,
    status: "possible",
    durationConfirmed: false,
  }));

export const faqCategoryIds = [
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
] as const;

export type AcademyFaq = {
  id: string;
  categoryId: (typeof faqCategoryIds)[number];
  questionKey: string;
  answerKey: string;
};

export const academyFaqs: readonly AcademyFaq[] = faqCategoryIds.map(
  (categoryId) => ({
    id: categoryId,
    categoryId,
    questionKey: `items.${categoryId}.question`,
    answerKey: `items.${categoryId}.answer`,
  }),
);

export type AcademyProject = {
  slug: string;
  discipline: AcademySchoolId;
  program: ProgramFamilyId;
  teamAttribution: string;
  technologies: readonly string[];
  content: Record<
    Locale,
    {
      title: string;
      summary: string;
      problem: string;
      process: string;
      outcome: string;
    }
  >;
  gallery: readonly string[];
  repositoryUrl?: string;
  demoUrl?: string;
  supervisor?: string;
  completionDate: string;
  privacyStatus: "public" | "anonymized" | "restricted";
};

/** Only reviewed projects with publication consent belong here. */
export const academyProjects: readonly AcademyProject[] = [];

export const scholarshipTypeIds = [
  "merit",
  "need",
  "community",
  "schoolPartnerships",
  "universityCollaboration",
  "accessInitiatives",
] as const;

export type AcademyScholarship = {
  id: string;
  type: (typeof scholarshipTypeIds)[number];
  status: "published";
};

/** Only confirmed, active support opportunities belong here. */
export const academyScholarships: readonly AcademyScholarship[] = [];

export const applicationOptionIds = {
  educationalStages: [
    "highSchool",
    "highSchoolGraduate",
    "universityStudent",
    "universityGraduate",
    "professional",
  ],
  experienceLevels: ["none", "beginner", "intermediate", "advanced"],
  weeklyAvailability: ["underFive", "fiveToTen", "tenToTwenty", "overTwenty"],
  learningModes: ["inPerson", "liveOnline", "hybrid", "flexible"],
  englishConfidence: ["developing", "working", "confident"],
  graduationStatuses: ["notApplicable", "studying", "graduated"],
} as const;

export const academyProgramBySlug = Object.fromEntries(
  academyPrograms.map((program) => [program.slug, program]),
) as Record<string, AcademyProgram | undefined>;

export const academySchoolBySlug = Object.fromEntries(
  academySchools.map((school) => [school.slug, school]),
) as Record<string, AcademySchool | undefined>;
