import { Resend } from "resend";

const TO = "eli@twlakes.net";
// Resend's test sender only delivers to the Resend account owner.
// Set RESEND_FROM_EMAIL to an address on a verified domain.
const FROM = process.env.RESEND_FROM_EMAIL ?? "Dutch Craft Website <onboarding@resend.dev>";

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Sends a website form to the shop inbox. Returns false if it was not accepted. */
export async function sendFormEmail(
  message: { subject: string; replyTo: string; html: string }
) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Form email: RESEND_API_KEY is not set.");
    return false;
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({ ...message, from: FROM, to: TO });
    if (error) console.error("Resend error:", error);
    return !error;
  } catch (err) {
    console.error("Resend error:", err);
    return false;
  }
}
