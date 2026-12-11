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
  it("folds long Unicode subjects into legal RFC 2047 words without splitting UTF-8", () => {
    const subject = "Nouveau message vocal / New voicemail · " + "Élodie 🎵 ".repeat(24);
    const wire = formatSmtpMessage(options.from, { to: "client@example.ca", subject, text: "Bonjour" });
    const lines = wire.split("\r\n");
    const start = lines.findIndex((line) => line.startsWith("Subject: "));
    expect(start).toBeGreaterThanOrEqual(0);
    const folded = [lines[start]!, ...lines.slice(start + 1).filter((line) => line.startsWith(" =?UTF-8?B?"))];
    expect(folded.length).toBeGreaterThan(2);
    const decoded = folded.map((line) => {
      expect(line.length).toBeLessThanOrEqual(78);
      const word = line.replace(/^Subject: |^ /, "");
      expect(word.length).toBeLessThanOrEqual(75);
      expect(word).toMatch(/^=\?UTF-8\?B\?[A-Za-z0-9+/=]+\?=$/);
      return Buffer.from(word.slice(10, -2), "base64").toString("utf8");
    }).join("");
    expect(decoded).toBe(subject);
    expect(() => formatSmtpMessage(options.from, { to: "client@example.ca", subject: "Sujet\r\nBcc: x@example.ca", text: "Texte" })).toThrow(/invalid_subject_header/);
  });

});
