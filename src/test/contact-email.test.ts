import { describe, expect, it } from "vitest";
import {
  CONTACT_RECIPIENT_EMAIL,
  buildEmailJsPayload,
} from "@/lib/contact-email";

const input = {
  name: "Nasser Karimi",
  email: "nasser@example.ie",
  role: "Learner",
  message: "Can you help me find an instructor in Dublin 12?",
};

describe("contact email payload", () => {
  it("sends through the service and template Nasser chose", () => {
    const payload = buildEmailJsPayload(input);
    expect(payload.service_id).toBe("service_5mx8rc8");
    expect(payload.template_id).toBe("template_wjk5waq");
  });

  it("delivers to Nasser's inbox", () => {
    expect(CONTACT_RECIPIENT_EMAIL).toBe("nak.73406@gmail.com");
    expect(buildEmailJsPayload(input).template_params.to_email).toBe(
      "nak.73406@gmail.com",
    );
  });

  it("carries the visitor's own details so the reply can go back to them", () => {
    const params = buildEmailJsPayload(input).template_params;
    expect(params.name).toBe("Nasser Karimi");
    expect(params.reply_to).toBe("nasser@example.ie");
    expect(params.role).toBe("Learner");
    expect(params.message).toBe("Can you help me find an instructor in Dublin 12?");
  });

  it("never lets a visitor redirect the message to another inbox", () => {
    const payload = buildEmailJsPayload({ ...input, email: "attacker@example.com" });
    expect(payload.template_params.to_email).toBe("nak.73406@gmail.com");
  });
});
