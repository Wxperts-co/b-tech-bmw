import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import { verifyCaptchaToken } from "./captcha";

interface BaseSubmissionFields {
  website?: string;
  captchaToken: string;
  captchaAnswer: string;
}

export async function handleFormPost<T extends BaseSubmissionFields>(
  request: Request,
  schema: ZodType<T>,
  sendEmails: (data: T) => Promise<void>
) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (
    rawBody &&
    typeof rawBody === "object" &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = schema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { error: firstIssue?.message || "Please check all required fields." },
      { status: 400 }
    );
  }

  const captchaCheck = verifyCaptchaToken(
    parsed.data.captchaToken,
    parsed.data.captchaAnswer
  );
  if (!captchaCheck.valid) {
    return NextResponse.json(
      {
        error: captchaCheck.reason || "Invalid captcha answer.",
        refreshCaptcha: true,
      },
      { status: 400 }
    );
  }

  try {
    await sendEmails(parsed.data);
  } catch (err) {
    console.error("Failed to send form emails:", err);
    return NextResponse.json(
      {
        error:
          "We could not send your request right now. Please try again or call (916) 955-8735.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
