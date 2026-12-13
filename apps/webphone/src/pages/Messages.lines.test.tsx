import type { MessageDto } from "@mimt/shared";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, expect, it, vi } from "vitest";
import { env } from "../env";
import { I18nProvider } from "../i18n/I18nProvider";
import { threadPath } from "../lib/messageLines";
import { Messages } from "./Messages";

const mocks = vi.hoisted(() => ({ send: vi.fn(), list: vi.fn(), page: vi.fn(), suggest: vi.fn() }));
vi.mock("../api/client", () => ({
  api: { conversations: mocks.list, messages: mocks.page, suggestions: mocks.suggest, sendMessage: mocks.send },
  uploadFile: vi.fn(), setApiLocale: vi.fn(),
}));
vi.mock("../phone/PhoneProvider", () => ({ usePhone: () => ({ prepare: vi.fn() }) }));
vi.mock("../auth/SessionProvider", () => ({
  useSession: () => ({
    me: { account: { id: "a", plan: "business" }, numbers: [{ state: "active", e164: line }, { state: "locked", e164: other }] },
    refreshMe: async () => {},
  }),
}));

const peer = "+15145550123";
const line = "+14185550111";
const other = "+18195550122";

function message(id: string, ourNumber = line): MessageDto {
  return { id, peer, ourNumber, direction: "inbound", body: id, createdAt: new Date().toISOString(), status: "received", segments: 1, numMedia: 0 };
}

function open(path: string) {
  render(
    <I18nProvider initial="en">
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/messages/:peer?" element={<Messages />} />
        </Routes>
      </MemoryRouter>
    </I18nProvider>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.list.mockResolvedValue({ conversations: [line, other].map((ourNumber) => ({
    ourNumber, peer, lastMessageAt: new Date().toISOString(), lastMessage: { id: ourNumber, direction: "inbound", preview: "Preview" },
  })) });
  mocks.send.mockResolvedValue({ ...message("sent"), direction: "outbound" });
  mocks.suggest.mockResolvedValue({ suggestions: ["Hello"] });
});

it("requires a choice for an ambiguous link and suppresses mixed-line messages and suggestions from legacy APIs", async () => {
  mocks.page.mockResolvedValueOnce({ messages: [message("selected"), message("wrong line", other)], nextCursor: null });
  open(threadPath(peer));
  expect(await screen.findByRole("heading", { name: "Choose a line" })).toBeVisible();
  expect(mocks.page).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("link", { name: "418 555-0111" }));
  expect(await screen.findByText("selected")).toBeVisible();
  expect(screen.queryByText("wrong line")).toBeNull();
  expect(screen.queryByRole("button", { name: "Suggest replies" })).toBeNull();
  expect(mocks.page).toHaveBeenCalledWith(peer, undefined, line);
  const active = screen.getByRole("link", { current: "page" });
  expect(active).toHaveAttribute("href", threadPath(peer, line));
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "Reply" } });
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Send" })); });
  expect(mocks.send).toHaveBeenCalledWith({ to: peer, from: line, body: "Reply" });
});

it("uses the selected line for AI and refreshes an older photo without replacing history or pagination", async () => {
  const media = { id: "p", contentType: "image/png", url: env.apiUrl + "/v1/media/p?old", urlExpiresAt: new Date(0).toISOString() };
  const photo = { ...message("older"), numMedia: 1, media: [media] };
  const refreshed = { ...photo, media: [{ ...media, url: env.apiUrl + "/v1/media/p?fresh", urlExpiresAt: new Date(Date.now() + 60000).toISOString() }] };
  mocks.page
    .mockResolvedValueOnce({ ourNumber: line, messages: [message("newest")], nextCursor: "page2" })
    .mockResolvedValueOnce({ ourNumber: line, messages: [photo], nextCursor: "page3" })
    .mockResolvedValueOnce({ ourNumber: line, messages: [refreshed], nextCursor: "ignore" })
    .mockResolvedValueOnce({ ourNumber: line, messages: [message("oldest")], nextCursor: null });
  open(threadPath(peer, line));
  fireEvent.click(await screen.findByRole("button", { name: "Suggest replies" }));
  expect(mocks.suggest).toHaveBeenCalledWith(peer, line);
  fireEvent.click(screen.getByRole("button", { name: /earlier|older/i }));
  fireEvent.click(await screen.findByRole("button", { name: "Refresh photo" }));
  expect(await screen.findByRole("button", { name: "View photo" })).toBeVisible();
  expect(mocks.page).toHaveBeenNthCalledWith(3, peer, "page2", line);
  fireEvent.click(screen.getByRole("button", { name: /earlier|older/i }));
  expect(await screen.findByText("oldest")).toBeVisible();
  expect(mocks.page).toHaveBeenLastCalledWith(peer, "page3", line);
  expect(screen.getByText("newest")).toBeVisible();
  expect(screen.getAllByText("older")).toHaveLength(1);
});

it("never defaults to the first of several lines on a new send", async () => {
  open("/messages");
  fireEvent.click(await screen.findByRole("button", { name: "New text" }));
  const region = within(screen.getByRole("region", { name: "Conversation" }));
  const sender = region.getByRole("combobox", { name: "Sending line" });
  expect(sender).toHaveValue("");
  fireEvent.change(region.getByLabelText("To"), { target: { value: peer } });
  fireEvent.change(region.getByRole("textbox", { name: /write|type/i }), { target: { value: "Hello" } });
  expect(region.getByRole("button", { name: "Send" })).toBeDisabled();
  fireEvent.change(sender, { target: { value: line } });
  mocks.page.mockResolvedValue({ ourNumber: line, messages: [], nextCursor: null });
  await act(async () => { fireEvent.click(region.getByRole("button", { name: "Send" })); });
  await waitFor(() => expect(mocks.send).toHaveBeenCalledWith({ from: line, to: peer, body: "Hello" }));
});
