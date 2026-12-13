import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it, vi } from "vitest";
import { ApiClientError } from "../api/errors";
import { I18nProvider } from "../i18n/I18nProvider";
import { Voicemail } from "./Voicemail";

const remove = vi.hoisted(() => vi.fn());
vi.mock("../api/client", () => ({
  setApiLocale: vi.fn(),
  api: {
    voicemails: async () => ({
      voicemails: ["first", "second"].map((id) => ({ id, listened: false, createdAt: "2026-10-01T12:00:00Z" })),
    }),
    deleteVoicemail: remove,
  },
}));
vi.mock("../phone/PhoneProvider", () => ({ usePhone: () => ({ prepare: vi.fn() }) }));

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

async function inbox() {
  render(<MemoryRouter><I18nProvider initial="en"><Voicemail /></I18nProvider></MemoryRouter>);
  return screen.findAllByRole("button", { name: "Delete" });
}

it("never requests deletion when the user cancels", async () => {
  vi.spyOn(window, "confirm").mockReturnValue(false);
  const buttons = await inbox();
  fireEvent.click(buttons[0]!);
  expect(remove).not.toHaveBeenCalled();
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

it("keeps failed voicemail visible and requires fresh confirmation to retry", async () => {
  const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
  remove.mockRejectedValueOnce(new ApiClientError(null, null, "error.network", "test")).mockResolvedValueOnce(undefined);
  const buttons = await inbox();
  fireEvent.click(buttons[0]!);
  expect(buttons[0]).toBeDisabled();
  const first = screen.getAllByRole("listitem")[0]!;
  expect(await within(first).findByRole("alert")).toHaveTextContent("No internet connection");
  expect(buttons[0]).toBeEnabled();
  expect(buttons[1]).toBeVisible();
  fireEvent.click(buttons[0]!);
  await screen.findByRole("listitem");
  expect(remove.mock.calls).toEqual([["first"], ["first"]]);
  expect(confirm).toHaveBeenCalledTimes(2);
  expect(first).not.toBeInTheDocument();
  expect(screen.queryByRole("alert")).toBeNull();
  expect(buttons[1]).toBeVisible();
});
