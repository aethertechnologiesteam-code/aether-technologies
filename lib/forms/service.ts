export type FormKind = "contact" | "talent";

export type FormPayload = Record<string, unknown>;

export type FormResult =
  | { ok: true; id: string }
  | {
      ok: false;
      code: "NOT_CONFIGURED" | "VALIDATION" | "NETWORK" | "SPAM";
      fieldErrors?: string[];
    };

/**
 * Client adapter for form endpoints. A successful response must mean that a
 * configured server-side delivery adapter accepted the submission.
 */
export async function submitForm(
  kind: FormKind,
  payload: FormPayload,
): Promise<FormResult> {
  if (kind !== "contact") {
    return {
      ok: false,
      code: "NOT_CONFIGURED",
    };
  }

  try {
    const response = await fetch("/api/forms/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result: unknown = await response.json();

    if (typeof result === "object" && result !== null && "ok" in result) {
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
        ["NOT_CONFIGURED", "VALIDATION", "NETWORK", "SPAM"].includes(
          String(result.code),
        )
      ) {
        return {
          ok: false,
          code: result.code as Exclude<FormResult, { ok: true }>["code"],
          fieldErrors:
            "fieldErrors" in result && Array.isArray(result.fieldErrors)
              ? result.fieldErrors.filter(
                  (field): field is string => typeof field === "string",
                )
              : undefined,
        };
      }
    }
  } catch {
    // Network and malformed-response failures share one localized client state.
  }

  return { ok: false, code: "NETWORK" };
}
