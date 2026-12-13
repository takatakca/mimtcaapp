import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { I18nProvider } from "../../i18n/I18nProvider";
import { AiReceptionist } from "./AiReceptionist";

const state = vi.hoisted(() => ({ request: vi.fn(), directory: vi.fn() }));
vi.mock("../../api/client", () => ({ api: { aiReceptionist: state.request }, setApiLocale: vi.fn() }));
vi.mock("./shared", () => ({
  useBusiness: () => ({ canAdmin: false, id: "company", biz: { role: "member" } }),
  useDirectory: state.directory,
}));

it.each(["fr", "en"] as const)("explains access without a manager request on a member deep link (%s)", (lang) => {
  render(<I18nProvider initial={lang}><AiReceptionist /></I18nProvider>);
  expect(screen.getByRole("status")).toHaveTextContent(lang === "fr" ? /propriétaires et les administrateurs/ : /owners and admins/);
  expect(state.request).not.toHaveBeenCalled();
  expect(state.directory).not.toHaveBeenCalled();
});
