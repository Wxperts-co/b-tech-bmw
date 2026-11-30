import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, model, service, date, time, website } =
      body ?? {};

    // Honeypot check: silently accept bot submissions without processing
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof phone !== "string" ||
      phone.replace(/\D/g, "").length < 7 ||
      typeof model !== "string" ||
      model.trim().length < 1 ||
      typeof service !== "string" ||
      service.trim().length === 0 ||
      typeof date !== "string" ||
      date.trim().length === 0 ||
      typeof time !== "string" ||
      time.trim().length === 0
    ) {
      return NextResponse.json(
        { error: "Please complete all required appointment fields with valid details." },
        { status: 400 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
