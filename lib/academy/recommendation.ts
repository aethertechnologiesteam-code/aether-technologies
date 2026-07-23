import {
  academyPrograms,
  academySchools,
  type AcademySchoolId,
  type LearningLevelId,
  type ProgramFamilyId,
} from "@/data/academy";

export const primaryGoalIds = [
  "explore",
  "buildSkills",
  "careerChange",
  "advanceCareer",
  "internship",
] as const;
export const desiredDurationIds = ["short", "medium", "long", "flexible"] as const;
export const internshipInterestIds = ["yes", "maybe", "no"] as const;

export type EducationalStage =
  | "highSchool"
  | "highSchoolGraduate"
  | "universityStudent"
  | "universityGraduate"
  | "professional";
export type ExperienceLevel = "none" | "beginner" | "intermediate" | "advanced";
export type PrimaryGoal = (typeof primaryGoalIds)[number];
export type WeeklyAvailability =
  | "underFive"
  | "fiveToTen"
  | "tenToTwenty"
  | "overTwenty";
export type LearningMode = "inPerson" | "liveOnline" | "hybrid" | "flexible";
export type DesiredDuration = (typeof desiredDurationIds)[number];
export type InternshipInterest = (typeof internshipInterestIds)[number];
export type EnglishConfidence = "developing" | "working" | "confident";

export type AcademyRecommendationAnswers = {
  educationalStage: EducationalStage;
  experienceLevel: ExperienceLevel;
  primaryGoal: PrimaryGoal;
  weeklyAvailability: WeeklyAvailability;
  learningMode: LearningMode;
  fieldsOfInterest: readonly AcademySchoolId[];
  desiredDuration: DesiredDuration;
  internshipInterest: InternshipInterest;
  technicalEnglishConfidence: EnglishConfidence;
};

export type ProjectStage =
  | "guidedPractice"
  | "practiceProject"
  | "portfolioProject"
  | "capstoneProject";

export type ReadinessStage =
  | "continuedDevelopment"
  | "careerPreparation"
  | "internshipReadiness";

export type RecommendationReason =
  | "educationalStage"
  | "primaryGoal"
  | "experienceLevel"
  | "fieldInterest"
  | "availability"
  | "duration"
  | "internshipInterest"
  | "technicalEnglish";

export type AcademyRecommendation = {
  programFamily: ProgramFamilyId;
  startingLevel: LearningLevelId;
  school: AcademySchoolId;
  /** A discipline key from the selected school; it is indicative, not a course promise. */
  indicativeTrack: string;
  projectStage: ProjectStage;
  readinessStage: ReadinessStage;
  learningMode: LearningMode;
  weeklyAvailability: WeeklyAvailability;
  desiredDuration: DesiredDuration;
  reasons: readonly RecommendationReason[];
};

const programForStage: Record<EducationalStage, ProgramFamilyId> = {
  highSchool: "schoolPathways",
  highSchoolGraduate: "graduateLaunch",
  universityStudent: "universityBridge",
  universityGraduate: "universityBridge",
  professional: "professionalEnterprise",
};

const levelForExperience: Record<ExperienceLevel, LearningLevelId> = {
  none: "discovery",
  beginner: "foundation",
  intermediate: "coreSkills",
  advanced: "professionalTrack",
};

const projectForExperience: Record<ExperienceLevel, ProjectStage> = {
  none: "guidedPractice",
  beginner: "practiceProject",
  intermediate: "portfolioProject",
  advanced: "capstoneProject",
};

function selectProjectStage(
  experience: ExperienceLevel,
  availability: WeeklyAvailability,
  duration: DesiredDuration,
): ProjectStage {
  const preferred = projectForExperience[experience];
  if (preferred === "guidedPractice" || preferred === "practiceProject") {
    return preferred;
  }
  if (availability === "underFive" || duration === "short") {
    return "practiceProject";
  }
  if (preferred === "capstoneProject" && duration === "medium") {
    return "portfolioProject";
  }
  return preferred;
}

