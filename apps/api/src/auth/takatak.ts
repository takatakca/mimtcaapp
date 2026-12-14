import { createRemoteJWKSet, customFetch, jwtVerify, type JWTPayload, type JWTVerifyGetKey } from "jose";
import type { Config } from "../config.js";
import { HttpError, notConfigured, unauthorized } from "../lib/errors.js";
import type { Repository } from "../repo/types.js";

const ALGORITHMS = ["ES256", "EdDSA", "RS256"];
const HANDOFF_AUDIENCE = "mimt";
const HANDOFF_MAX_TTL_S = 60;
const CLOCK_SKEW_S = 5;

export interface TakatakIdentity {
  globalUserId: string;
  email: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  phone: string | null;
  name: string | null;
  locale: string | null;
  workspaceId: string | null;
  businessId: string | null;
}

export interface TakatakClient {
  exchangeCode(input: { code: string; codeVerifier: string; redirectUri: string; nonce?: string }): Promise<TakatakIdentity>;
  /** Verifies a server-to-server handoff JWT and consumes its jti. */
  verifyHandoffToken(token: string): Promise<JWTPayload & { sub: string; jti: string; exp: number }>;
}

interface Discovery {
  issuer: string;
  token_endpoint: string;
  jwks_uri: string;
}

const str = (v: unknown) => (typeof v === "string" && v.length > 0 ? v : null);

export class TakatakOidc implements TakatakClient {
  private discovery?: { value: Discovery; at: number };
  private jwks?: JWTVerifyGetKey;
  private readonly fetchImpl: typeof fetch;

  constructor(
    private readonly config: Config,
    private readonly repo: Repository,
    opts: { jwks?: JWTVerifyGetKey; fetch?: typeof fetch } = {},
  ) {
    this.jwks = opts.jwks;
    this.fetchImpl = opts.fetch ?? fetch;
  }

  /** TAKATAK_ISSUER exactly as configured. */
  private get configuredIssuer(): string {
    if (!this.config.TAKATAK_ISSUER) throw notConfigured("TAKATAK identity");
    return this.config.TAKATAK_ISSUER;
  }

  /** Discovery prefix: OIDC Discovery 1.0 §4.1 removes a terminating "/" before the well-known path. */
  private get issuer(): string {
    return this.configuredIssuer.replace(/\/$/, "");
  }

  /**
   * Issuer identifiers accepted from the provider: TAKATAK_ISSUER exactly as written, or without its
   * terminating "/" (tolerates an operator-added slash). Any other host, path or scheme is refused.
   */
  private get acceptedIssuers(): string[] {
    return [...new Set([this.configuredIssuer, this.issuer])];
  }

