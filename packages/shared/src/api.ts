// Shared API contract between apps/api, apps/mobile and apps/web.
// apps/api is the source of truth: route handlers are typed with these shapes so the compiler keeps
// both sides in agreement. All dates are ISO 8601 strings. Every error is an ApiError body.

import type { NumberState } from "./numbers.js";
import type { PlanCode } from "./plans.js";
import type { SpamLabel, VoicemailInsight } from "./ai.js";
import type { CallSettings, CallSettingsPatch } from "./callControls.js";
import type { MessageMediaDto } from "./media.js";
import type { SubscriptionAddOnCode } from "./addons.js";
import type { MissionId, MissionRewardKind } from "./missions.js";

export type Locale = "fr-CA" | "en-CA";
export type Direction = "inbound" | "outbound";

/** Body of every non-2xx response. `error` is a stable machine code, `message` is for logs/humans. */
export interface ApiError {
  error: string;
  message: string;
}

// ------------------------------------------------------------------------------------------- auth

/** Returned by POST /v1/auth/takatak/exchange, /v1/auth/refresh and /v1/auth/otp/verify. */
export interface AuthTokensResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: "Bearer";
  /** Seconds until the access token expires. */
  expiresIn: number;
  /** POST /v1/auth/otp/verify only: the « Vérifiez votre cellulaire » mission was just rewarded. */
  missionGranted?: MissionGrantedDto;
  /**
   * POST /v1/auth/otp/verify only: the user has no passkey yet. The client should immediately open
   * passkey registration (POST /v1/me/passkeys/register/options) — the session is fresh from the OTP
   * code, so it satisfies requireRecentAuth. Purchase-time flow: one SMS per customer lifetime.
   */
  passkeyEnrollmentRequired?: boolean;
}

/** POST /v1/auth/takatak/exchange (OAuth code + PKCE verifier; the API talks to TAKATAK). */
export interface TakatakExchangeRequest {
  code: string;
  codeVerifier: string;
  redirectUri: string;
  nonce?: string;
}

/** POST /v1/auth/refresh and POST /v1/auth/logout (204). */
export interface RefreshRequest {
  refreshToken: string;
}
export type LogoutRequest = RefreshRequest;

/** POST /v1/auth/otp/start → 202 OtpStartResponse. `phone` is Canada/US E.164. */
/** `call` reads the code aloud by phone (a landline or a number that cannot receive texts); default `sms`. */
export type OtpChannel = "sms" | "call";
export interface OtpStartRequest {
  phone: string;
  channel?: OtpChannel;
}
export interface OtpStartResponse {
  status: "pending";
}
/** POST /v1/auth/otp/verify → AuthTokensResponse. A wrong code answers 401. */
export interface OtpVerifyRequest {
  phone: string;
  code: string;
}

// ------------------------------------------------------------------------------------------ me

/** GET /v1/me */
/** Billing channel of a subscription. The native apps sell through the stores; the web keeps Stripe. */
export type BillingSource = "web" | "app_store" | "google_play" | "other";

export interface MeResponse {
  user: { id: string; globalUserId: string | null; locale: Locale; displayName: string | null };
  account: {
    id: string;
    kind: "consumer" | "business";
    plan: PlanCode;
    status: string;
    /** Live subscription add-ons ("no_ads" = Sans pub). Absent on older API versions. */
    addOns?: SubscriptionAddOnCode[];
    /** Prepaid international credit, CAD cents. Absent on older API versions. */
    intlCreditCents?: number;
    /**
     * Where the live paid plan is billed: "web" (Stripe, mimt.ca / app.mimt.ca), "app_store", "google_play", or
     * "other" (referral month, TAKATAK). null on the free plan. Absent on older API versions.
     */
    planSource?: BillingSource | null;
    /** Same, for the "Sans pub" add-on. */
    addOnSource?: BillingSource | null;
  };
  numbers: Array<{ id: string; e164: string; state: NumberState }>;
  e911: { addressRegistered: boolean; noticeAccepted: boolean; noticeVersion: string };
  /** `messages`: texts sent AND received this month (both count in the plan). */
  usage: {
    outboundMinutes: number;
    inboundMinutes: number;
    messages: number;
    periodStart: string;
    /** App-to-app minutes used this month (the free plan's own pool). */
    onNetMinutes?: number;
    /** Extra minutes of this month on top of the plan (Missions MIMT, rewarded ads, 250-minute packs). */
    bonusOutboundMinutes?: number;
    bonusOnNetMinutes?: number;
    /** Extra texts of this month on top of the plan (MIMT Points rewards). */
    bonusMessages?: number;
    /** Outgoing MMS, already counted in messages. Missing on older servers. */
    mmsOut?: number;
    /** Effective monthly caps for this account, already including bonuses. null shares outbound minutes. */
    limits?: {
      outboundMinutes: number;
      inboundMinutes: number;
      onNetMinutes: number | null;
      messages: number;
      mmsOut: number;
    };
  };
  /** Forwarding, do not disturb and blocked-call handling (callControls.ts). */
  callSettings?: CallSettings;
}

