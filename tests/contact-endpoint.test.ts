import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sendMock = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    emails = {
      send: sendMock,
    };
  },
}));

import { POST } from "@/app/api/forms/contact/route";

function request(payload: unknown) {
  return new Request("http://localhost/api/forms/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
}

const validPayload = {
  name: "Test Person",
  email: "person@example.com",
  organization: "Example Organization",
  role: "Technology lead",
  region: "Example region",
  enquiryType: "general",
  message: "This is a validation-only test message with sufficient detail.",
  consent: true,
  locale: "en",
  website: "",
};

describe("contact endpoint", () => {
  beforeEach(() => {
    sendMock.mockReset();
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_FROM_EMAIL = "Aether Technologies <onboarding@resend.dev>";
    process.env.CONTACT_RECIPIENT_EMAIL = "aethertechnologies.team@gmail.com";
    process.env.PARTNERSHIPS_RECIPIENT_EMAIL =
      "aethertechnologies.team@gmail.com";
    process.env.CAREERS_RECIPIENT_EMAIL = "aethertechnologies.team@gmail.com";
    process.env.ACADEMY_RECIPIENT_EMAIL = "aethertechnologies.team@gmail.com";
  });

  afterEach(() => {
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_FROM_EMAIL;
    delete process.env.CONTACT_RECIPIENT_EMAIL;
    delete process.env.PARTNERSHIPS_RECIPIENT_EMAIL;
    delete process.env.CAREERS_RECIPIENT_EMAIL;
    delete process.env.ACADEMY_RECIPIENT_EMAIL;
  });

  it("sends via Resend with From, To, and Reply-To set correctly", async () => {
    sendMock.mockResolvedValue({
      data: { id: "email_test_123" },
      error: null,
    });

    const response = await POST(request(validPayload));
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      ok: true,
      id: "email_test_123",
    });

    expect(sendMock).toHaveBeenCalledTimes(1);
    const args = sendMock.mock.calls[0]?.[0] as {
      from: string;
      to: string[];
      replyTo: string;
      subject: string;
    };
    expect(args.from).toBe("Aether Technologies <onboarding@resend.dev>");
    expect(args.to).toEqual(["aethertechnologies.team@gmail.com"]);
    expect(args.replyTo).toBe("person@example.com");
    expect(args.subject).toBe(
      "New Aether enquiry — General enquiry — Test Person",
    );
  });

  it("rejects invalid payloads", async () => {
    const response = await POST(request({ ...validPayload, email: "invalid" }));
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({
      ok: false,
      code: "VALIDATION",
    });
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("rejects honeypot submissions", async () => {
    const response = await POST(request({ ...validPayload, website: "spam" }));
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({
      ok: false,
      code: "SPAM",
    });
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("returns NOT_CONFIGURED when delivery env is missing", async () => {
    delete process.env.RESEND_API_KEY;
    const response = await POST(request(validPayload));
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({
      ok: false,
      code: "NOT_CONFIGURED",
    });
    expect(sendMock).not.toHaveBeenCalled();
  });
});
