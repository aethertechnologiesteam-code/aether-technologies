import { NextResponse } from "next/server";
import { academyApplicationSchema } from "@/lib/validation/academy-application";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 32_768;
const responseHeaders = {
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
};

class BodyTooLargeError extends Error {}

function errorResponse(
  code: "NOT_CONFIGURED" | "VALIDATION" | "SPAM",
  status: number,
  fieldErrors?: string[],
) {
  return NextResponse.json(
    { ok: false as const, code, ...(fieldErrors ? { fieldErrors } : {}) },
    { status, headers: responseHeaders },
  );
}

async function readBoundedJson(request: Request): Promise<unknown> {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (
    !Number.isFinite(declaredLength) ||
    declaredLength < 0 ||
    declaredLength > MAX_BODY_BYTES
  ) {
    throw new BodyTooLargeError();
  }

  if (!request.body) throw new Error("INVALID_JSON");

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new BodyTooLargeError();
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

export async function POST(request: Request) {
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .startsWith("application/json")
  ) {
    return errorResponse("VALIDATION", 415);
  }

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== new URL(request.url).host) {
        return errorResponse("SPAM", 403);
      }
    } catch {
      return errorResponse("SPAM", 403);
    }
  }

  let payload: unknown;
  try {
    payload = await readBoundedJson(request);
  } catch (error) {
    return errorResponse(
      "VALIDATION",
      error instanceof BodyTooLargeError ? 413 : 400,
    );
  }

  // Reject the honeypot before doing any future processing work.
  if (
    typeof payload === "object" &&
    payload !== null &&
    "website" in payload &&
    typeof payload.website === "string" &&
    payload.website.length > 0
  ) {
    return errorResponse("SPAM", 400);
  }

  const parsed = academyApplicationSchema.safeParse(payload);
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

  // Spam integration point: run an approved risk check after schema and
  // honeypot validation, before handing data to a future processing adapter.
  // Rate-limit integration point: use shared durable infrastructure keyed by
  // appropriate request signals; process-local counters are not dependable.
  // No delivery or storage adapter, and no file-upload route, exists. A valid
  // payload therefore remains explicitly unaccepted and unstored.
  void parsed.data;
  return errorResponse("NOT_CONFIGURED", 503);
}
