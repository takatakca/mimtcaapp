import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MMS_MAX_TOTAL_BYTES, type ConversationDto } from "@mimt/shared";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../i18n/I18nProvider";
import { matchesConversation } from "../pages/Messages";
import { MessageComposer, Photo, useMessageDraft, validPhotos } from "./MessageComposer";

const mocks = vi.hoisted(() => ({ me: vi.fn(), upload: vi.fn(), send: vi.fn(), create: vi.fn(), sent: vi.fn(), refresh: vi.fn() }));
vi.mock("../api/client", () => ({
  api: { me: mocks.me, sendMessage: mocks.send, createUpload: mocks.create }, uploadFile: mocks.upload, setApiLocale: vi.fn(),
}));
vi.mock("../auth/SessionProvider", () => ({
  useSession: () => ({ me: { account: { id: "a", plan: "business" }, numbers: [{ state: "active", e164: from }] }, refreshMe: mocks.refresh }),
}));

const from = "+14185550111";
const peer = "+15145550123";
const image = new File(["photo"], "mimt.png", { type: "image/png" });
function Compose({ to = peer }: { to?: string }) {
  const draft = useMessageDraft(to, from, mocks.sent);
  return <form onSubmit={draft.send}><MessageComposer draft={draft} /></form>;
}
const page = (to = peer) => <I18nProvider initial="en"><Compose to={to} /></I18nProvider>;

describe("text and MMS drafts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.me.mockResolvedValue({ account: { id: "a", plan: "business" }, numbers: [{ state: "active", e164: from }] });
    mocks.create.mockResolvedValue({ mediaId: "photo1" });
    mocks.upload.mockResolvedValue(undefined);
    mocks.send.mockResolvedValue({ peer });
    mocks.refresh.mockResolvedValue(undefined);
  });

  it("previews segments and uploads only on send, passing media IDs and refreshing usage", async () => {
    render(page());
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "x".repeat(161) } });
    expect(screen.getByText(/2 SMS segments/)).toBeVisible();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "" } });
    fireEvent.change(screen.getByLabelText("Attachments"), { target: { files: [image] } });
    expect(screen.getByText("1 MMS")).toBeVisible();
    expect(mocks.create).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(() => expect(mocks.sent).toHaveBeenCalledTimes(1));
    expect(mocks.create).toHaveBeenCalledWith({ purpose: "mms", contentType: image.type, sizeBytes: image.size });
    expect(mocks.upload).toHaveBeenCalledWith({ mediaId: "photo1" }, image);
    expect(mocks.send).toHaveBeenCalledWith({ from, to: peer, body: "", mediaIds: ["photo1"] });
    expect(mocks.refresh).toHaveBeenCalledTimes(1);
  });

  it("never uploads photos to a handle, and keeps the draft on upload failure", async () => {
    const view = render(page());
    fireEvent.change(screen.getByLabelText("Attachments"), { target: { files: [image] } });
    view.rerender(page("@camille"));
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    expect(mocks.create).not.toHaveBeenCalled();
    view.rerender(page());
    mocks.upload.mockRejectedValueOnce(new Error("offline"));
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByRole("alert")).toBeVisible();
    expect(screen.getByRole("button", { name: "Remove mimt.png" })).toBeVisible();
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("checks that the selected line is still active before creating any upload", async () => {
    render(page());
    fireEvent.change(screen.getByLabelText("Attachments"), { target: { files: [image] } });
    mocks.me.mockResolvedValueOnce({ account: { id: "a", plan: "business" }, numbers: [{ state: "released", e164: from }] });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByRole("alert")).toBeVisible();
    expect(mocks.create).not.toHaveBeenCalled();
    expect(mocks.send).not.toHaveBeenCalled();
  });

  it("rejects unsupported, empty, excessive and oversized images", () => {
    expect(validPhotos([new File(["x"], "x.svg", { type: "image/svg+xml" })])).toBe(false);
    expect(validPhotos([new File([], "x.png", { type: "image/png" })])).toBe(false);
    expect(validPhotos(Array(6).fill(image))).toBe(false);
    expect(validPhotos([image, new File([new ArrayBuffer(MMS_MAX_TOTAL_BYTES)], "x.png", { type: "image/png" })])).toBe(false);
  });

  it("does not display a sender-supplied external photo URL", () => {
    render(<I18nProvider initial="en"><Photo media={{ id: "x", contentType: image.type, url: "https://external.example/x", urlExpiresAt: null }} reload={() => {}} /></I18nProvider>);
    expect(screen.getByText("Attachment unavailable")).toBeVisible();
    expect(screen.queryByRole("img")).toBeNull();
  });

  it("matches previews without accents, formatted numbers, handles and replies", () => {
    const c: ConversationDto = { peer, ourNumber: from, lastMessageAt: "", lastMessage: { id: "m", direction: "inbound", preview: "Déjà là" } };
    expect(matchesConversation(c, "deja", true)).toBe(true);
    expect(matchesConversation(c, "(514) 555-01", false)).toBe(true);
    expect(matchesConversation({ ...c, peer: "@Camille" }, "@cam", true)).toBe(true);
    expect(matchesConversation({ ...c, lastMessage: { ...c.lastMessage, direction: "outbound" } }, "", true)).toBe(false);
    expect(matchesConversation(c, "zzz", false)).toBe(false);
  });
});