/** PATCH /v1/me */
export interface UpdateMeRequest extends CallSettingsPatch {
  locale?: Locale;
  displayName?: string | null;
}
export interface UpdateMeResponse {
  id: string;
  locale: Locale;
  displayName: string | null;
  callSettings?: CallSettings;
}

/** DELETE /v1/me → 202 */
export interface DeleteMeResponse {
  status: "pending_deletion";
  /** Personal data is deleted for good at this date (30 days). Web subscriptions are cancelled at once. */
  deletionScheduledAt: string;
  /** An App Store / Google Play subscription is still live: the customer must cancel it in the store. */
  storeSubscriptionActive?: boolean;
}

/** GET /v1/me/export (Law 25 portability). Sections are documented in apps/api/src/routes/me.ts. */
export interface MeExportResponse {
  exportedAt: string;
  format: "mimt-export-v1";
  [section: string]: unknown;
}

/** Consents a user can give or withdraw through POST /v1/consents. */
export const USER_CONSENT_KINDS = [
  "casl_marketing",
  "ads_personalised",
  "call_recording_notice",
  "privacy_policy",
  "terms",
  /** Law 25: processing of voicemails/SMS by the AI provider (Anthropic, outside Quebec). See ai.ts. */
  "ai_processing",
] as const;
/** Consents recorded by the resale order flow (contract summary, consumer codes, credit check). */
export const ORDER_CONSENT_KINDS = ["contract_summary", "wireless_code", "internet_code", "credit_check"] as const;
export type UserConsentKind = (typeof USER_CONSENT_KINDS)[number];
export type ConsentKind = UserConsentKind | (typeof ORDER_CONSENT_KINDS)[number];

/** POST /v1/consents → 201 ConsentResponse */
export interface ConsentRequest {
  kind: UserConsentKind;
  granted: boolean;
  version: string;
  /** Where the consent was given ("mobile", "web"…). Defaults to "app". */
  source?: string;
}
export interface ConsentResponse {
  id: string;
  kind: ConsentKind;
  granted: boolean;
  version: string;
  at: string;
}

/** GET /v1/consents — only this authenticated user's latest choice per user-consent kind.
 * The audit history, IP addresses and other users' consents are never returned.
 */
export interface ConsentsResponse {
  consents: ConsentResponse[];
}

// ------------------------------------------------------------------------------------------ 9-1-1

/** PUT /v1/e911/address body. */
export interface E911Address {
  /** Defaults to the user's display name. */
  customerName?: string;
  street: string;
  unit?: string;
  city: string;
  /** Two-letter province or territory code (QC, ON…). */
  province: string;
  /** "H2X 1Y4" (the API normalises spacing and case). */
  postalCode: string;
  country: "CA";
}

/** GET /v1/e911/address (404 when none) and PUT /v1/e911/address. */
export interface E911AddressResponse {
  id: string;
  street: string;
  unit: string | null;
  city: string;
  province: string;
  postalCode: string;
  country: "CA";
  validated: boolean;
  providerRegistered: boolean;
}

export interface E911NoticeText {
  title: string;
  paragraphs: string[];
  acknowledgement: string;
}

/** GET /v1/e911/notice?locale=fr-CA|en-CA. Both languages are always returned, French first. */
export interface E911NoticeResponse {
  version: string;
  /** The language the app should show. */
  locale: Locale;
  reviewStatus: string;
  fr: E911NoticeText;
  en: E911NoticeText;
}

/** POST /v1/e911/acknowledge → 201. The app version is read from the X-App-Version header. */
export interface E911AckRequest {
  noticeVersion: string;
}
export interface E911AckResponse {
  noticeVersion: string;
  acceptedAt: string;
}

// ------------------------------------------------------------------------------------------ numbers

