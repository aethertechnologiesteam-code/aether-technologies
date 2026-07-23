import { describe, expect, it } from "vitest";
import {
  capabilities,
  capabilityIds,
  industryIds,
  jobs,
  researchAreaIds,
} from "@/data/corporate";
import { contactCategoryIds } from "@/data/contact";
import {
  insightCategoryIds,
  publishedInsightArticles,
} from "@/data/insights";

describe("corporate content registries", () => {
  it("keeps capability IDs and routes unique", () => {
    expect(capabilities.map(({ id }) => id)).toEqual(capabilityIds);
    expect(new Set(capabilities.map(({ id }) => id)).size).toBe(capabilities.length);
    expect(new Set(capabilities.map(({ href }) => href)).size).toBe(capabilities.length);
  });

  it("defines operational content for every capability", () => {
    for (const capability of capabilities) {
      expect(capability.problemKeys.length).toBeGreaterThanOrEqual(3);
      expect(capability.serviceKeys.length).toBeGreaterThanOrEqual(8);
      expect(capability.principleKeys).toHaveLength(4);
      expect(capability.focusKeys).toHaveLength(4);
    }
  });

  it("covers the approved industry and research scopes", () => {
    expect(industryIds).toHaveLength(8);
    expect(researchAreaIds).toHaveLength(9);
  });

  it("publishes no invented opportunities", () => {
    expect(jobs.filter(({ published }) => published)).toEqual([]);
  });

  it("keeps the approved contact and insight taxonomies", () => {
    expect(contactCategoryIds).toEqual([
      "general",
      "business-partnerships",
      "careers",
      "media",
      "technical-collaboration",
      "research",
      "academy-admissions",
      "enterprise-training",
    ]);
    expect(insightCategoryIds).toHaveLength(8);
  });

  it("publishes no unreviewed insight samples", () => {
    expect(publishedInsightArticles).toEqual([]);
  });
});
