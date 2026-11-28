import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/site";
import { LegalPage } from "@/components/legal-doc";
import { legal } from "@/content/legal";

export const Route = createFileRoute("/privacy")({
  head: () => meta("Privacy policy", "How DriverConnect collects, uses, stores and protects your personal data under GDPR."),
  component: () => <LegalPage doc={legal.privacy} />,
});