export interface AvailableNumber {
  e164: string;
  locality: string | null;
  region: string | null;
}

/** GET /v1/numbers/available?areaCode=514 */
export interface AvailableNumbersResponse {
  /** The area code actually searched (falls back through Quebec codes when none is given). */
  areaCode: string | null;
  numbers: AvailableNumber[];
}

/** POST /v1/numbers/claim → 201 ClaimNumberResponse */
export interface ClaimNumberRequest {
  e164: string;
}
export interface ClaimNumberResponse {
  id: string;
  e164: string;
  state: NumberState;
  /** The « Obtenez votre numéro » mission was just rewarded (first number on a paid plan). */
  missionGranted?: MissionGrantedDto;
}

/**
 * POST /v1/numbers/provision/resume — purchase-time auth flow.
 * After Stripe is paid, provisioning is deferred until the owner verifies their phone (SMS OTP) and
 * enrolls a passkey. The client holds the checkout-resume token (the hold token from the picker) and
 * calls this endpoint after completing verification. Answers 428 `phone_verification_required` while
 * the phone is unverified.
 */
export interface ProvisionResumeRequest {
  holdId: string;
  /** The hold token from the number picker (the checkout-resume token). */
  holdToken: string;
}
export type ProvisionResumeStatus = "provisioned" | "skipped" | "failed" | "awaiting_verification";
export interface ProvisionResumeResponse {
  status: ProvisionResumeStatus;
  holdId: string;
}
/** 428 answer of POST /v1/numbers/provision/resume while the owner's phone is unverified. */
export interface PhoneVerificationRequiredResponse {
  code: "phone_verification_required";
  holdId: string;
  /** Pass back as `holdToken` when resuming after OTP verification + passkey enrollment. */
  resumeToken: string;
}

// ------------------------------------------------------------------------------------------ voice

export type VoicePlatform = "ios" | "android" | "web";

/** GET /v1/voice/token?platform=ios|android|web (platform selects the VoIP push credential). */
export interface VoiceTokenResponse {
  token: string;
  identity: string;
  expiresAt: string;
}

export interface CallRecord {
  id: string;
  direction: Direction;
  kind: "pstn" | "app" | "emergency";
  /** The other party (E.164, or "911"). */
  peer: string;
  /** Our MIMT number, or null for app-to-app and 9-1-1 calls without one. */
  ourNumber: string | null;
  status: string;
  startedAt: string;
  endedAt: string | null;
  durationS: number | null;
  /** Inbound call that was never answered. */
  missed: boolean;
  /** Set when the call looks like spam/fraud: the app shows « Spam probable ». Absent when the call looks fine. */
  spamLabel?: SpamLabel;
}

/** GET /v1/calls?cursor&limit (newest first). */
export interface CallsResponse {
  calls: CallRecord[];
  nextCursor: string | null;
}

// ------------------------------------------------------------------------------------------ messaging

/** POST /v1/messages → 201 MessageDto */
export interface SendMessageRequest {
  /** Our number. Omit it to text another MIMT user by handle (to = "@nom"): free, no number needed. */
  from?: string;
  to: string;
  body: string;
  /** https URLs, MMS plans only. */
  mediaUrls?: string[];
  /** Uploaded media (POST /v1/media/uploads, purpose "mms"), MMS plans only. body may be empty when set. */
  mediaIds?: string[];
}

export interface MessageDto {
  id: string;
  direction: Direction;
  ourNumber: string;
  peer: string;
  body: string;
  /** Twilio status: queued, sent, delivered, undelivered, failed, received… */
  status: string;
  segments: number;
  numMedia: number;
  createdAt: string;
  /** Attachments with short-lived signed URLs. Received MMS is shown on every plan, including free. */
  media?: MessageMediaDto[];
  /** Inbound messages only, when flagged: the app shows « Spam probable ». */
  spamLabel?: SpamLabel;
}

export interface ConversationDto {
  peer: string;
  ourNumber: string;
  lastMessageAt: string;
  lastMessage: { id: string; direction: Direction; preview: string };
}

/** GET /v1/conversations (most recent first). */
export interface ConversationsResponse {
  conversations: ConversationDto[];
}

/** GET /v1/conversations/:peer/messages?cursor&limit — NEWEST FIRST; nextCursor loads older ones. */
export interface MessagesResponse {
  /** Included only when the server filtered by this account line before pagination. */
  ourNumber?: string;
  messages: MessageDto[];
  nextCursor: string | null;
}

