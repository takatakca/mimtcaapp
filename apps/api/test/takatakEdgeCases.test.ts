import { exportJWK, generateKeyPair, SignJWT, type JWK } from "jose";
import { describe, expect, it, vi } from "vitest";
import { TakatakOidc } from "../src/auth/takatak.js";
import { loadConfig } from "../src/config.js";
import { MemoryRepository } from "../src/repo/memory.js";
import { testConfig } from "./helpers.js";

// Edge cases of the TAKATAK OIDC trust boundary that the base suite does not cover:
// issuer identity when the configured value ends with "/", real fetch failure modes
// (a refused redirect or a timeout makes fetch throw instead of returning a 3xx), and
// origin normalisation. Synthetic only: no network, no real identity provider.

const VERIFIER = "a".repeat(43);
const CALLBACK = "https://app.mimt.ca/auth/callback";

type Fail = "redirect" | "timeout";

async function fixture(opts: {
  configured: string;
  discoveryIssuer: string;
  tokenIssuer?: string;
  origin?: string;
  discoveryFails?: Fail;
  tokenFails?: Fail;
  tokenEndpoint?: string;
  jwksUri?: string;
  tokenBody?: string;
  config?: Record<string, string>;
}) {
  const origin = opts.origin ?? new URL(opts.configured).origin;
  const discoveryUrl = `${opts.configured.replace(/\/+$/, "")}/.well-known/openid-configuration`;
  const tokenEndpoint = opts.tokenEndpoint ?? `${origin}/oauth/token`;
  const jwksUri = opts.jwksUri ?? `${origin}/jwks`;
  const { privateKey, publicKey } = await generateKeyPair("ES256");
  const publicJwk: JWK = { ...(await exportJWK(publicKey)), kid: "tk-1", alg: "ES256", use: "sig" };
  const requests: string[] = [];
  const failure = (kind: Fail) =>
    kind === "redirect"
      ? new TypeError("fetch failed", { cause: new Error("unexpected redirect") })
      : new DOMException("The operation was aborted due to timeout", "TimeoutError");
  const fetchImpl = vi.fn(async (input: string | URL | Request) => {
    const url = String(input);
    requests.push(url);
    if (url === discoveryUrl) {
      if (opts.discoveryFails) throw failure(opts.discoveryFails);
      return Response.json({ issuer: opts.discoveryIssuer, token_endpoint: tokenEndpoint, jwks_uri: jwksUri });
    }
    if (url === new URL(tokenEndpoint).href) {
      if (opts.tokenFails) throw failure(opts.tokenFails);
      if (opts.tokenBody !== undefined) return new Response(opts.tokenBody, { status: 200, headers: { "content-type": "application/json" } });
      const token = await new SignJWT({})
        .setProtectedHeader({ alg: "ES256", kid: "tk-1" })
        .setIssuer(opts.tokenIssuer ?? opts.discoveryIssuer)
        .setAudience("mimt")
        .setSubject("gu_edge")
        .setIssuedAt()
        .setJti(crypto.randomUUID())
        .setExpirationTime("5m")
        .sign(privateKey);
      return Response.json({ id_token: token });
    }
    if (url === new URL(jwksUri).href) return Response.json({ keys: [publicJwk] });
    return new Response("not found", { status: 404 });
  });
  const oidc = new TakatakOidc(testConfig({ TAKATAK_ISSUER: opts.configured, ...opts.config }), new MemoryRepository(), {
    fetch: fetchImpl as unknown as typeof fetch,
  });
  const exchange = () => oidc.exchangeCode({ code: "synthetic-auth-code", codeVerifier: VERIFIER, redirectUri: CALLBACK });
  const handoff = (iss: string) =>
    new SignJWT({})
      .setProtectedHeader({ alg: "ES256", kid: "tk-1" })
      .setIssuer(iss)
      .setAudience("mimt")
      .setSubject("gu_handoff")
      .setIssuedAt()
      .setJti(crypto.randomUUID())
      .setExpirationTime("30s")
      .sign(privateKey)
      .then((token) => oidc.verifyHandoffToken(token));
  return { exchange, handoff, requests, discoveryUrl, tokenEndpoint };
}

describe("TAKATAK issuer identity", () => {
  it("accepts an issuer configured exactly as the provider publishes it, trailing slash included", async () => {
    const f = await fixture({ configured: "https://idp.example/", discoveryIssuer: "https://idp.example/" });
    await expect(f.exchange()).resolves.toMatchObject({ globalUserId: "gu_edge" });
  });

  it("builds the discovery URL without a double slash", async () => {
    const f = await fixture({ configured: "https://idp.example/", discoveryIssuer: "https://idp.example/" });
    await f.exchange().catch(() => undefined);
    expect(f.requests[0]).toBe("https://idp.example/.well-known/openid-configuration");
  });

  it("keeps working when the operator adds a trailing slash the provider does not publish", async () => {
    const f = await fixture({ configured: "https://idp.example/auth/v1/", discoveryIssuer: "https://idp.example/auth/v1" });
    await expect(f.exchange()).resolves.toMatchObject({ globalUserId: "gu_edge" });
  });

  it("verifies the ID token against the issuer the provider published", async () => {
    const f = await fixture({ configured: "https://idp.example", discoveryIssuer: "https://idp.example", tokenIssuer: "https://idp.example/other" });
    await expect(f.exchange()).rejects.toMatchObject({ statusCode: 401 });
  });

  it("still rejects a different host, path or scheme for the issuer, before any token request", async () => {
    for (const discoveryIssuer of ["https://evil.example", "https://idp.example/other", "http://idp.example", "https://idp.example//"]) {
      const f = await fixture({ configured: "https://idp.example", discoveryIssuer });
      await expect(f.exchange()).rejects.toMatchObject({ statusCode: 502, code: "idp_unavailable" });
      expect(f.requests).not.toContain(f.tokenEndpoint);
    }
  });
});

