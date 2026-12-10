import { NextRequest, NextResponse } from "next/server";
import { escapeHtml, sendFormEmail } from "@/lib/email";

function field(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const name = field(body?.name);
  const email = field(body?.email);
  const message = field(body?.message);

  if (!name || !email || !message) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  const html = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
  `;

  const sent = await sendFormEmail({
    replyTo: email,
    subject: `Contact Form Message from ${name}`,
    html,
  });

  return sent
    ? NextResponse.json({ success: true })
    : NextResponse.json({ error: "Failed to send message." }, { status: 500 });
}