  private get issuerUrl(): URL {
    let url: URL;
    try {
      url = new URL(this.issuer);
    } catch {
      throw new HttpError(503, "idp_unavailable", "TAKATAK issuer configuration is invalid");
    }
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
      throw new HttpError(503, "idp_unavailable", "TAKATAK issuer must be a clean HTTPS URL");
    }
    return url;
  }

  private endpointUrl(value: string, field: string): URL {
    let url: URL;
    try {
      url = new URL(value);
    } catch {
      throw new HttpError(502, "idp_unavailable", `TAKATAK ${field} is invalid`);
    }
    const allowedOrigins = new Set([this.issuerUrl.origin, ...this.config.TAKATAK_ALLOWED_ENDPOINT_ORIGINS]);
    if (url.protocol !== "https:" || url.username || url.password || url.hash || !allowedOrigins.has(url.origin)) {
      throw new HttpError(502, "idp_unavailable", `TAKATAK ${field} is not an approved HTTPS endpoint`);
    }
    return url;
  }

  private async getDiscovery(): Promise<Discovery> {
    if (this.discovery && Date.now() - this.discovery.at < 600_000) return this.discovery.value;
    const discoveryUrl = new URL(`${this.issuer}/.well-known/openid-configuration`);
    let res: Response;
    try {
      res = await this.fetchImpl(discoveryUrl, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(5000),
        redirect: "error",
        cache: "no-store",
      });
    } catch {
      // A refused redirect, DNS or TLS failure, or the timeout: the provider is unavailable, not MIMT.
      throw new HttpError(502, "idp_unavailable", "TAKATAK discovery is unreachable");
    }
    if (res.status !== 200) throw new HttpError(502, "idp_unavailable", "TAKATAK discovery failed");
    let raw: unknown;
    try {
      raw = await res.json();
    } catch {
      throw new HttpError(502, "idp_unavailable", "TAKATAK discovery returned invalid JSON");
    }
    if (!raw || typeof raw !== "object") throw new HttpError(502, "idp_unavailable", "TAKATAK discovery is incomplete");
    const value = raw as Record<string, unknown>;
    if (typeof value.issuer !== "string" || !this.acceptedIssuers.includes(value.issuer)) {
      throw new HttpError(502, "idp_unavailable", "TAKATAK discovery issuer does not match the configured issuer");
    }
    if (typeof value.token_endpoint !== "string" || typeof value.jwks_uri !== "string") {
      throw new HttpError(502, "idp_unavailable", "TAKATAK discovery is incomplete");
    }
    const discovery: Discovery = {
      issuer: value.issuer,
      token_endpoint: this.endpointUrl(value.token_endpoint, "token_endpoint").href,
      jwks_uri: this.endpointUrl(value.jwks_uri, "jwks_uri").href,
    };
    this.discovery = { value: discovery, at: Date.now() };
    return discovery;
  }

  private async getJwks(discovery?: Discovery): Promise<JWTVerifyGetKey> {
    if (!this.jwks) {
      const resolved = discovery ?? await this.getDiscovery();
      const url = this.endpointUrl(this.config.TAKATAK_JWKS_URL ?? resolved.jwks_uri, this.config.TAKATAK_JWKS_URL ? "TAKATAK_JWKS_URL" : "jwks_uri");
      this.jwks = createRemoteJWKSet(url, {
        cooldownDuration: 30_000,
        cacheMaxAge: 600_000,
        timeoutDuration: 5000,
        [customFetch]: async (resource, options) => {
          const response = await this.fetchImpl(resource, { ...options, cache: "no-store", redirect: "manual" });
          if (response.status !== 200) throw new Error("TAKATAK JWKS endpoint must return HTTP 200");
          return response;
        },
      });
    }
    return this.jwks;
  }

  async exchangeCode(input: { code: string; codeVerifier: string; redirectUri: string; nonce?: string }): Promise<TakatakIdentity> {
    const clientId = this.config.TAKATAK_CLIENT_ID;
    if (!clientId) throw notConfigured("TAKATAK identity");
    const allowed = this.config.TAKATAK_REDIRECT_URIS;
    if (allowed.length && !allowed.includes(input.redirectUri)) throw new HttpError(400, "invalid_redirect_uri");

    const discovery = await this.getDiscovery();
    const jwks = await this.getJwks(discovery);
    const form = new URLSearchParams({
      grant_type: "authorization_code",
      code: input.code,
      redirect_uri: input.redirectUri,
      client_id: clientId,
      code_verifier: input.codeVerifier,
    });
    const headers: Record<string, string> = { "content-type": "application/x-www-form-urlencoded", accept: "application/json" };
    if (this.config.TAKATAK_CLIENT_SECRET) {
      headers.authorization = "Basic " + Buffer.from(`${encodeURIComponent(clientId)}:${encodeURIComponent(this.config.TAKATAK_CLIENT_SECRET)}`).toString("base64");
    }
    let res: Response;
    try {
      res = await this.fetchImpl(discovery.token_endpoint, { method: "POST", headers, body: form, signal: AbortSignal.timeout(8000), redirect: "error", cache: "no-store" });
    } catch {
      // A refused redirect, DNS or TLS failure, or the timeout: the provider is unavailable, not MIMT.
      throw new HttpError(502, "idp_unavailable", "TAKATAK token endpoint is unreachable");
    }
    if (res.status !== 200) throw unauthorized("TAKATAK rejected the authorization code");
    let tokens: { id_token?: unknown };
    try {
      tokens = (await res.json()) as { id_token?: unknown };
    } catch {
      throw new HttpError(502, "idp_unavailable", "TAKATAK token endpoint returned invalid JSON");
    }
    if (!tokens || typeof tokens.id_token !== "string" || !tokens.id_token) throw unauthorized("TAKATAK returned no ID token");

    let claims: JWTPayload;
    try {
      ({ payload: claims } = await jwtVerify(tokens.id_token, jwks, {
        // The issuer the provider published, already checked against TAKATAK_ISSUER.
        issuer: discovery.issuer,
        audience: clientId,
        algorithms: ALGORITHMS,
        requiredClaims: ["sub", "exp", "iat"],
        clockTolerance: CLOCK_SKEW_S,
      }));
    } catch {
      throw unauthorized("Invalid TAKATAK ID token");
    }
    if (input.nonce !== undefined && claims.nonce !== input.nonce) throw unauthorized("ID token nonce mismatch");
    if (claims.jti && claims.exp && !(await this.repo.useOnce(`idt:${claims.jti}`, new Date(claims.exp * 1000)))) {
      throw unauthorized("ID token already used");
    }
    return {
      globalUserId: claims.sub!,
      email: str(claims.email),
      emailVerified: claims.email_verified === true,
      phoneVerified: claims.phone_number_verified === true || claims.phone_verified === true,
      phone: str(claims.phone_number),
      name: str(claims.name),
      locale: str(claims.locale),
      workspaceId: str(claims.workspace_id),
      businessId: str(claims.business_id),
    };
  }

  async verifyHandoffToken(token: string) {
    let payload: JWTPayload;
    try {
      ({ payload } = await jwtVerify(token, await this.getJwks(), {
        issuer: this.acceptedIssuers,
        audience: HANDOFF_AUDIENCE,
        algorithms: ALGORITHMS,
        requiredClaims: ["sub", "exp", "iat", "jti"],
        clockTolerance: CLOCK_SKEW_S,
      }));
    } catch (err) {
      if (err instanceof HttpError) throw err;
      throw unauthorized("Invalid handoff token");
    }
    const { exp, iat, jti, sub } = payload as Required<Pick<JWTPayload, "exp" | "iat" | "jti" | "sub">>;
    const now = Math.floor(Date.now() / 1000);
    if (exp - iat > HANDOFF_MAX_TTL_S || exp - now > HANDOFF_MAX_TTL_S + CLOCK_SKEW_S) throw unauthorized("Handoff token lifetime too long");
    if (!(await this.repo.useOnce(`handoff:${jti}`, new Date(exp * 1000)))) throw unauthorized("Handoff token already used");
    return { ...payload, sub, jti, exp };
  }
}