// ------------------------------------------------------------------------------------------ voicemail

export interface VoicemailDto {
  id: string;
  from: string | null;
  durationS: number | null;
  transcript: string | null;
  createdAt: string;
  listened: boolean;
  /**
   * Short-lived URL to GET the audio through the API (no Twilio credentials, no bearer token
   * needed). Null when no recording is available. Re-list to get a fresh one once it expires.
   */
  audioUrl: string | null;
  audioUrlExpiresAt: string | null;
  /** AI summary (Claude), present only when the user consented to "ai_processing" and it was produced. */
  ai?: VoicemailInsight;
}

/** GET /v1/voicemails (newest first). DELETE /v1/voicemails/:id → 204. */
export interface VoicemailsResponse {
  voicemails: VoicemailDto[];
}

// ------------------------------------------------------------------------------------------ billing

export type PaidPlanCode = Exclude<PlanCode, "free">;
export type AddOnCode = "extra_number" | "minutes_250" | "intl_credit" | SubscriptionAddOnCode;

/** POST /v1/billing/checkout: exactly one of plan or addon. */
export interface CheckoutRequest {
  plan?: PaidPlanCode;
  addon?: AddOnCode;
  interval?: "month" | "year";
  quantity?: number;
  /**
   * International credit amount, CAD cents. Free plan: at most FREE_PLAN_INTL_LIMITS.maxTopUpCents per
   * top-up; paid plans: up to 100 $.
   */
  amountCents?: number;
  /** Friend's referral code, redeemed on the first checkout (same rules as POST /v1/referrals/redeem). */
  referralCode?: string;
  /** Number picked in the live picker (POST /v1/public/numbers/holds): bought as soon as the payment clears. Plans only. */
  numberHold?: { id: string; token: string };
  /**
   * 7-day trial of Essentiel (plan "lock", monthly), when the server has TRIAL_ENABLED: card on file, tiny quota
   * (TRIAL_CAPS), one per account. Refused with 400 trial_unavailable otherwise.
   */
  trial?: boolean;
  /**
   * Affiliate link the visitor arrived with (?aff=CODE, kept by the app): first touch, recorded server-side before
   * the payment (docs/MIMT-AFFILIATES.md). Never blocks the checkout.
   */
  affiliate?: { code: string; touchedAt?: string };
}
export interface CheckoutResponse {
  /** Stripe Checkout URL to open in the browser. */
  checkoutUrl: string;
  sessionId: string;
}

/** GET /v1/billing/portal */
export interface BillingPortalResponse {
  portalUrl: string;
}

/** POST /v1/billing/iap/verify (StoreKit 2 JWS or Play purchase token). Plans and add-ons share the route. */
export interface IapVerifyRequest {
  platform: "ios" | "android";
  productId: string;
  transaction: string;
}
export interface IapVerifyResponse {
  /** Set for plan SKUs. */
  plan?: PlanCode;
  /** Set for add-on SKUs (ca.mimt.app.noads.*). */
  addon?: SubscriptionAddOnCode;
  status: "active" | "canceled";
  currentPeriodEnd: string | null;
}

// ------------------------------------------------------------------------------------------ referrals

export type ReferralStatus = "pending" | "rewarded" | "rejected";
/** Why a referral earned nothing. */
export type ReferralRejectReason = "same_device" | "same_payment";

export interface ReferralDto {
  id: string;
  status: ReferralStatus;
  rejectReason: ReferralRejectReason | null;
  createdAt: string;
  rewardedAt: string | null;
}

/** GET /v1/referrals: my code (created on first call), the friends I invited, and who invited me. */
export interface ReferralsResponse {
  code: string;
  /** https://mimt.ca/invitation/CODE (the app builds the share text). */
  shareUrl: string;
  /** What both people get once the friend's first paid month is paid. */
  reward: { months: number; plan: PlanCode };
  referrals: ReferralDto[];
  /** The referral that brought me in, if any. */
  referredBy: ReferralDto | null;
}

/** POST /v1/referrals/redeem → 201. Only before the first paid plan, within 30 days of signup. */
export interface RedeemReferralRequest {
  code: string;
  /** Attested device key (same format as POST /v1/devices/attest) for the same-device check. */
  deviceKey?: string;
}
export type RedeemReferralResponse = ReferralDto;

// ------------------------------------------------------------------------------------------ rates

