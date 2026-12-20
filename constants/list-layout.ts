import { Platform } from "react-native";

/** Shared vertical rhythm for warehouse / arts / asks list screens. */
const LIST_BOTTOM_PADDING_CLASS = Platform.OS === "ios" ? "pb-28" : "pb-10";

export const LIST_CONTENT_CLASS = `px-3 pt-3 ${LIST_BOTTOM_PADDING_CLASS}`;
export const LIST_ITEM_WRAPPER_CLASS = "mb-3";
export const LIST_CARD_PADDING_CLASS = "p-4";
export const LIST_STACK_GAP_CLASS = "gap-3";
export const ASKS_LIST_CONTENT_CLASS =
  Platform.OS === "ios" ? "gap-2 px-2 pt-2 pb-28" : "gap-2 px-2 pt-2 pb-10";
