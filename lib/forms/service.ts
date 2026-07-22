export type FormKind =
  | "contact"
  | "developer"
  | "talent"
  | "nova-waitlist"
  | "newsletter";

export type FormPayload = Record<string, unknown>;

export type FormResult =
  | { ok: true; id: string }
  | { ok: false; code: "NOT_CONFIGURED" | "VALIDATION" | "NETWORK"; message: string };

/**
 * Adapter for form backends. Wire your provider here without faking success in production.
 * Set NEXT_PUBLIC_FORMS_ENABLED=true and implement submitToProvider.
 */
export async function submitForm(
  kind: FormKind,
  payload: FormPayload,
): Promise<FormResult> {
  const enabled = process.env.NEXT_PUBLIC_FORMS_ENABLED === "true";

  if (!enabled) {
    if (process.env.NODE_ENV === "development") {
      console.info(`[forms] mock accept (${kind})`, payload);
      return {
        ok: false,
        code: "NOT_CONFIGURED",
        message: "Form backend is not configured. Submission validated locally only.",
      };
    }
    return {
      ok: false,
      code: "NOT_CONFIGURED",
      message: "Form backend is not configured.",
    };
  }

  // Integration point — replace with fetch('/api/forms', ...) or provider SDK.
  return submitToProvider(kind, payload);
}

async function submitToProvider(
  kind: FormKind,
  payload: FormPayload,
): Promise<FormResult> {
  void kind;
  void payload;
  return {
    ok: false,
    code: "NOT_CONFIGURED",
    message: "Form provider adapter is enabled but not implemented yet.",
  };
}
