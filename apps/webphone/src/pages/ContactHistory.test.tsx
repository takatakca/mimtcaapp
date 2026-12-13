import type { CallRecord, ConversationDto, VoicemailDto } from "@mimt/shared";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { expect, it, vi } from "vitest";
import { I18nProvider } from "../i18n/I18nProvider";
import { contactHistory, searchHistory } from "../lib/contactHistory";
import { ContactHistory } from "./ContactHistory";

vi.mock("../api/client", () => ({ setApiLocale: vi.fn() }));

const peer = "+15145550123";
const line = "+14185550100";
const other = "+18195550100";
const call: CallRecord = {
  id: "a", direction: "inbound", kind: "pstn", peer, ourNumber: line, status: "no-answer",
  startedAt: "2026-12-10T14:00:00Z", endedAt: null, durationS: 0, missed: true,
};
const voicemail: VoicemailDto = {
  id: "b", from: peer, durationS: 22, listened: false, transcript: "Rendez-vous à Montréal",
  createdAt: "2026-12-10T14:05:00Z", audioUrl: "private-recording", audioUrlExpiresAt: null,
};
function thread(ourNumber: string, to = peer): ConversationDto {
  return { peer: to, ourNumber, lastMessageAt: "2026-12-10T16:00:00Z",
    lastMessage: { direction: "outbound", preview: "Confirmation", id: ourNumber } };
}
const sources = {
  conversations: [thread(line), thread(other), thread("@alex", "@camille")],
  calls: [call, { ...call, kind: "emergency" as const, peer: "911", id: "emergency" }],
  voicemails: [voicemail],
};

it("combines recent contact activity without audio, emergency calls or losing line identity", () => {
  const entries = contactHistory(sources);
  expect(entries.map((e) => e.kind)).toEqual(["messages", "messages", "messages", "voicemail", "phone"]);
  expect(JSON.stringify(entries)).not.toContain("private-recording");
  expect(searchHistory(entries, "(514) 555-0123", null)).toHaveLength(4);
  expect(searchHistory(entries, "819-555", peer).map((v) => v.line)).toEqual([other]);
  expect(searchHistory(entries, "@CAMILLE", null)[0]?.to).toBe("/messages/%40camille?ourNumber=%40alex");
  expect(searchHistory(entries, "Montreal", null)[0]?.key).toBe("vm:b");
  expect(searchHistory(entries, "confirmation", "@camille")).toHaveLength(1);
});

it("opens a contact from a transcript and routes each conversation to its own line without audio", () => {
  const { container } = render(
    <I18nProvider initial="fr"><MemoryRouter><ContactHistory {...sources} partial={false} loading={false} /></MemoryRouter></I18nProvider>,
  );
  expect(screen.queryByRole("list")).toBeNull();
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "montreal" } });
  expect(screen.getAllByRole("listitem")).toHaveLength(1);
  fireEvent.click(screen.getByText("Transcription"));
  expect(screen.getByText("Rendez-vous à Montréal")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Voir les échanges avec 514 555-0123" }));
  expect(screen.getAllByRole("listitem")).toHaveLength(4);
  expect(screen.getAllByRole("link", { name: "Ouvrir le fil" }).map((a) => a.getAttribute("href"))).toEqual([
    "/messages/%2B15145550123?ourNumber=%2B14185550100",
    "/messages/%2B15145550123?ourNumber=%2B18195550100",
  ]);
  expect(screen.getByRole("link", { name: "Journal des appels" })).toHaveAttribute("href", "/appels?filtre=missed");
  expect(screen.getByRole("link", { name: "Boîte vocale" })).toHaveAttribute("href", "/messagerie");
  expect(container.querySelector("audio")).toBeNull();
  expect(container.innerHTML).not.toContain("private-recording");
  fireEvent.click(screen.getByRole("button", { name: /Revenir à tous les contacts/ }));
  expect(screen.getAllByRole("listitem")).toHaveLength(5);
});

it("keeps available rows searchable on a partial response and expands results locally", () => {
  const calls = Array.from({ length: 8 }, (_, i) => ({ ...call, id: String(i), missed: false }));
  render(<I18nProvider initial="en"><MemoryRouter><ContactHistory calls={calls} partial loading={false} /></MemoryRouter></I18nProvider>);
  fireEvent.click(screen.getByRole("button", { name: "Show activity" }));
  expect(screen.getByText(/History is incomplete/)).toBeVisible();
  expect(screen.getAllByRole("listitem")).toHaveLength(6);
  fireEvent.click(screen.getByRole("button", { name: /more/i }));
  expect(screen.getAllByRole("listitem")).toHaveLength(8);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "@nobody" } });
  expect(screen.getByText("No matches in the loaded history.")).toBeVisible();
});
