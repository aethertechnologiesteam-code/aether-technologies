import { describe, expect, it } from "vitest";
import { submitForm } from "@/lib/forms/service";

describe("forms service", () => {
  it("returns NOT_CONFIGURED when backend is disabled", async () => {
    const result = await submitForm("contact", {
      name: "Test",
      email: "test@example.com",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.code).toBe("NOT_CONFIGURED");
    }
  });
});
