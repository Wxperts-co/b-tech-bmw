import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message, website } = body ?? {};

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
      typeof service !== "string" ||
      service.trim().length === 0 ||
      typeof message !== "string" ||
      message.trim().length < 3
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields with valid contact details." },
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
