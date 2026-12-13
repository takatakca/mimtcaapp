import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../i18n/I18nProvider";

const otpStart = vi.fn(async () => ({ status: "pending" as const }));
vi.mock("../api/client", async (orig) => ({ ...(await orig<object>()), api: { otpStart: (...a: unknown[]) => otpStart(...(a as [])), otpVerify: vi.fn() } }));
vi.mock("../auth/SessionProvider", () => ({ useSession: () => ({ signIn: vi.fn() }) }));

import { OtpSignIn } from "./OtpSignIn";

const mount = () =>
  render(
    <I18nProvider>
      <MemoryRouter>
        <OtpSignIn />
      </MemoryRouter>
    </I18nProvider>,
  );

describe("sign-in code by text or by voice call", () => {
  beforeEach(() => otpStart.mockClear());

  it("sends a text by default and offers the voice call for a landline", async () => {
    mount();
    fireEvent.change(document.getElementById("otp-phone")!, { target: { value: "5145550123" } });
    fireEvent.click(screen.getByRole("button", { name: /appel vocal|voice call/i }));
    await waitFor(() => expect(otpStart).toHaveBeenCalledWith("+15145550123", "call"));
    // after a call: the resend button repeats the call, and the call button is not offered twice
    await screen.findByRole("status");
    expect(screen.queryAllByRole("button", { name: /appel vocal|voice call/i })).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: /renvoyer|send the code again/i }));
    await waitFor(() => expect(otpStart).toHaveBeenLastCalledWith("+15145550123", "call"));
  });

  it("the main button still sends a text", async () => {
    mount();
    fireEvent.change(document.getElementById("otp-phone")!, { target: { value: "5145550123" } });
    fireEvent.click(screen.getByRole("button", { name: /^(envoyer|send)/i }));
    await waitFor(() => expect(otpStart).toHaveBeenCalledWith("+15145550123", "sms"));
  });

  it("rejects mixed phone input and lets the user correct the number after a simulated send", async () => {
    mount();
    const input = document.getElementById("otp-phone")!;
    fireEvent.change(input, {target: {value: "x5145550123"}});
    fireEvent.click(screen.getByRole("button", { name: /^(envoyer|send)/i }));
    expect(otpStart).not.toHaveBeenCalled();
    fireEvent.change(input, {target: {value: "514 555-0123"}});
    fireEvent.click(screen.getByRole("button", { name: /^(envoyer|send)/i }));
    await screen.findByRole("status");
    fireEvent.click(screen.getByRole("button", { name: /changer de numéro|change phone number/i }));
    expect(document.getElementById("otp-code")).toBeNull();
    expect(document.getElementById("otp-phone")).not.toBeNull();
    expect(otpStart).toHaveBeenCalledTimes(1);
  });
});
