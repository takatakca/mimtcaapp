import { describe, expect, it, vi } from "vitest";
import { formatSmtpMessage, mailbox, SmtpEmailSender, type SmtpOptions } from "../src/services/smtp.js";

const options: SmtpOptions = {
  host: "smtp.example.test",
  port: 587,
  secure: false,
  user: "mimt",
  password: "secret",
  from: "MIMT <messagerie@mimt.ca>",
};

describe("SMTP email", () => {
  it("extracts envelope addresses and rejects header injection", () => {
    expect(mailbox("MIMT <messagerie@mimt.ca>")).toBe("messagerie@mimt.ca");
    expect(mailbox("client@example.ca")).toBe("client@example.ca");
    expect(() => mailbox("client@example.ca\r\nBcc: x@example.ca")).toThrow(/invalid_address_header/);
    expect(() => mailbox("not-an-email")).toThrow(/invalid_email_address/);
  });

  it("formats a UTF-8 text message without exposing credentials", () => {
    const wire = formatSmtpMessage(options.from, {
      to: "client@example.ca",
      subject: "Nouveau message vocal · Élodie",
      text: "Bonjour — message privé.",
    });
    expect(wire).toContain("From: MIMT <messagerie@mimt.ca>");
    expect(wire).toContain("To: client@example.ca");
    expect(wire).toContain("Subject: =?UTF-8?B?");
    expect(wire).toContain("Content-Transfer-Encoding: base64");
    expect(wire).not.toContain(options.password);
    expect(wire).not.toContain("Bonjour — message privé.");
  });

  it("delegates to SMTP transport with no HTTP provider", async () => {
    const sendImpl = vi.fn(async () => {});
    const sender = new SmtpEmailSender(options, sendImpl);
    await sender.send({ to: "client@example.ca", subject: "Sujet", text: "Texte" });
    expect(sendImpl).toHaveBeenCalledOnce();
    expect(sendImpl).toHaveBeenCalledWith(options, { to: "client@example.ca", subject: "Sujet", text: "Texte" });
  });
});
