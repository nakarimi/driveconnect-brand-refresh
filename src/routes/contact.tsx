import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PageHero, Section, meta } from "@/components/site";
import { CONTACT_ROLES } from "@/lib/contact-validation";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact", "Get in touch with DriverConnect support."),
  component: ContactPage,
});

const field = "w-full rounded-[18px] border bg-card px-4 py-3 text-foreground";

function ContactPage() {
  const [f, setF] = useState({
    name: "",
    email: "",
    role: "Learner",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">(
    "idle",
  );
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("saving");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Please check the form and try again.");
        setStatus("failed");
        return;
      }
      setStatus("saved");
      setF({ name: "", email: "", role: "Learner", message: "", website: "" });
    } catch {
      setError("Please check the form and try again.");
      setStatus("failed");
    }
  };

  if (status === "saved") {
    return (
      <>
        <PageHero
          eyebrow="Contact"
          title="Message received"
          body="Your message is saved and we'll reply by email as soon as we can — this is not a 24-hour safety service."
        />
        <Section warm>
          <div className="max-w-xl rounded-[22px] border bg-card p-6">
            <p className="text-muted-foreground">
              Need to reach us another way? Email{" "}
              <a
                href="mailto:support@driverconnectapp.com"
                className="font-semibold text-primary"
              >
                support@driverconnectapp.com
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="btn-primary mt-5"
            >
              Send another message
            </button>
          </div>
        </Section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch"
        body="Send us a message and we'll reply by email as soon as we can — this is not a 24-hour safety service."
      />
      <Section warm>
        <form onSubmit={submit} className="grid max-w-xl gap-4">
          <input
            required
            placeholder="Name"
            className={field}
            value={f.name}
            onChange={(e) => setF({ ...f, name: e.target.value })}
          />
          <input
            required
            type="email"
            placeholder="Email"
            className={field}
            value={f.email}
            onChange={(e) => setF({ ...f, email: e.target.value })}
          />
          <select
            className={field}
            value={f.role}
            onChange={(e) => setF({ ...f, role: e.target.value })}
          >
            {CONTACT_ROLES.map((role) => (
              <option key={role}>{role}</option>
            ))}
          </select>
          <textarea
            required
            rows={5}
            maxLength={2000}
            placeholder="Message"
            className={field}
            value={f.message}
            onChange={(e) => setF({ ...f, message: e.target.value })}
          />
          <input
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            value={f.website}
            onChange={(e) => setF({ ...f, website: e.target.value })}
          />
          {status === "failed" && (
            <p className="text-sm font-semibold text-primary">{error}</p>
          )}
          <button
            type="submit"
            disabled={status === "saving"}
            className="btn-primary justify-self-start disabled:opacity-60"
          >
            {status === "saving" ? "Sending…" : "Send message"}
          </button>
        </form>
        <p className="mt-6 max-w-xl text-sm text-muted-foreground">
          Prefer email? Write to{" "}
          <a
            href="mailto:support@driverconnectapp.com"
            className="font-semibold text-primary"
          >
            support@driverconnectapp.com
          </a>
          .
        </p>
      </Section>
    </>
  );
}
