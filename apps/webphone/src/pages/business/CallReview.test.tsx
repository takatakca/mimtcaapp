import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { I18nProvider } from "../../i18n/I18nProvider";
import { CallReview } from "./CallReview";

const calls = vi.hoisted(() => vi.fn());
vi.mock("../../api/client", () => ({ api: { businessCalls: calls }, setApiLocale: vi.fn() }));
vi.mock("./shared", () => ({ useBusiness: () => ({ id: "business", canAdmin: false }) }));

const line = "+15145550101";
const secondLine = "+14185550112";
const missed = {
  id: "missed", direction: "inbound", kind: "pstn", status: "no-answer", durationS: null,
  from: "+18195550123", to: line, startedAt: "2026-12-12T01:30:00Z",
};

beforeEach(() => {
  calls.mockReset();
  calls.mockResolvedValueOnce({ calls: [missed], nextCursor: "previous" });
});

it("limits member metrics to loaded rows, keeps filters through pagination and uses Montréal dates", async () => {
  const answered = { ...missed, status: "completed", durationS: 65, startedAt: "2026-12-11T20:30:00Z" };
  calls.mockResolvedValueOnce({
    calls: [missed, { ...answered, id: "older" }, { ...answered, id: "other", to: secondLine }], nextCursor: null,
  });
  render(<I18nProvider initial="fr"><CallReview /></I18nProvider>);
  const lines = await screen.findByRole("combobox", { name: "Ligne MIMT" });
  const values = () => within(screen.getByLabelText("Activité téléphonique")).getAllByRole("definition").map((el) => el.textContent);
  expect(screen.getByText(/sur vos appels chargés/)).toBeVisible();
  expect(values()).toEqual(["1", "0", "1", "—", "—"]);
  fireEvent.change(lines, { target: { value: line } });
  fireEvent.change(screen.getByLabelText("Au"), { target: { value: "2026-12-11" } });
  expect(calls).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button", { name: "Afficher plus" }));
  expect(await screen.findByText(/2 sur 3 appels chargés/)).toBeVisible();
  expect(calls).toHaveBeenLastCalledWith("business", "previous");
  expect(lines).toHaveValue(line);
  expect(values()).toEqual(["2", "1", "1", "1:05", "1:05"]);
  fireEvent.click(screen.getByRole("button", { name: /À rappeler/ }));
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Effacer les filtres" }));
  expect(values()).toEqual(["3", "2", "1", "2:10", "1:05"]);
  expect(calls).toHaveBeenCalledTimes(2);
});

it("shows a date error instead of reporting an apparent zero for an inverted range", async () => {
  render(<I18nProvider initial="en"><CallReview /></I18nProvider>);
  fireEvent.change(await screen.findByLabelText("From"), { target: { value: "2026-12-12" } });
  fireEvent.change(screen.getByLabelText("To"), { target: { value: "2026-12-11" } });
  expect(screen.getByRole("alert")).toHaveTextContent("End date");
  expect(screen.queryByLabelText("Phone activity")).toBeNull();
});
