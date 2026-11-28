import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/site";
import { LegalPage } from "@/components/legal-doc";
import { legal } from "@/content/legal";

const ids = ["s-10", "s-11", "s-12"];
const doc = { title: "Your GDPR rights", sections: legal.privacy.sections.filter((s) => ids.includes(s.id)) };

export const Route = createFileRoute("/gdpr")({
  head: () => meta("Your GDPR rights", "Your data rights with DriverConnect: access, erasure, account deletion and complaints to the Data Protection Commission."),
  component: () => <LegalPage doc={doc} intro="Taken from our full Privacy policy." />,
});
