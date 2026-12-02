import {
  SERP_DEPTH,
  type SerpEntryItem,
  type SerpKeywordPlacement,
  type Store,
} from "@asobeast/shared";
import { SECOND_FIELD_NAMES, secondTextOf } from "./listing-line";
import type { MessageTranslator } from "@/i18n/translator";
import type { SerpRole } from "./serp-csv";

export const PLACEMENT_LABELS: Record<SerpKeywordPlacement, string> = {
  title: "Title",
  subtitle: "Subtitle",
  both: "Title and subtitle",
  split: "Split across title and subtitle",
  none: "Neither",
};

const PLAY_PLACEMENT_LABELS: Record<SerpKeywordPlacement, string> = {
  title: "Title",
  subtitle: "Short description",
  both: "Title and short description",
  split: "Split across title and short description",
  none: "Neither",
};

const placementLabels = (store: Store) =>
  store === "GOOGLE_PLAY" ? PLAY_PLACEMENT_LABELS : PLACEMENT_LABELS;

function placementLabel(
  store: Store,
  placement: SerpKeywordPlacement,
  t?: MessageTranslator,
): string {
  if (!t) return placementLabels(store)[placement];
  const second =
    store === "GOOGLE_PLAY"
      ? t("serp.row.shortDescription")
      : t("serp.row.subtitle");
  switch (placement) {
    case "title":
      return t("serp.row.title");
    case "subtitle":
      return second;
    case "both":
      return store === "GOOGLE_PLAY"
        ? t("serp.row.bothShort")
        : t("serp.row.bothSubtitle");
    case "split":
      return store === "GOOGLE_PLAY"
        ? t("serp.row.splitShort")
        : t("serp.row.splitSubtitle");
    default:
      return t("serp.row.none");
  }
}

export interface KeywordInLabel {
  label: string;
  note: string | null;
}

type Judged = Pick<
  SerpEntryItem,
  "placement" | "subtitle" | "shortDescription"
>;

export function keywordInLabel(
  entry: Judged,
  store: Store,
  t?: MessageTranslator,
): KeywordInLabel {
  if (entry.placement) {
    return { label: placementLabel(store, entry.placement, t), note: null };
  }
  return {
    label: t ? t("serp.row.notInTitle") : "Not in the title",
    note:
      secondTextOf(entry, store) === undefined
        ? t
          ? t("serp.row.secondFieldNotKnown", {
              field: SECOND_FIELD_NAMES[store],
            })
          : `${SECOND_FIELD_NAMES[store]} not known`
        : null,
  };
}

export const isOutlier = (
  entry: Judged & Pick<SerpEntryItem, "position">,
  role: SerpRole,
): boolean =>
  entry.placement === "none" &&
  entry.position <= SERP_DEPTH &&
  role === "competitor";
