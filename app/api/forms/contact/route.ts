import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  contactCategories,
  type ContactCategoryId,
} from "@/data/contact";
import { contactSchema } from "@/lib/validation/schemas";

export const runtime = "nodejs";

const responseHeaders = { "cache-control": "no-store" };

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const DUPLICATE_WINDOW_MS = 120_000;

const rateLimitStore = new Map<string, number[]>();
const recentSubmissionStore = new Map<string, number>();

const interestLabels: Record<ContactCategoryId, string> = {
  general: "General enquiry",
  "business-partnerships": "Business partnerships",
  careers: "Careers",
  media: "Media",
  "technical-collaboration": "Technical collaboration",
  research: "Research",
  "academy-admissions": "Academy admissions",
  "enterprise-training": "Enterprise training",
};

function errorResponse(
  code: "NOT_CONFIGURED" | "VALIDATION" | "SPAM" | "NETWORK",
  status: number,
  fieldErrors?: string[],
) {
  return NextResponse.json(
    { ok: false as const, code, ...(fieldErrors ? { fieldErrors } : {}) },
    { status, headers: responseHeaders },
  );
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function clientIdentifier(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function pruneTimestamps(timestamps: number[], windowMs: number, now: number) {
  return timestamps.filter((timestamp) => now - timestamp < windowMs);
}

function submissionFingerprint(input: {
  email: string;
  message: string;
  enquiryType: string;
}) {
  return createHash("sha256")
    .update(
      `${input.email.toLowerCase()}|${input.enquiryType}|${input.message}`,
      "utf8",
    )
    .digest("hex");
}

function prepareContactDestination(enquiryType: string) {
  const category = contactCategories.find((item) => item.id === enquiryType);
  if (!category) return null;

  const configuredValue = process.env[category.destinationEnvironmentKey];
  if (!configuredValue) return null;

  const recipients = configuredValue
    .split(",")
    .map((recipient) => recipient.trim())
    .filter(Boolean);

  return recipients.length > 0
    ? { category: category.id as ContactCategoryId, recipients }
    : null;
}

function buildEmailContent(input: {
  name: string;
  email: string;
  organization: string;
  role: string;
  region: string;
  interest: string;
  message: string;
  locale: string;
  submittedAt: string;
}) {
  const rows: Array<[string, string]> = [
    ["Visitor name", input.name],
    ["Visitor work email", input.email],
    ["Organization", input.organization || "—"],
    ["Role", input.role || "—"],
    ["Region", input.region],
    ["Area of interest", input.interest],
    ["Locale", input.locale],
    ["Submission timestamp", input.submittedAt],
  ];

  const text = [
    "New Aether enquiry",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    input.message,
  ].join("\n");

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" style="padding:6px 12px 6px 0;vertical-align:top;color:#555;">${escapeHtml(label)}</th><td style="padding:6px 0;vertical-align:top;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;font-family:Segoe UI,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5;color:#111;background:#fff;">
    <h1 style="margin:0 0 16px;font-size:20px;">New Aether enquiry</h1>
    <table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px;">
      ${htmlRows}
    </table>
    <h2 style="margin:24px 0 8px;font-size:16px;">Message</h2>
    <p style="margin:0;white-space:pre-wrap;">${escapeHtml(input.message)}</p>
  </body>
</html>`;

  return { text, html };
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 16_384) {
    return errorResponse("VALIDATION", 413);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return errorResponse("VALIDATION", 400);
  }

  // Honeypot submissions are rejected before any destination or delivery work.
  if (
    typeof payload === "object" &&
    payload !== null &&
    "website" in payload &&
    typeof payload.website === "string" &&
    payload.website.length > 0
  ) {
    return errorResponse("SPAM", 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors = [
      ...new Set(
        parsed.error.issues
          .map((issue) => issue.path[0])
          .filter((field): field is string => typeof field === "string"),
      ),
    ];
    return errorResponse("VALIDATION", 400, fieldErrors);
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const destination = prepareContactDestination(parsed.data.enquiryType);

  if (!apiKey || !fromEmail || !destination) {
    return errorResponse("NOT_CONFIGURED", 503);
  }

  const now = Date.now();
  const rateKey = clientIdentifier(request);
  const recent = pruneTimestamps(
    rateLimitStore.get(rateKey) ?? [],
    RATE_LIMIT_WINDOW_MS,
    now,
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(rateKey, recent);
    return errorResponse("SPAM", 429);
  }

  const fingerprint = submissionFingerprint(parsed.data);
  for (const [key, timestamp] of recentSubmissionStore) {
    if (now - timestamp >= DUPLICATE_WINDOW_MS) {
      recentSubmissionStore.delete(key);
    }
  }
  const previous = recentSubmissionStore.get(fingerprint);
  if (previous && now - previous < DUPLICATE_WINDOW_MS) {
    return errorResponse("SPAM", 429);
  }

  const interest = interestLabels[destination.category];
  const submittedAt = new Date().toISOString();
  const { text, html } = buildEmailContent({
    name: parsed.data.name,
    email: parsed.data.email,
    organization: parsed.data.organization,
    role: parsed.data.role,
    region: parsed.data.region,
    interest,
    message: parsed.data.message,
    locale: parsed.data.locale,
    submittedAt,
  });

  const subject = `New Aether enquiry — ${interest} — ${parsed.data.name}`;

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: destination.recipients,
      replyTo: parsed.data.email,
      subject,
      html,
      text,
    });

    if (error || !data?.id) {
      return errorResponse("NETWORK", 502);
    }

    recent.push(now);
    rateLimitStore.set(rateKey, recent);
    recentSubmissionStore.set(fingerprint, now);

    return NextResponse.json(
      { ok: true as const, id: data.id },
      { status: 200, headers: responseHeaders },
    );
  } catch {
    return errorResponse("NETWORK", 502);
  }
}
