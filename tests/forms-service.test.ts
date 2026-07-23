import { afterEach, describe, expect, it, vi } from "vitest";
import { submitForm } from "@/lib/forms/service";

describe("forms service", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("preserves the server's honest unconfigured state", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      Response.json(
        { ok: false, code: "NOT_CONFIGURED" },
        { status: 503 },
      ),
    );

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
