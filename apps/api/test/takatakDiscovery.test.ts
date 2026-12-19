import { exportJWK, generateKeyPair, SignJWT, type JWK } from "jose";
import { describe, expect, it, vi } from "vitest";
import { TakatakOidc } from "../src/auth/takatak.js";
import { loadConfig } from "../src/config.js";
import { MemoryRepository } from "../src/repo/memory.js";
import { ISSUER, testConfig } from "./helpers.js";

const VERIFIER = "a".repeat(43);
const CALLBACK = "https://app.mimt.ca/auth/callback";
const EXTERNAL_TOKEN_ORIGIN = "https://oauth.takatak.test";
const EXTERNAL_JWKS_ORIGIN = "https://keys.takatak.test";

type DiscoveryOverrides = Partial<{ issuer: string; token_endpoint: string; jwks_uri: string }>;
type TokenOverrides = Partial<{ issuer: string; kid: string; audience: string; nonce: string }>;

async function fixture(opts: {
  discovery?: DiscoveryOverrides;
  config?: Record<string, string>;
  token?: TokenOverrides;
  jwksUrl?: string;
  discoveryStatus?: number;
  tokenStatus?: number;
  jwksStatus?: number;
} = {}) {
  const { privateKey, publicKey } = await generateKeyPair("ES256");
  const publicJwk: JWK = { ...(await exportJWK(publicKey)), kid: "tk-1", alg: "ES256", use: "sig" };
  const repo = new MemoryRepository();
  const discovery = {
    issuer: ISSUER,
    token_endpoint: `${ISSUER}/oauth/token`,
    jwks_uri: `${ISSUER}/jwks`,
    ...opts.discovery,
  };
  const jwksUrl = opts.jwksUrl ?? opts.config?.TAKATAK_JWKS_URL ?? discovery.jwks_uri;
  const requests: Array<{ url: string; init?: RequestInit }> = [];
  const fetchImpl = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    requests.push({ url, init });
    if (url === `${ISSUER}/.well-known/openid-configuration`) return Response.json(discovery, { status: opts.discoveryStatus ?? 200, headers: opts.discoveryStatus && opts.discoveryStatus >= 300 && opts.discoveryStatus < 400 ? { location: "https://attacker.example/redirect" } : undefined });
    if (url === discovery.token_endpoint) {
      const token = await new SignJWT({ ...(opts.token?.nonce ? { nonce: opts.token.nonce } : {}) })
        .setProtectedHeader({ alg: "ES256", kid: opts.token?.kid ?? "tk-1" })
        .setIssuer(opts.token?.issuer ?? ISSUER)
        .setAudience(opts.token?.audience ?? "mimt")
        .setSubject("gu_42")
        .setIssuedAt()
        .setJti(crypto.randomUUID())
        .setExpirationTime("5m")
        .sign(privateKey);
      return Response.json({ id_token: token }, { status: opts.tokenStatus ?? 200, headers: opts.tokenStatus && opts.tokenStatus >= 300 && opts.tokenStatus < 400 ? { location: "https://attacker.example/redirect" } : undefined });
    }
    if (url === jwksUrl) return Response.json({ keys: [publicJwk] }, { status: opts.jwksStatus ?? 200, headers: opts.jwksStatus && opts.jwksStatus >= 300 && opts.jwksStatus < 400 ? { location: "https://attacker.example/redirect" } : undefined });
    return new Response("not found", { status: 404 });
  });
  const config = testConfig(opts.config);
  const oidc = new TakatakOidc(config, repo, { fetch: fetchImpl as unknown as typeof fetch });
  return { oidc, fetchImpl, requests, discovery };
}

const exchange = (oidc: TakatakOidc, nonce?: string) =>
  oidc.exchangeCode({
    code: "synthetic-auth-code",
    codeVerifier: VERIFIER,
    redirectUri: CALLBACK,
    ...(nonce === undefined ? {} : { nonce }),
  });

