import { describe, expect, it } from "vitest";
import { contactSchema, MESSAGE_MAX } from "@/lib/contact-validation";

const valid = {
  name: "Nasser Karimi",
  email: "nasser@example.ie",
  role: "Learner",
  message: "Can you help me find an instructor in Dublin 12?",
};

describe("contact form validation", () => {
  it("accepts a complete message from a real visitor", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(
      false,
    );
  });

  it("rejects an empty name or empty message", () => {
    expect(contactSchema.safeParse({ ...valid, name: "   " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "   " }).success).toBe(
      false,
    );
  });

  it("rejects a message longer than the limit", () => {
    expect(
      contactSchema.safeParse({ ...valid, message: "a".repeat(MESSAGE_MAX + 1) })
        .success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({ ...valid, message: "a".repeat(MESSAGE_MAX) })
        .success,
    ).toBe(true);
  });

  it("rejects an unknown role", () => {
    expect(contactSchema.safeParse({ ...valid, role: "Admin" }).success).toBe(
      false,
    );
  });

  it("treats a filled honeypot field as a bot submission", () => {
    expect(contactSchema.safeParse({ ...valid, website: "http://spam" }).success).toBe(
      false,
    );
    expect(contactSchema.safeParse({ ...valid, website: "" }).success).toBe(true);
  });
});
