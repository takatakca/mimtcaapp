import net, { type Socket } from "node:net";
import tls, { type TLSSocket } from "node:tls";

export interface SmtpOptions {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  password: string;
  from: string;
  timeoutMs?: number;
}

export interface SmtpMessage {
  to: string;
  subject: string;
  text: string;
}

type WireSocket = Socket | TLSSocket;

const header = (value: string, name: string) => {
  if (/[\r\n]/.test(value)) throw new Error(`invalid_${name}_header`);
  return value;
};

export function mailbox(value: string): string {
  header(value, "address");
  const angle = /<([^<>]+)>/.exec(value);
  const address = (angle?.[1] ?? value).trim();
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(address)) throw new Error("invalid_email_address");
  return address;
}

/** Fold RFC 2047 encoded-words at code-point boundaries (max 75 chars each). */
const encodedHeader = (value: string): string => {
  if (/^[\x20-\x7e]*$/.test(value)) return value;
  const words: string[] = [];
  let chunk = "";
  let bytes = 0;
  for (const char of value) {
    const size = Buffer.byteLength(char, "utf8");
    // The first word also needs room for the 9-character "Subject: " prefix.
    const maxBytes = words.length === 0 ? 39 : 45;
    if (chunk && bytes + size > maxBytes) {
      words.push("=?UTF-8?B?" + Buffer.from(chunk, "utf8").toString("base64") + "?=");
      chunk = char;
      bytes = size;
    } else {
      chunk += char;
      bytes += size;
    }
  }
  if (chunk) words.push("=?UTF-8?B?" + Buffer.from(chunk, "utf8").toString("base64") + "?=");
  return words.join("\r\n ");
};

