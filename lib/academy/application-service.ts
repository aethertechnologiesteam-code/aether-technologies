import type { AcademyApplicationValues } from "@/lib/validation/academy-application";

export type AcademyApplicationResult =
  | { ok: true; id: string }
  | {
      ok: false;
      code: "NOT_CONFIGURED" | "VALIDATION" | "NETWORK" | "SPAM";
      fieldErrors?: string[];
    };

/**
 * Calls the validation-only Academy endpoint. `ok: true` is reserved for a
 * future adapter that has actually accepted the application for processing.
 */
export async function submitAcademyApplication(
  payload: AcademyApplicationValues,
): Promise<AcademyApplicationResult> {
  try {
    const response = await fetch("/api/forms/academy-application", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result: unknown = await response.json();

    if (typeof result !== "object" || result === null || !("ok" in result)) {
      return { ok: false, code: "NETWORK" };
    }

    if (
      result.ok === true &&
      "id" in result &&
      typeof result.id === "string" &&
      result.id.length > 0
    ) {
      return { ok: true, id: result.id };
    }

    if (
      result.ok === false &&
      "code" in result &&
      ["NOT_CONFIGURED", "VALIDATION", "SPAM"].includes(String(result.code))
    ) {
      return {
        ok: false,
        code: result.code as "NOT_CONFIGURED" | "VALIDATION" | "SPAM",
        fieldErrors:
          "fieldErrors" in result && Array.isArray(result.fieldErrors)
            ? result.fieldErrors.filter(
                (field): field is string => typeof field === "string",
              )
            : undefined,
      };
    }
  } catch {
    // Network failures and malformed responses share one localized state.
  }

  return { ok: false, code: "NETWORK" };
}
