import type { RoleType } from "@/constants/roles";
import type { Href } from "expo-router";

export type HeaderActionVariant =
  "default" | "destructive" | "super-destructive";

export type HeaderActionPlacement = "end";

export interface HeaderActionConfirmation {
  title: string;
  message: string;
  confirmLabel?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: Href;
}

export type HeaderActionIconColor =
  | "red"
  | "orange"
  | "amber"
  | "yellow"
  | "lime"
  | "green"
  | "emerald"
  | "teal"
  | "cyan"
  | "sky"
  | "blue"
  | "indigo"
  | "violet"
  | "purple"
  | "fuchsia"
  | "pink"
  | "rose"
  | "default";

export type HeaderActionTextColor =
  | "red"
  | "orange"
  | "amber"
  | "yellow"
  | "lime"
  | "green"
  | "emerald"
  | "teal"
  | "cyan"
  | "sky"
  | "blue"
  | "indigo"
  | "violet"
  | "purple"
  | "fuchsia"
  | "pink"
  | "rose"
  | "default";

export interface HeaderAction {
  id: string;
  label: string;
  icon?: string;
  iconColor?: HeaderActionIconColor;
  textColor?: HeaderActionTextColor;
  variant?: HeaderActionVariant;
  /** Pins the action to the bottom of the header menu, after destructive groups. */
  placement?: HeaderActionPlacement;
  /** Minimum role required to show this action in the header menu. */
  minRole?: RoleType;
  /** When set, the menu shows a shared confirm dialog before calling onClick. */
  confirmation?: HeaderActionConfirmation;
  onClick: () => void | Promise<void>;
}

export interface HeaderActionsContextValue {
  actions: HeaderAction[];
  registerAction: (action: HeaderAction) => void;
  unregisterAction: (id: string) => void;
  clearActions: () => void;
}
