import { buildEmailJsPayload, type ContactEmailInput } from "./contact-email";

const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

export type SendResult = { ok: true } | { ok: false; error: string };

/*
 * Sends the contact message through EmailJS. The private key is read inside the
 * call, never at module scope, and never reaches the browser.
 */
export async function sendContactEmail(input: ContactEmailInput): Promise<SendResult> {
  const privateKey = process.env["EMAILJS_PRIVATE_KEY"];

  if (!privateKey) {
    return { ok: false, error: "Email sending is not configured on the server yet." };
  }

  const response = await fetch(EMAILJS_SEND_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...buildEmailJsPayload(input), accessToken: privateKey }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    console.error(`EmailJS send failed [${response.status}]: ${body}`);
    return { ok: false, error: `EmailJS replied ${response.status}: ${body}` };
  }

  return { ok: true };
}