function selectProgram(answers: AcademyRecommendationAnswers): ProgramFamilyId {
  const internshipEligibleStages: readonly EducationalStage[] = [
    "highSchoolGraduate",
    "universityStudent",
    "universityGraduate",
  ];
  const internshipEligibleStage = internshipEligibleStages.includes(
    answers.educationalStage,
  );

  if (
    answers.primaryGoal === "internship" &&
    answers.internshipInterest !== "no" &&
    internshipEligibleStage &&
    answers.experienceLevel !== "none"
  ) {
    return "internship";
  }
  if (
    answers.primaryGoal === "careerChange" &&
    answers.educationalStage === "professional"
  ) {
    return "graduateLaunch";
  }
  return programForStage[answers.educationalStage];
}

function selectSchool(
  answers: AcademyRecommendationAnswers,
  programFamily: ProgramFamilyId,
) {
  const program = academyPrograms.find(({ id }) => id === programFamily);
  const selected = answers.fieldsOfInterest
    .map((id) => academySchools.find((school) => school.id === id))
    .find(
      (school) =>
        school &&
        (school.relatedProgramIds.includes(programFamily) ||
          program?.disciplineKeys.some((key) => school.disciplineKeys.includes(key))),
    );

  return (
    selected ??
    academySchools.find((school) => school.id === answers.fieldsOfInterest[0]) ??
    academySchools[0]
  );
}

function selectLevel(
  answers: AcademyRecommendationAnswers,
  programFamily: ProgramFamilyId,
  schoolId: AcademySchoolId,
) {
  const preferred = levelForExperience[answers.experienceLevel];
  const program = academyPrograms.find(({ id }) => id === programFamily);
  const school = academySchools.find(({ id }) => id === schoolId);
  const sharedLevels =
    program?.levelIds.filter((level) => school?.levelIds.includes(level)) ?? [];

  if (sharedLevels.includes(preferred)) return preferred;

  const ordered: readonly LearningLevelId[] = [
    "discovery",
    "foundation",
    "coreSkills",
    "appliedPractice",
    "professionalTrack",
    "internshipReadiness",
    "careerTrack",
  ];
  const preferredIndex = ordered.indexOf(preferred);
  return (
    sharedLevels.reduce<LearningLevelId | undefined>((best, level) => {
      if (!best) return level;
      return Math.abs(ordered.indexOf(level) - preferredIndex) <
        Math.abs(ordered.indexOf(best) - preferredIndex)
        ? level
        : best;
    }, undefined) ??
    program?.levelIds[0] ??
    preferred
  );
}

function selectReadiness(answers: AcademyRecommendationAnswers): ReadinessStage {
  if (
    answers.primaryGoal === "internship" &&
    answers.internshipInterest !== "no"
  ) {
    return "internshipReadiness";
  }
  if (
    answers.primaryGoal === "careerChange" ||
    answers.primaryGoal === "advanceCareer"
  ) {
    return "careerPreparation";
  }
  return "continuedDevelopment";
}

/**
 * Produces a deterministic, informational learning path. It performs no
 * network calls and does not store or mutate the supplied answers.
 */
export function recommendAcademyPath(
  answers: AcademyRecommendationAnswers,
): AcademyRecommendation {
  if (answers.fieldsOfInterest.length === 0) {
    throw new Error("fieldsOfInterest must contain at least one Academy school");
  }

  const programFamily = selectProgram(answers);
  const school = selectSchool(answers, programFamily);

  return {
    programFamily,
    startingLevel: selectLevel(answers, programFamily, school.id),
    school: school.id,
    indicativeTrack: school.disciplineKeys[0],
    projectStage: selectProjectStage(
      answers.experienceLevel,
      answers.weeklyAvailability,
      answers.desiredDuration,
    ),
    readinessStage: selectReadiness(answers),
    learningMode: answers.learningMode,
    weeklyAvailability: answers.weeklyAvailability,
    desiredDuration: answers.desiredDuration,
    reasons: [
      "educationalStage",
      "primaryGoal",
      "experienceLevel",
      "fieldInterest",
      "availability",
      "duration",
      "internshipInterest",
      "technicalEnglish",
    ],
  };
}

export const getAcademyRecommendation = recommendAcademyPath;
