import { describe, expect, it } from "vitest";
import {
  academyPrograms,
  academySchools,
  learningLevelIds,
  programFamilyIds,
  schoolIds,
} from "@/data/academy";
import {
  recommendAcademyPath,
  type AcademyRecommendationAnswers,
} from "@/lib/academy/recommendation";

const baseAnswers: AcademyRecommendationAnswers = {
  educationalStage: "universityStudent",
  experienceLevel: "intermediate",
  primaryGoal: "buildSkills",
  weeklyAvailability: "tenToTwenty",
  learningMode: "hybrid",
  fieldsOfInterest: ["softwareEngineering"],
  desiredDuration: "medium",
  internshipInterest: "maybe",
  technicalEnglishConfidence: "working",
};

describe("Academy path recommendation", () => {
  it("returns a complete path backed by Academy data", () => {
    const result = recommendAcademyPath(baseAnswers);
    const school = academySchools.find(({ id }) => id === result.school);

    expect(programFamilyIds).toContain(result.programFamily);
    expect(learningLevelIds).toContain(result.startingLevel);
    expect(schoolIds).toContain(result.school);
    expect(school?.disciplineKeys).toContain(result.indicativeTrack);
    expect(result).toMatchObject({
      programFamily: "universityBridge",
      startingLevel: "coreSkills",
      school: "softwareEngineering",
      projectStage: "portfolioProject",
      readinessStage: "continuedDevelopment",
    });
  });

  it("uses the internship family only for a suitable explicit internship path", () => {
    const result = recommendAcademyPath({
      ...baseAnswers,
      primaryGoal: "internship",
      internshipInterest: "yes",
    });

    expect(result.programFamily).toBe("internship");
    expect(result.readinessStage).toBe("internshipReadiness");
  });

  it("keeps early learners on a developmental path", () => {
    const result = recommendAcademyPath({
      ...baseAnswers,
      educationalStage: "highSchool",
      experienceLevel: "none",
      primaryGoal: "explore",
      weeklyAvailability: "underFive",
      technicalEnglishConfidence: "developing",
      internshipInterest: "no",
    });

    expect(result).toMatchObject({
      programFamily: "schoolPathways",
      startingLevel: "discovery",
      projectStage: "guidedPractice",
      readinessStage: "continuedDevelopment",
    });
  });

  it("chooses a level shared by the recommended program and school", () => {
    const result = recommendAcademyPath({
      ...baseAnswers,
      fieldsOfInterest: ["researchAdvancedTechnology"],
      experienceLevel: "none",
    });
    const program = academyPrograms.find(({ id }) => id === result.programFamily);
    const school = academySchools.find(({ id }) => id === result.school);

    expect(program?.levelIds).toContain(result.startingLevel);
    expect(school?.levelIds).toContain(result.startingLevel);
  });

  it("is deterministic and does not mutate answers", () => {
    const frozen = Object.freeze({
      ...baseAnswers,
      fieldsOfInterest: Object.freeze([...baseAnswers.fieldsOfInterest]),
    });

    const first = recommendAcademyPath(frozen);
    const second = recommendAcademyPath(frozen);

    expect(second).toEqual(first);
    expect(frozen).toEqual(baseAnswers);
  });

  it("requires at least one field of interest", () => {
    expect(() =>
      recommendAcademyPath({ ...baseAnswers, fieldsOfInterest: [] }),
    ).toThrow();
  });
});
