import { describe, expect, it, vi } from "vitest";
import { searchExactPublicNumbers } from "./publicInventory.js";
import { fallbackMessage } from "./numberSearch.js";

const number = (code: string) => ({ e164: "+1" + code + "5550100", region: null, locality: null });
const exact = { label: { fr: "438", en: "438" }, areaCodes: ["438"], numbers: [number("438")] };
const fallback = {
  from: "514", to: "438",
  message: { fr: fallbackMessage("514", "438", "fr"), en: fallbackMessage("514", "438", "en") },
};
const legacy = { ...exact, areaCodes: ["514"], fallback };
const old = { status: 400, code: "invalid_request" };
describe("anonymous inventory across current and previous servers", () => {
  it.each(["514x", "51", "514 ", "5140", "Montréal", "911", "999"])("never queries %s", async code => {
    const read = vi.fn();
    await expect(searchExactPublicNumbers(code, read)).rejects.toThrow();
    expect(read).not.toHaveBeenCalled();
  });
  it("only uses q after the older contract rejects a supported area", async () => {
    const read = vi.fn().mockRejectedValueOnce(old).mockResolvedValueOnce(exact);
    await expect(searchExactPublicNumbers("438", read)).resolves.toEqual(exact);
    expect(read.mock.calls).toEqual([[{ areaCode: "438" }], [{ q: "438" }]]);
  });
  it("does not pass suggested numbers or place names to the client", async () => {
    const read = vi.fn().mockRejectedValueOnce(old).mockResolvedValueOnce(legacy);
    await expect(searchExactPublicNumbers("514", read)).resolves.toEqual({
      areaCodes: ["514"], numbers: [], label: { fr: "514", en: "514" },
    });
  });
  it.each([429, 401, 403, 503, 502])("no second request after %i", async status => {
    const read = vi.fn().mockRejectedValue({ ...old, status });
    await expect(searchExactPublicNumbers("514", read)).rejects.toMatchObject({status});
    expect(read).toHaveBeenCalledTimes(1);
  });
  it("never treats a new server overlay as empty stock", async () => {
    await expect(searchExactPublicNumbers("514", async () => legacy)).rejects.toThrow();
  });
  it("stops between requests when cancelled", async () => {
    const controller = new AbortController();
    const read = vi.fn(async () => {controller.abort(); throw old;});
    await expect(searchExactPublicNumbers("514", read, controller.signal)).rejects.toThrow();
    expect(read).toHaveBeenCalledTimes(1);
  });
  it.each([
    { ...legacy, fallback: { ...fallback, message: { ...fallback.message, fr: "Service indisponible" } } },
    { ...legacy, numbers: [number("514")] }, { ...legacy, numbers: [] },
    { ...legacy, areaCodes: ["438"] }, { ...legacy, areaCodes: ["514","438"] },
    { ...legacy, fallback: { ...fallback, from: "450" } },
    { ...legacy, fallback: { ...fallback, to: "819" } },
    { ...exact, areaCodes: ["514"] },
  ])("fails closed if a legacy answer is ambiguous %#", async reply => {
    const read = vi.fn().mockRejectedValueOnce(old).mockResolvedValueOnce(reply);
    await expect(searchExactPublicNumbers("514", read)).rejects.toThrow();
    expect(read).toHaveBeenCalledTimes(2);
  });
});
