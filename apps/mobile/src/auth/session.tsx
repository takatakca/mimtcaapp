import type { MeResponse } from "@mimt/shared";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { api, hasSession, onSignedOut, setApiLocale, setTokens, signOutLocally } from "../api/client";
import { ApiClientError } from "../api/errors";
import type { AuthTokens } from "../api/types";
import { useI18n } from "../i18n";

type Status = "loading" | "signedOut" | "signedIn";

type ProfileCheck = { accountId: string; userId: string; signal: AbortSignal };

interface Session {
  status: Status;
  me: MeResponse | null;
  /** Reloads /v1/me (plan, usage, onboarding flags). */
  refreshMe: (check?: ProfileCheck) => Promise<MeResponse | null>;
  signIn: (tokens: AuthTokens) => Promise<MeResponse | null>;
  signOut: () => Promise<void>;
}

const SessionContext = createContext<Session | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const { locale } = useI18n();
  const [status, setStatus] = useState<Status>("loading");
  const [me, setMe] = useState<MeResponse | null>(null);

  useEffect(() => setApiLocale(locale), [locale]);

  const generation = useRef(0);
  const refreshMe = useCallback(async (check?: ProfileCheck) => {
    const started = generation.current;
    try {
      const next = await api.me(check?.signal);
      if (started !== generation.current || check?.signal.aborted) return null;
      if (check && (next?.account?.id !== check.accountId || next.user?.id !== check.userId || !Array.isArray(next.numbers))) return null;
      setMe(next);
      setStatus("signedIn");
      return next;
    } catch (e) {
      if (started !== generation.current || check?.signal.aborted) return null;
      if (e instanceof ApiClientError && e.status === 401) setStatus("signedOut");
      return null;
    }
  }, []);

  useEffect(() => {
    const off = onSignedOut(() => {
      generation.current++;
      setMe(null);
      setStatus("signedOut");
    });
    hasSession().then(async (has) => {
      if (!has) return setStatus("signedOut");
      const loaded = await refreshMe();
      // Offline at launch with a stored session: stay signed in, screens retry on their own.
      if (!loaded) setStatus((s) => (s === "loading" ? "signedIn" : s));
    });
    return () => {
      off();
    };
  }, [refreshMe]);

  const signIn = useCallback(
    async (tokens: AuthTokens) => {
      generation.current++;
      await setTokens(tokens);
      setStatus("signedIn");
      return refreshMe();
    },
    [refreshMe],
  );

  const signOut = useCallback(async () => {
    await api.logout().catch(() => undefined);
    await signOutLocally();
  }, []);

  const value = useMemo<Session>(() => ({ status, me, refreshMe, signIn, signOut }), [status, me, refreshMe, signIn, signOut]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): Session {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used inside <SessionProvider>");
  return ctx;
}
