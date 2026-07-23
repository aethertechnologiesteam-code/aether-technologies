import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/forms/academy-application/route";
import { academyApplicationSchema } from "@/lib/validation/academy-application";

function request(payload: unknown) {
  return new Request("http://localhost/api/forms/academy-application", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
}

const validPayload = {
  fullName: "Test Applicant",
  email: "applicant@example.com",
  phone: "+1 555 010 1000",
  countryRegion: "Example region",
  city: "Example city",
  ageEligible: true,
  educationalStage: "universityStudent",
  currentInstitution: "Example University",
  graduationStatus: "studying",
  fieldOfStudy: "Computer science",
  experienceLevel: "beginner",
  preferredProgram: "universityBridge",
  areasOfInterest: ["softwareEngineering", "data"],
  weeklyAvailability: "tenToTwenty",
  learningMode: "hybrid",
  englishConfidence: "working",
  motivation:
    "I want to build practical technology skills through structured learning and applied project work.",
  portfolioUrl: "https://example.com/portfolio",
  privacyConsent: true,
  processingConsent: true,
  website: "",
};

describe("Academy application", () => {
  it("validates without claiming acceptance, sending, or storage", async () => {
    const response = await POST(request(validPayload));
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      code: "NOT_CONFIGURED",
    });
  });

  it("accepts empty optional fields", () => {
    expect(
      academyApplicationSchema.safeParse({
        ...validPayload,
        currentInstitution: "",
        fieldOfStudy: "",
        portfolioUrl: "",
      }).success,
    ).toBe(true);
  });

  it("returns localized field identifiers for invalid payloads", async () => {
    const response = await POST(
      request({ ...validPayload, email: "invalid", areasOfInterest: [] }),
    );
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({
      ok: false,
      code: "VALIDATION",
      fieldErrors: expect.arrayContaining(["email", "areasOfInterest"]),
    });
  });

  it("rejects honeypot submissions", async () => {
    const response = await POST(request({ ...validPayload, website: "spam" }));
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      ok: false,
      code: "SPAM",
    });
  });

  it("rejects prohibited or upload-shaped fields through strict validation", () => {
    for (const field of ["passport", "nationalId", "homeAddress", "cvFile"]) {
      expect(
        academyApplicationSchema.safeParse({
          ...validPayload,
          [field]: "must-not-be-collected",
        }).success,
      ).toBe(false);
    }
  });

  it("rejects request bodies above the fixed limit", async () => {
    const response = await POST(
      request({ ...validPayload, motivation: "x".repeat(40_000) }),
    );
    expect(response.status).toBe(413);
    await expect(response.json()).resolves.toMatchObject({
      ok: false,
      code: "VALIDATION",
    });
  });

  it("rejects non-JSON requests", async () => {
    const response = await POST(
      new Request("http://localhost/api/forms/academy-application", {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: JSON.stringify(validPayload),
      }),
    );
    expect(response.status).toBe(415);
  });

  it("rejects cross-origin browser submissions", async () => {
    const response = await POST(
      new Request("http://localhost/api/forms/academy-application", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          origin: "https://untrusted.example",
        },
        body: JSON.stringify(validPayload),
      }),
    );
    expect(response.status).toBe(403);
  });
});
