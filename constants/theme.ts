/**
 * Семантические цвета приложения.
 *
 * Источник истины для Tailwind-токенов: `constants/color-config.ts`.
 * Этот файл отдаёт hex для RN API, которым нужны конкретные значения
 * (Switch, dialog, tab bar, иконки).
 */

import { Platform } from "react-native";

export const SemanticColors = {
  primary: {
    light: "#1154D4",
    dark: "#2F89FE",
  },

  info: {
    light: "#209CE6",
    dark: "#68BDFF",
  },

  glow: {
    border: "#68BDFF",
    shadow: "#68BDFF",
  },

  status: {
    critical: "#D0304C",
    limited: "#DC8C20",
  },

  destructive: "#D0304C",

  disabled: "#6E88AC",

  placeholder: {
    light: "#567096",
    dark: "#8CAACE",
  },

  white: "#ffffff",

  black: "#001020",

  dialog: {
    bg: {
      light: "#F7FAFE",
      dark: "#0C1728",
    },
    border: {
      light: "#8CB4DC",
      dark: "#4882BE",
    },
    text: {
      light: "#0C1728",
      dark: "#E8EEF8",
    },
  },

  error: {
    border: "#D0304C",
    text: "#D0304C",
    bg: {
      light: "#FEECEF",
      dark: "#401420",
    },
  },

  icon: {
    warehouse: "#2F89FE",
    money: "#1C8864",
    orange: "#B97600",
  },

  switch: {
    track: {
      false: {
        light: "#BACEE6",
        dark: "#183050",
      },
      true: {
        light: "#1154D4",
        dark: "#2F89FE",
      },
    },
    thumb: "#ffffff",
  },

  card: {
    bg: {
      light: "#F7FAFE",
      dark: "#0C1728",
    },
    border: {
      light: "#BAD2EC",
      dark: "#285080",
    },
    text: {
      light: "#0C1728",
      dark: "#E8EEF8",
    },
  },

  sidebar: {
    border: {
      light: "#BAD2EC",
      dark: "#285080",
    },
  },

  shadow: {
    color: "#001020",
    backdrop: "rgba(0, 16, 32, 0.55)",
    backdropDark: "rgba(0, 8, 20, 0.82)",
  },

  /**
   * Акценты для статусных иконок. Навигация и хабы используют primary.
   */
  iconColors: {
    red: "#D0304C",
    orange: "#C47410",
    amber: "#DC8C20",
    yellow: "#DC8C20",
    lime: "#1C8864",
    green: "#1C8864",
    emerald: "#1C8864",
    teal: "#209CE6",
    cyan: "#68BDFF",
    sky: "#2F89FE",
    blue: "#1154D4",
    indigo: "#1154D4",
    violet: "#2F89FE",
    purple: "#2F89FE",
    fuchsia: "#68BDFF",
    pink: "#D0304C",
    rose: "#D0304C",
  },
} as const;

export type ThemeMode = "light" | "dark";

/** Resolved semantic tokens for one appearance mode (stable reference per mode). */
export type ThemeColors = {
  mode: ThemeMode;
  primary: string;
  info: string;
  destructive: string;
  disabled: string;
  white: string;
  black: string;
  placeholder: string;
  dialog: {
    bg: string;
    border: string;
    text: string;
  };
  error: {
    border: string;
    text: string;
    bg: string;
  };
  icon: typeof SemanticColors.icon;
  switch: {
    trackFalse: string;
    trackTrue: string;
    thumb: string;
  };
  card: {
    bg: string;
    border: string;
    text: string;
  };
  sidebar: {
    border: string;
  };
  shadow: typeof SemanticColors.shadow;
  iconColors: typeof SemanticColors.iconColors;
  text: {
    primary: string;
    icon: string;
  };
  static: typeof SemanticColors;
};

function buildThemeColors(mode: ThemeMode): ThemeColors {
  return {
    mode,
    primary: SemanticColors.primary[mode],
    info: SemanticColors.info[mode],
    destructive: SemanticColors.destructive,
    disabled: SemanticColors.disabled,
    white: SemanticColors.white,
    black: SemanticColors.black,
    placeholder: SemanticColors.placeholder[mode],
    dialog: {
      bg: SemanticColors.dialog.bg[mode],
      border: SemanticColors.dialog.border[mode],
      text: SemanticColors.dialog.text[mode],
    },
    error: {
      border: SemanticColors.error.border,
      text: SemanticColors.error.text,
      bg: SemanticColors.error.bg[mode],
    },
    icon: SemanticColors.icon,
    switch: {
      trackFalse: SemanticColors.switch.track.false[mode],
      trackTrue: SemanticColors.switch.track.true[mode],
      thumb: SemanticColors.switch.thumb,
    },
    card: {
      bg: SemanticColors.card.bg[mode],
      border: SemanticColors.card.border[mode],
      text: SemanticColors.card.text[mode],
    },
    sidebar: {
      border: SemanticColors.sidebar.border[mode],
    },
    shadow: SemanticColors.shadow,
    iconColors: SemanticColors.iconColors,
    text: {
      primary: SemanticColors.card.text[mode],
      icon: SemanticColors.placeholder[mode],
    },
    static: SemanticColors,
  };
}

const resolvedLight = buildThemeColors("light");
const resolvedDark = buildThemeColors("dark");

/** Pick a prebuilt color snapshot — no allocation on theme switch. */
export function resolveSemanticColors(mode: ThemeMode): ThemeColors {
  return mode === "dark" ? resolvedDark : resolvedLight;
}

export const Fonts = Platform.select({
  ios: {
    sans: "PlusJakartaSans_400Regular",
    serif: "ui-serif",
    rounded: "PlusJakartaSans_400Regular",
    mono: "ui-monospace",
  },
  default: {
    sans: "PlusJakartaSans_400Regular",
    serif: "serif",
    rounded: "PlusJakartaSans_400Regular",
    mono: "monospace",
  },
  web: {
    sans: "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'Plus Jakarta Sans', system-ui, sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
