import { NUMBER_PLACES, QUEBEC_AREA_CODES } from "@mimt/shared";
import type { Lang } from "../i18n/core";
import { sortAreaCodes } from "./onboarding";

export const numberRegionCodes = sortAreaCodes(QUEBEC_AREA_CODES);

function normalizePlace(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s_-]+/g, "");
}

/** Local suggestions only. Never send a search term to the carrier or widen the Québec inventory. */
export function numberRegions(query: string, lang: Lang) {
  const value = query.trim();
  const digits = value.match(/^\(?(\d{1,3})\)?$/)?.[1];
  const key = normalizePlace(value);
  const byPlace = value.length > 0 && !digits;
  const places = Object.values(NUMBER_PLACES).filter(({ label, areaCodes }) =>
    areaCodes.some((code) => numberRegionCodes.includes(code)) &&
    (!byPlace || (key && [label.fr, label.en].some((name) => normalizePlace(name).startsWith(key)))),
  );
  const codes = numberRegionCodes.filter((code) => digits ? code.startsWith(digits)
    : !byPlace || places.some((place) => place.areaCodes.includes(code)));
  return {
    codes,
    places: byPlace ? places.map((place) => place.label[lang]) : [],
  };
}
