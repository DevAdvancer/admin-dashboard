import { createHash } from "node:crypto";
import { Types } from "mongoose";
import dbConnect from "@/lib/mongodb";
import FormSubmission from "@/lib/models/FormSubmission";

const company = "CYBERTUSK IT Consultants";
const defaultOrigins = [
  "https://cybertuskcompany.vercel.app",
  "https://cybertusk-it-consultants.newfirefly.chatgpt.site",
];
const maxBodyBytes = 16_384;
const serviceNames = new Map([
  ["", "Not sure yet"],
  ["software-development", "Custom software development"],
  ["it-consulting", "IT & technology consulting"],
  ["systems-integration", "Systems integration"],
]);
const timelines = new Set([
  "Open to discussion", "Within 1–3 months", "Within 3–6 months", "More than 6 months",
]);

function responseHeaders(request: Request) {
  const origin = request.headers.get("origin");
  const configuredOrigins = (process.env.CYBERTUSK_CONTACT_ORIGINS ?? "").split(",").map((value) => value.trim());
  const isLocal = process.env.NODE_ENV === "development" && origin && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  if (!origin || (!defaultOrigins.includes(origin) && !configuredOrigins.includes(origin) && !isLocal)) return null;
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
}

async function readPayload(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let content = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(content + decoder.decode());
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      content += decoder.decode(value, { stream: true });
    }
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export function OPTIONS(request: Request) {
  const headers = responseHeaders(request);
  return new Response(null, headers ? { status: 204, headers } : { status: 403 });
}

export async function POST(request: Request) {
  const headers = responseHeaders(request);
  if (!headers) return Response.json({ error: "Origin is unavailable for this form." }, { status: 403 });

  const input = request.headers.get("content-type")?.split(";")[0].trim() === "application/json"
    ? await readPayload(request)
    : null;
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return Response.json({ error: "Enter valid inquiry details." }, { status: 400, headers });
  }

  const fields = input as Record<string, unknown>;
  const text = (name: string) => typeof fields[name] === "string" ? fields[name].trim() : "";
  const requestId = text("requestId");
  const name = text("name");
  const email = text("email");
  const organization = text("company");
  const service = serviceNames.get(text("service"));
  const timeline = text("timeline");
  const details = text("details");

  if (!/^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/.test(requestId) ||
      !name || name.length > 120 || /[\r\n]/.test(name) ||
      email.length > 254 || !/^[^\s@"<>?&#]+@[^\s@"<>?&#]+\.[^\s@"<>?&#]+$/.test(email) ||
      organization.length > 160 || /[\r\n]/.test(organization) ||
      !service || !timelines.has(timeline) || !details || details.length > 1500) {
    return Response.json({ error: "Enter valid inquiry details." }, { status: 400, headers });
  }

  const message = [
    ...(organization ? [`Company: ${organization}`] : []),
    `Service: ${service}`,
    `Timeline: ${timeline}`,
    `Reference: ${requestId}`,
    "",
    details,
  ].join("\n");
  // Keep the shared collection's ObjectId format and make retries idempotent.
  const _id = new Types.ObjectId(createHash("sha256").update(`${company}:${requestId}`).digest("hex").slice(0, 24));
  const record = { _id, company, name, email, message };
  try {
    await dbConnect();
    await FormSubmission.updateOne(record, { $setOnInsert: { ...record, createdAt: new Date() } }, { upsert: true });
    return Response.json({ reference: requestId }, { headers });
  } catch (error) {
    // A simultaneous retry can race the upsert. Only acknowledge the exact saved inquiry.
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      try {
        if (await FormSubmission.exists(record)) return Response.json({ reference: requestId }, { headers });
        return Response.json({ error: "This reference is already in use." }, { status: 409, headers });
      } catch {
        // Use the same service error as other database failures.
      }
    }
    console.error("CyberTusk inquiry storage failed", error instanceof Error ? error.name : "unknown error");
    return Response.json({ error: "Could not save the inquiry." }, { status: 503, headers });
  }
}