/** GET /v1/rates?to=+E164 — what one minute to this number costs, before dialling. */
export interface RateResponse {
  /** Normalised E.164 (or "911"). */
  to: string;
  /** "domestic": Canada/US, counts against plan minutes. "emergency": 9-1-1, always free and allowed. */
  kind: "domestic" | "international" | "emergency";
  country: { fr: string; en: string } | null;
  /** CAD cents per started minute from the international credit; 0 for domestic and 9-1-1. */
  centsPerMinute: number;
  currency: "CAD";
  /** Can this account call it now (plan, destination list, credit)? */
  allowed: boolean;
  /** Stable code when not allowed: intl_not_allowed, intl_no_credit, destination_blocked, premium_rate_blocked. */
  reason: string | null;
  intlCreditCents: number;
  /** Whole minutes the current credit buys at this rate (international only, else null). */
  minutesAvailable: number | null;
  /** True while the rate table is not confirmed by the owner: the app shows « tarif indicatif ». */
  placeholder: boolean;
}

// ------------------------------------------------------------------------------------------ rewards

/** POST /v1/rewards/claim — credits minutes only after AdMob's signed callback has arrived. */
export interface RewardClaimRequest {
  kind: "rewarded_ad_10min";
  adUnitId: string;
}
export interface RewardClaimResponse {
  creditedMinutes: number;
}

// ------------------------------------------------------------------------------------------ missions

/** Where mission minutes go: paid plans' outbound minutes, or the free plan's app-to-app (on-net) minutes. */
export type MissionBucket = "outbound" | "on_net";

/**
 * A mission reward the server just recorded. "granted": minutes added to the current month (`period`).
 * "pending": the free tier's monthly budget is reached; the minutes are reserved and added on a later month.
 */
export interface MissionGrantedDto {
  id: MissionId;
  /** MIMT Points credited for the mission (0 for missions whose reward is a month). */
  points: number;
  /** Bonus minutes (missions granted before points, 2026-10-28); 0 for every new grant. */
  minutes: number;
  bucket: MissionBucket | null;
  status: "granted" | "pending";
  /** "YYYY-MM" (UTC) the minutes were added to; null while pending or for a reward without minutes. */
  period: string | null;
}

export interface MissionDto {
  id: MissionId;
  /** todo: not done yet; pending: done, minutes reserved (free-tier budget); done: rewarded. */
  status: "todo" | "pending" | "done";
  rewardKind: MissionRewardKind;
  /** MIMT Points of the mission (0 for the referral and yearly missions). */
  points: number;
  /** Bonus minutes this account received for it before missions switched to points (else 0). */
  minutes: number;
  needsPurchase: boolean;
  grantedAt: string | null;
}

/** GET /v1/missions */
export interface MissionsResponse {
  /** false when the MISSIONS kill switch is off: nothing new is granted. */
  enabled: boolean;
  missions: MissionDto[];
  /** MIMT Points earned from missions, all time (≤ capPoints). */
  totalPoints: number;
  capPoints: number;
  /** Bonus minutes earned from missions before they switched to points (legacy, ≤ capMinutes). */
  totalMinutes: number;
  capMinutes: number;
  /** Bucket new minutes go to for this account's plan. */
  bucket: MissionBucket;
  /** Current usage month ("YYYY-MM", UTC): minutes are added to it and do not carry over. */
  period: string;
}

// ------------------------------------------------------------------------------------------ push

/**
 * Which push service issued a device token. fcm = Google (Android with Google services), apns = Apple,
 * hms = Huawei Push Kit (AppGallery builds), adm = Amazon Device Messaging (Fire tablets).
 */
export type PushProvider = "fcm" | "apns" | "hms" | "adm";
export const PUSH_PROVIDERS = ["fcm", "apns", "hms", "adm"] as const satisfies readonly PushProvider[];

/** The provider an older client (no `provider` field) means: ios → apns, android → fcm. */
export function defaultPushProvider(platform: "ios" | "android"): PushProvider {
  return platform === "ios" ? "apns" : "fcm";
}

/**
 * POST /v1/push/register → 204. Native device token. `provider` is optional: absent = apns (ios) or fcm (android),
 * so builds that predate it keep working. ios only accepts apns; android accepts fcm, hms or adm.
 */
export interface PushRegisterRequest {
  token: string;
  platform: "ios" | "android";
  kind: "messages";
  provider?: PushProvider;
}
