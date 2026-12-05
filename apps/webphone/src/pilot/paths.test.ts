import { afterEach, describe, expect, it, vi } from "vitest";
import { highlight } from "./paths";

describe("highlight", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("stops polling quietly when the document goes away (page closed, test environment torn down)", async () => {
    vi.useFakeTimers();
    document.body.innerHTML = "<main id='main'></main>";
    const pending = highlight("absent", { timeoutMs: 3000 });
    vi.stubGlobal("document", undefined);
    // Before the fix this tick threw « document is not defined ».
    vi.advanceTimersByTime(200);
    await expect(pending).resolves.toBeNull();
  });

  it("still finds and pulses a target that renders later", async () => {
    vi.useFakeTimers();
    document.body.innerHTML = "<main id='main'></main>";
    const pending = highlight("cible");
    document.getElementById("main")!.innerHTML = "<div data-pilot='cible'>x</div>";
    vi.advanceTimersByTime(150);
    const el = await pending;
    expect(el?.dataset.pilot).toBe("cible");
    expect(el?.classList.contains("pilot-pulse")).toBe(true);
  });
});
