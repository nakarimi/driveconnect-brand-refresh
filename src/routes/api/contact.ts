import { createFileRoute } from "@tanstack/react-router";
import { contactSchema } from "@/lib/contact-validation";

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

        return Response.json({ ok: true });
      },
    },
  },
});
