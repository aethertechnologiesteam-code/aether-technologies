import { describe, expect, it } from "vitest";
import {
  academyAudiences,
  academyInternshipModels,
  academyLearningPaths,
  academyPrograms,
  academyProjects,
  academySchools,
  academyScholarships,
  admissionStatusIds,
  learningJourneyStepIds,
  learningLevelIds,
  programFamilyIds,
} from "@/data/academy";

describe("Academy content registries", () => {
  it("defines the approved Academy structure", () => {
    expect(programFamilyIds).toHaveLength(6);
    expect(academyPrograms).toHaveLength(6);
    expect(academySchools).toHaveLength(8);
    expect(academyAudiences).toHaveLength(8);
    expect(learningLevelIds).toHaveLength(7);
    expect(learningJourneyStepIds).toHaveLength(8);
    expect(admissionStatusIds).toHaveLength(5);
    expect(academyLearningPaths).toHaveLength(6);
    expect(academyInternshipModels).toHaveLength(5);
  });

  it("keeps program and school slugs unique", () => {
    expect(new Set(academyPrograms.map(({ slug }) => slug)).size).toBe(
      academyPrograms.length,
    );
    expect(new Set(academySchools.map(({ slug }) => slug)).size).toBe(
      academySchools.length,
    );
  });

  it("does not invent application dates or tuition", () => {
    for (const program of academyPrograms) {
      expect(program.applicationDeadline).toBeNull();
      expect(program.tuition).toBeNull();
      expect(["notOpen", "unavailable"]).toContain(program.status);
      expect(program.entryRequirementKeys.length).toBeGreaterThan(0);
      expect(program.deliveryModeKeys.length).toBeGreaterThan(0);
      expect(program.policyKeys.length).toBeGreaterThan(0);
    }
  });

  it("publishes no fictional projects or scholarships", () => {
    expect(academyProjects).toEqual([]);
    expect(academyScholarships).toEqual([]);
  });
});
