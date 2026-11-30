import { NextResponse } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/config/site";
import { rateLimit } from "@/lib/rate-limit";

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";
  return ip;
}

const schema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(10),
  branchSlug: z.string(),
  roomType: z.string(),
  moveInDate: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().optional(),
  consent: z.literal(true),
  website: z.string().optional(),
});

export async function POST(request: Request) {
  if (!rateLimit(`enquiry:${clientKey(request)}`, 12, 60_000)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  if (!siteConfig.features.enquiryBackendEnabled) {
    return NextResponse.json(
      {
        error:
          "Enquiry API is not configured. Use WhatsApp submission from the enquiry form.",
      },
      { status: 501 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  // Placeholder for Supabase / email integration
  return NextResponse.json(
    { error: "Backend storage not configured yet." },
    { status: 501 }
  );
}