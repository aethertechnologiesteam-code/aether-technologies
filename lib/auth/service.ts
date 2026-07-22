export type AuthResult =
  | { ok: true; message: string }
  | { ok: false; message: string; code: "VALIDATION" | "NOT_CONFIGURED" | "MOCK" };

export type SignInInput = {
  email: string;
  password: string;
  remember?: boolean;
};

export type SignUpInput = {
  fullName: string;
  email: string;
  password: string;
  country: string;
  language: string;
  acceptTerms: boolean;
};

export interface AuthService {
  signIn(input: SignInInput): Promise<AuthResult>;
  signUp(input: SignUpInput): Promise<AuthResult>;
}

const AUTH_ENABLED = process.env.NEXT_PUBLIC_AUTH_ENABLED === "true";

export const authService: AuthService = {
  async signIn() {
    if (!AUTH_ENABLED) {
      return {
        ok: false,
        code: "NOT_CONFIGURED" as const,
        message:
          "Authentication backend is not connected in this phase. Validation passed locally; no credentials were stored or transmitted to a production identity provider.",
      };
    }
    return {
      ok: false,
      code: "NOT_CONFIGURED" as const,
      message: "Provider adapter pending configuration.",
    };
  },
  async signUp() {
    if (!AUTH_ENABLED) {
      return {
        ok: false,
        code: "NOT_CONFIGURED" as const,
        message:
          "Account creation is not enabled yet. Your password was not stored. See docs/AUTH_INTEGRATION.md.",
      };
    }
    return {
      ok: false,
      code: "NOT_CONFIGURED" as const,
      message: "Provider adapter pending configuration.",
    };
  },
};