describe("TAKATAK OIDC discovery trust boundary", () => {
  it("validates the issuer, pins HTTPS endpoints and refuses redirects", async () => {
    const f = await fixture();
    const identity = await exchange(f.oidc);
    expect(identity.globalUserId).toBe("gu_42");

    const discovery = f.requests.find((r) => r.url.endsWith("/.well-known/openid-configuration"))!;
    const token = f.requests.find((r) => r.url === f.discovery.token_endpoint)!;
    const jwks = f.requests.find((r) => r.url === f.discovery.jwks_uri)!;
    expect(discovery.init).toMatchObject({ redirect: "error", cache: "no-store" });
    expect(token.init).toMatchObject({ method: "POST", redirect: "error", cache: "no-store" });
    expect(jwks.init).toMatchObject({ method: "GET", redirect: "manual", cache: "no-store" });
  });



  it.each([201, 202, 206, 302])("rejects discovery HTTP %i before exchanging the authorization code", async (status) => {
    const f = await fixture({ discoveryStatus: status });
    await expect(exchange(f.oidc)).rejects.toThrow(/discovery failed/i);
    expect(f.requests.some((r) => r.url === f.discovery.token_endpoint)).toBe(false);
  });

  it.each([201, 202, 206, 302])("rejects token endpoint HTTP %i before fetching JWKS", async (status) => {
    const f = await fixture({ tokenStatus: status });
    await expect(exchange(f.oidc)).rejects.toThrow(/rejected the authorization code/i);
    expect(f.requests.some((r) => r.url === f.discovery.jwks_uri)).toBe(false);
  });

  it.each([201, 202, 206, 302])("rejects JWKS HTTP %i responses", async (status) => {
    const f = await fixture({ jwksStatus: status });
    await expect(exchange(f.oidc)).rejects.toThrow(/Invalid TAKATAK ID token/i);
    const jwks = f.requests.find((r) => r.url === f.discovery.jwks_uri)!;
    expect(jwks.init).toMatchObject({ redirect: "manual", cache: "no-store" });
  });

  it.each([undefined, "https://attacker.example"])(
    "rejects missing or mismatched discovery issuer (%s) before exchanging the code",
    async (issuer) => {
      const f = await fixture({ discovery: { issuer } });
      await expect(exchange(f.oidc)).rejects.toThrow(/discovery.*issuer/i);
      expect(f.requests.some((r) => r.url === f.discovery.token_endpoint)).toBe(false);
    },
  );

  it.each([
    { token_endpoint: "http://takatak.test/oauth/token" },
    { token_endpoint: "https://attacker.example/oauth/token" },
    { token_endpoint: "https://user:pass@takatak.test/oauth/token" },
    { jwks_uri: "http://takatak.test/jwks" },
    { jwks_uri: "https://attacker.example/jwks" },
    { jwks_uri: "https://user:pass@takatak.test/jwks" },
  ])("rejects non-HTTPS, credentialed or unapproved discovery endpoints", async (discovery) => {
    const f = await fixture({ discovery });
    await expect(exchange(f.oidc)).rejects.toThrow(/endpoint|origin|https/i);
    expect(f.requests.some((r) => r.url === f.discovery.token_endpoint)).toBe(false);
  });

  it("allows only explicitly approved external token and JWKS origins", async () => {
    const tokenEndpoint = `${EXTERNAL_TOKEN_ORIGIN}/oauth/token`;
    const jwksUri = `${EXTERNAL_JWKS_ORIGIN}/jwks`;
    const f = await fixture({
      discovery: { token_endpoint: tokenEndpoint, jwks_uri: jwksUri },
      config: { TAKATAK_ALLOWED_ENDPOINT_ORIGINS: `${EXTERNAL_TOKEN_ORIGIN},${EXTERNAL_JWKS_ORIGIN}` },
      jwksUrl: jwksUri,
    });
    const identity = await exchange(f.oidc);
    expect(identity.globalUserId).toBe("gu_42");
    expect(f.requests.some((r) => r.url === tokenEndpoint)).toBe(true);
    expect(f.requests.some((r) => r.url === jwksUri)).toBe(true);
  });

  it("validates an explicit JWKS override before sending the authorization code", async () => {
    const override = `${EXTERNAL_JWKS_ORIGIN}/merged-jwks.json`;
    const f = await fixture({ config: { TAKATAK_JWKS_URL: override } });
    await expect(exchange(f.oidc)).rejects.toThrow(/TAKATAK_JWKS_URL|endpoint|origin/i);
    expect(f.requests.some((r) => r.url === f.discovery.token_endpoint)).toBe(false);
    expect(f.requests.some((r) => r.url === override)).toBe(false);
  });

  it("accepts an explicit HTTPS JWKS override only when its origin is allowlisted", async () => {
    const override = `${EXTERNAL_JWKS_ORIGIN}/merged-jwks.json`;
    const f = await fixture({
      config: {
        TAKATAK_JWKS_URL: override,
        TAKATAK_ALLOWED_ENDPOINT_ORIGINS: EXTERNAL_JWKS_ORIGIN,
      },
      jwksUrl: override,
    });
    expect((await exchange(f.oidc)).globalUserId).toBe("gu_42");
    expect(f.requests.some((r) => r.url === override)).toBe(true);
  });

  it("rejects an ID token with a different issuer or an unknown KID", async () => {
    const wrongIssuer = await fixture({ token: { issuer: "https://attacker.example" } });
    await expect(exchange(wrongIssuer.oidc)).rejects.toThrow(/Invalid TAKATAK ID token/);

    const unknownKid = await fixture({ token: { kid: "not-in-jwks" } });
    await expect(exchange(unknownKid.oidc)).rejects.toThrow(/Invalid TAKATAK ID token/);
  });

  it("checks a nonce whenever the client supplies one", async () => {
    const f = await fixture({ token: { nonce: "issued-nonce" } });
    await expect(exchange(f.oidc, "different-nonce")).rejects.toThrow(/nonce mismatch/i);
  });
});

describe("TAKATAK endpoint allowlist configuration", () => {
  it("accepts HTTPS origins only, with no path, credentials, query or fragment", () => {
    expect(loadConfig({
      NODE_ENV: "test",
      TAKATAK_ALLOWED_ENDPOINT_ORIGINS: `${EXTERNAL_TOKEN_ORIGIN},https://keys.takatak.test:8443`,
    }).TAKATAK_ALLOWED_ENDPOINT_ORIGINS).toEqual([EXTERNAL_TOKEN_ORIGIN, "https://keys.takatak.test:8443"]);
    for (const value of [
      "http://oauth.takatak.test",
      "https://oauth.takatak.test/path",
      "https://user:pass@oauth.takatak.test",
      "https://oauth.takatak.test?query=1",
      "https://oauth.takatak.test#fragment",
      "not-a-url",
    ]) {
      expect(() => loadConfig({ NODE_ENV: "test", TAKATAK_ALLOWED_ENDPOINT_ORIGINS: value }))
        .toThrow(/TAKATAK_ALLOWED_ENDPOINT_ORIGINS/);
    }
  });

  it("requires the configured issuer to be a clean HTTPS URL", () => {
    expect(() => loadConfig({ NODE_ENV: "test", TAKATAK_ISSUER: "http://takatak.test" }))
      .toThrow(/TAKATAK_ISSUER/);
    expect(() => loadConfig({ NODE_ENV: "test", TAKATAK_ISSUER: "https://user:pass@takatak.test" }))
      .toThrow(/TAKATAK_ISSUER/);
  });
});