export function formatSmtpMessage(from: string, message: SmtpMessage): string {
  const fromHeader = header(from, "from");
  const to = mailbox(message.to);
  mailbox(from);
  const subject = encodedHeader(header(message.subject, "subject"));
  const body = Buffer.from(message.text, "utf8").toString("base64").match(/.{1,76}/g)?.join("\r\n") ?? "";
  return [
    `From: ${fromHeader}`,
    `To: ${to}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    body,
  ].join("\r\n");
}

type Response = { code: number; lines: string[] };

function readResponse(socket: WireSocket, timeoutMs: number): Promise<Response> {
  return new Promise((resolve, reject) => {
    let buffer = "";
    const lines: string[] = [];
    let code: string | null = null;
    const timer = setTimeout(() => finish(new Error("smtp_timeout")), timeoutMs);

    const cleanup = () => {
      clearTimeout(timer);
      socket.off("data", onData);
      socket.off("error", onError);
      socket.off("close", onClose);
    };
    const finish = (error?: Error, response?: Response) => {
      cleanup();
      if (error) reject(error);
      else resolve(response!);
    };
    const onError = (error: Error) => finish(error);
    const onClose = () => finish(new Error("smtp_connection_closed"));
    const onData = (chunk: Buffer | string) => {
      buffer += chunk.toString();
      const complete = buffer.split("\r\n");
      buffer = complete.pop() ?? "";
      for (const line of complete) {
        lines.push(line);
        const match = /^(\d{3})([ -])/.exec(line);
        if (!match) continue;
        code ??= match[1]!;
        if (match[1] === code && match[2] === " ") {
          finish(undefined, { code: Number(code), lines });
          return;
        }
      }
    };

    socket.on("data", onData);
    socket.once("error", onError);
    socket.once("close", onClose);
  });
}

function expectCode(response: Response, allowed: number[], stage: string): Response {
  if (!allowed.includes(response.code)) throw new Error(`smtp_${stage}_${response.code}`);
  return response;
}

async function command(socket: WireSocket, line: string, allowed: number[], stage: string, timeoutMs: number) {
  const response = readResponse(socket, timeoutMs);
  socket.write(line + "\r\n");
  return expectCode(await response, allowed, stage);
}

function waitReady(socket: WireSocket, event: "connect" | "secureConnect", timeoutMs: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => finish(new Error("smtp_connect_timeout")), timeoutMs);
    const cleanup = () => {
      clearTimeout(timer);
      socket.off(event, onReady);
      socket.off("error", onError);
    };
    const finish = (error?: Error) => {
      cleanup();
      if (error) reject(error);
      else resolve();
    };
    const onReady = () => finish();
    const onError = (error: Error) => finish(error);
    socket.once(event, onReady);
    socket.once("error", onError);
  });
}

async function authenticate(socket: WireSocket, ehlo: Response, options: SmtpOptions, timeoutMs: number) {
  const caps = ehlo.lines.join("\n").toUpperCase();
  if (/\bAUTH(?:=|\s)[^\r\n]*\bPLAIN\b/i.test(caps)) {
    const payload = Buffer.from(`\0${options.user}\0${options.password}`, "utf8").toString("base64");
    await command(socket, `AUTH PLAIN ${payload}`, [235], "auth", timeoutMs);
    return;
  }
  if (/\bAUTH(?:=|\s)[^\r\n]*\bLOGIN\b/i.test(caps)) {
    await command(socket, "AUTH LOGIN", [334], "auth_login", timeoutMs);
    await command(socket, Buffer.from(options.user, "utf8").toString("base64"), [334], "auth_user", timeoutMs);
    await command(socket, Buffer.from(options.password, "utf8").toString("base64"), [235], "auth_password", timeoutMs);
    return;
  }
  throw new Error("smtp_auth_not_supported");
}

export async function sendSmtpMail(options: SmtpOptions, message: SmtpMessage): Promise<void> {
  const timeoutMs = options.timeoutMs ?? 10_000;
  mailbox(options.from);
  mailbox(message.to);
  if (!options.host || /[\s/:]/.test(options.host)) throw new Error("invalid_smtp_host");
  if (!Number.isInteger(options.port) || options.port < 1 || options.port > 65535) throw new Error("invalid_smtp_port");

  let socket: WireSocket;
  let greeting: Promise<Response>;
  if (options.secure) {
    const secureSocket = tls.connect({ host: options.host, port: options.port, servername: options.host, minVersion: "TLSv1.2" });
    socket = secureSocket;
    greeting = readResponse(socket, timeoutMs);
    await waitReady(socket, "secureConnect", timeoutMs);
  } else {
    const plain = net.createConnection({ host: options.host, port: options.port });
    socket = plain;
    greeting = readResponse(socket, timeoutMs);
    await waitReady(socket, "connect", timeoutMs);
  }

  try {
    expectCode(await greeting, [220], "greeting");
    let ehlo = await command(socket, "EHLO api.mimt.ca", [250], "ehlo", timeoutMs);

    if (!options.secure) {
      if (!ehlo.lines.some((line) => /\bSTARTTLS\b/i.test(line))) throw new Error("smtp_starttls_required");
      await command(socket, "STARTTLS", [220], "starttls", timeoutMs);
      const upgraded = tls.connect({ socket: socket as Socket, servername: options.host, minVersion: "TLSv1.2" });
      await waitReady(upgraded, "secureConnect", timeoutMs);
      socket = upgraded;
      ehlo = await command(socket, "EHLO api.mimt.ca", [250], "ehlo_tls", timeoutMs);
    }

    await authenticate(socket, ehlo, options, timeoutMs);
    await command(socket, `MAIL FROM:<${mailbox(options.from)}>`, [250], "mail_from", timeoutMs);
    await command(socket, `RCPT TO:<${mailbox(message.to)}>`, [250, 251], "rcpt_to", timeoutMs);
    await command(socket, "DATA", [354], "data", timeoutMs);

    const accepted = readResponse(socket, timeoutMs);
    socket.write(formatSmtpMessage(options.from, message) + "\r\n.\r\n");
    expectCode(await accepted, [250], "accepted");

    try {
      await command(socket, "QUIT", [221], "quit", timeoutMs);
    } catch {
      // Delivery is already accepted; QUIT failure must not enqueue a duplicate retry.
    }
  } finally {
    socket.end();
    socket.destroy();
  }
}

export class SmtpEmailSender {
  constructor(
    private readonly options: SmtpOptions,
    private readonly sendImpl: typeof sendSmtpMail = sendSmtpMail,
  ) {}

  send(message: SmtpMessage): Promise<void> {
    return this.sendImpl(this.options, message);
  }
}
