import { createFileRoute } from "@tanstack/react-router";
import { contactSchema } from "@/lib/contact-validation";
import { sendContactEmail } from "@/lib/contact-email.server";

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json().catch(() => null);
        const parsed = contactSchema.safeParse(body);

        if (!parsed.success) {
          return Response.json(
            { ok: false, error: "Please check the form and try again." },
            { status: 400 },
          );
        }

        // Honeypot filled in: a bot. Pretend it worked and store nothing.
        if (parsed.data.website) {
          return Response.json({ ok: true });
        }

        const { name, email, role, message } = parsed.data;
        const { supabaseAdmin } = await import(
          "@/integrations/supabase/client.server"
        );
        const { error } = await supabaseAdmin
          .from("contact_submissions")
          .insert({ name, email, role, message });

        if (error) {
          console.error("contact submission not saved:", error.message);
          return Response.json(
            {
              ok: false,
              error:
                "We could not save your message. Please email support@driverconnectapp.com.",
            },
            { status: 500 },
          );
        }

        /*
         * The message is already saved, so a failed send must not lose it: log
         * the reason and still tell the visitor their message got through.
         */
        const sent = await sendContactEmail({ name, email, role, message });
        if (!sent.ok) {
          console.error("contact message saved but not emailed:", sent.error);
        }

        return Response.json({ ok: true });
      },
    },
  },
});
