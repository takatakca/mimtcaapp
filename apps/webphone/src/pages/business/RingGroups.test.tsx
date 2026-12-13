import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { I18nProvider } from "../../i18n/I18nProvider";
import { RingGroups } from "./RingGroups";

const create = vi.hoisted(() => vi.fn());
vi.mock("../../api/client", () => ({
  api: {
    extensions: async () => ({ extensions: [{ id: "ext", number: "101", displayName: "Service", userId: "agent" }] }),
    ringGroups: async () => ({ ringGroups: [] }),
    ivrMenus: async () => ({ menus: [] }),
    schedules: async () => ({ schedules: [] }),
    businessAudio: async () => ({ assets: [] }),
    createRingGroup: create,
  },
  setApiLocale: vi.fn(),
}));
vi.mock("./shared", async (importOriginal) => ({
  ...await importOriginal<typeof import("./shared")>(),
  useBusiness: () => ({ id: "company", canAdmin: true }),
}));

it.each([5, 120])("accepts a ring time of %i seconds without limiting queue wait to 120", async (timeoutS) => {
  create.mockClear();
  create.mockImplementationOnce(async (_, body) => ({ ...body, id: "group" }));
  render(<I18nProvider initial="fr"><RingGroups /></I18nProvider>);
  await screen.findByText("Aucun groupe", { exact: false });
  fireEvent.click(screen.getByRole("button", { name: "Ajouter un groupe" }));
  fireEvent.change(screen.getByLabelText("Nom du groupe"), { target: { value: "Ventes" } });
  fireEvent.change(screen.getByLabelText("Numéro du groupe"), { target: { value: "201" } });
  fireEvent.click(screen.getByLabelText(/101 · Service/));
  fireEvent.click(screen.getByLabelText(/Activer la file/));
  const wait = screen.getByLabelText(/Durée cible avant débordement/);
  expect(wait).toHaveValue(300);
  expect(wait).toHaveAttribute("max", "1800");
  const timeout = screen.getByLabelText(/Durée totale de sonnerie/);
  const save = screen.getByRole("button", { name: "Enregistrer" });
  for (const value of ["4", "121", "60.5"]) {
    fireEvent.change(timeout, { target: { value } });
    fireEvent.click(save);
    expect(create).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("Durée de sonnerie invalide");
  }
  expect(timeout).toHaveAttribute("min", "5");
  expect(timeout).toHaveAttribute("max", "120");
  fireEvent.change(timeout, { target: { value: String(timeoutS) } });
  fireEvent.click(save);
  expect(await screen.findByText(/Ventes · 201/)).toBeVisible();
  expect(create).toHaveBeenCalledWith("company", expect.objectContaining({
    timeoutS,
    queue: expect.objectContaining({ enabled: true, maxWaitS: 300 }),
  }));
});