describe("TAKATAK transport failures are reported as identity-provider unavailability", () => {
  for (const kind of ["redirect", "timeout"] as const) {
    it(`maps a discovery ${kind} to 502 idp_unavailable without contacting the token endpoint`, async () => {
      const f = await fixture({ configured: "https://idp.example", discoveryIssuer: "https://idp.example", discoveryFails: kind });
      await expect(f.exchange()).rejects.toMatchObject({ statusCode: 502, code: "idp_unavailable" });
      expect(f.requests).not.toContain(f.tokenEndpoint);
    });

    it(`maps a token endpoint ${kind} to 502 idp_unavailable`, async () => {
      const f = await fixture({ configured: "https://idp.example", discoveryIssuer: "https://idp.example", tokenFails: kind });
      await expect(f.exchange()).rejects.toMatchObject({ statusCode: 502, code: "idp_unavailable" });
    });
  }

  it("maps an unparseable token response to 502 idp_unavailable", async () => {
    const f = await fixture({ configured: "https://idp.example", discoveryIssuer: "https://idp.example", tokenBody: "<html>proxy error</html>" });
    await expect(f.exchange()).rejects.toMatchObject({ statusCode: 502, code: "idp_unavailable" });
  });
});

describe("TAKATAK handoff tokens", () => {
  it("accept the configured issuer with or without its terminating slash, and nothing else", async () => {
    const f = await fixture({ configured: "https://idp.example/", discoveryIssuer: "https://idp.example/" });
    await expect(f.handoff("https://idp.example/")).resolves.toMatchObject({ sub: "gu_handoff" });
    await expect(f.handoff("https://idp.example")).resolves.toMatchObject({ sub: "gu_handoff" });
    await expect(f.handoff("https://evil.example/")).rejects.toMatchObject({ statusCode: 401 });
  });
});

describe("TAKATAK endpoint origins", () => {
  it("treats an explicit default port and an upper-case host as the issuer origin", async () => {
    const f = await fixture({
      configured: "https://idp.example",
      discoveryIssuer: "https://idp.example",
      tokenEndpoint: "https://IDP.example:443/oauth/token",
      jwksUri: "https://idp.example:443/jwks",
    });
    await expect(f.exchange()).resolves.toMatchObject({ globalUserId: "gu_edge" });
  });

  it("rejects a subdomain or another port unless it is explicitly allowlisted", async () => {
    for (const tokenEndpoint of ["https://auth.idp.example/oauth/token", "https://idp.example:8443/oauth/token"]) {
      const f = await fixture({ configured: "https://idp.example", discoveryIssuer: "https://idp.example", tokenEndpoint });
      await expect(f.exchange()).rejects.toMatchObject({ statusCode: 502, code: "idp_unavailable" });
    }
    const allowed = await fixture({
      configured: "https://idp.example",
      discoveryIssuer: "https://idp.example",
      tokenEndpoint: "https://auth.idp.example/oauth/token",
      config: { TAKATAK_ALLOWED_ENDPOINT_ORIGINS: "https://auth.idp.example" },
    });
    await expect(allowed.exchange()).resolves.toMatchObject({ globalUserId: "gu_edge" });
  });

  it("accepts an allowlist origin written with a terminating slash, upper-case host or explicit :443, in canonical form", () => {
    const config = loadConfig({
      NODE_ENV: "test",
      TAKATAK_ALLOWED_ENDPOINT_ORIGINS: "https://auth.idp.example/, HTTPS://Keys.IDP.example, https://jwks.idp.example:443/, https://alt.idp.example:8443/",
    });
    expect(config.TAKATAK_ALLOWED_ENDPOINT_ORIGINS).toEqual([
      "https://auth.idp.example",
      "https://keys.idp.example",
      "https://jwks.idp.example",
      "https://alt.idp.example:8443",
    ]);
  });

  it("still refuses, at load time, an entry that is not a bare HTTPS origin", () => {
    for (const value of [
      "https://auth.idp.example/path",
      "https://auth.idp.example/path/",
      "https://auth.idp.example//",
      "http://auth.idp.example/",
      "https://user:pass@auth.idp.example/",
      "https://auth.idp.example/?query=1",
      "https://auth.idp.example/#fragment",
      "auth.idp.example",
    ]) {
      expect(() => loadConfig({ NODE_ENV: "test", TAKATAK_ALLOWED_ENDPOINT_ORIGINS: value }), value)
        .toThrow(/bare HTTPS origins only/);
    }
  });

  it("matches endpoints against an allowlist origin that was written with a terminating slash", async () => {
    const f = await fixture({
      configured: "https://idp.example",
      discoveryIssuer: "https://idp.example",
      tokenEndpoint: "https://auth.idp.example/oauth/token",
      config: { TAKATAK_ALLOWED_ENDPOINT_ORIGINS: "https://auth.idp.example/" },
    });
    await expect(f.exchange()).resolves.toMatchObject({ globalUserId: "gu_edge" });
  });
});

