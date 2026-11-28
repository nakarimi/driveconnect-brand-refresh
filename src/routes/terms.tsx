import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/site";
import { LegalPage } from "@/components/legal-doc";
import { legal } from "@/content/legal";

export const Route = createFileRoute("/terms")({
  head: () => meta("Terms of Service and Acceptable Use Policy", "The rules for using the DriverConnect app: eligibility, roles, acceptable use, safety and liability."),
  component: () => <LegalPage doc={legal.terms} />,
});
