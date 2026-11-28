import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/site";
import { LegalPage } from "@/components/legal-doc";
import { legal } from "@/content/legal";

export const Route = createFileRoute("/disclaimer")({
  head: () => meta("Legal disclaimer and safety notice", "What DriverConnect does and does not verify, and how to stay safe when meeting people through the app."),
  component: () => <LegalPage doc={legal.disclaimer} />,
});
