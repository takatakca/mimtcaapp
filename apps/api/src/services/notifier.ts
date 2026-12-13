import type { FastifyBaseLogger } from "fastify";

export type NotificationTemplate =
  | "number_inactivity_warning"
  | "number_quarantined"
  | "spend_guard_triggered"
  /** Generic new voicemail alert. Empty payload, independent of transcription or AI. */
  | "voicemail_received"
  /** A caller left a message with the AI receptionist. */
  | "ai_receptionist_message"
  /** data.months, data.plan: a referral earned a free month. */
  | "referral_reward"
  /** data.from: number or @handle of the sender. Never the text itself. */
  | "message_received"
  /** The app is ringing. data.from: @handle or E.164 only. Never a user id or message text. */
  | "incoming_call"
  /** « Nouvelle connexion à votre compte MIMT ». data.device: coarse label ("Chrome · Windows") only. */
  | "new_sign_in"
  /** « Google Agenda » stopped (token revoked or expired): reconnect in Compte › Intégrations. Sent once per break. */
  | "calendar_reconnect"
  /**
   * « MIMT Connect » consent receipt: the person granted, changed or withdrew a partner's access. data.partner: the
   * partner's display name; data.action: granted | upgraded | scope_revoked | revoked. Never scopes' data or ids.
   */
  | "partner_consent_receipt";

/** Push/email delivery. A placeholder is NOT delivery; never log notification payloads. */
export interface Notifier {
  notify(userId: string, template: NotificationTemplate, data: Record<string, unknown>): Promise<void>;
}

export class LogNotifier implements Notifier {
  constructor(private readonly log: Pick<FastifyBaseLogger, "info">) {}
  async notify(_userId: string, template: NotificationTemplate, _data: Record<string, unknown>) {
    // Voicemail summaries, caller numbers, AI content and customer identifiers must
    // never appear in logs, even when delivery has not yet been configured.
    this.log.info({ template, delivered: false }, "notification not delivered: push provider not configured");
  }
}
