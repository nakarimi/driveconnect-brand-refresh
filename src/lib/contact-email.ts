/*
 * EmailJS settings for the contact form.
 *
 * The public key is publishable, so it lives here in the open. The private key
 * never appears in this file: it is read from a project secret inside
 * src/lib/contact-email.server.ts, which the browser bundle cannot import.
 */
export const EMAILJS_PUBLIC_KEY = "0yp7_i6ajoOz93wUe";
export const EMAILJS_SERVICE_ID = "service_5mx8rc8";
export const EMAILJS_TEMPLATE_ID = "template_wjk5waq";

// Fixed server-side so a visitor can never point the message at their own inbox.
export const CONTACT_RECIPIENT_EMAIL = "nak.73406@gmail.com";

export type ContactEmailInput = {
  name: string;
  email: string;
  role: string;
  message: string;
};

/*
 * The template's exact variable names were never confirmed, so the payload
 * carries each value under every name a contact template is likely to use.
 * EmailJS silently ignores parameters the template does not reference.
 */
export function buildEmailJsPayload(input: ContactEmailInput) {
  return {
    service_id: EMAILJS_SERVICE_ID,
    template_id: EMAILJS_TEMPLATE_ID,
    user_id: EMAILJS_PUBLIC_KEY,
    template_params: {
      to_email: CONTACT_RECIPIENT_EMAIL,
      subject: `DriverConnect contact message from ${input.name}`,
      name: input.name,
      from_name: input.name,
      email: input.email,
      reply_to: input.email,
      from_email: input.email,
      role: input.role,
      message: input.message,
    },
  };
}
