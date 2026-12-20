export const FONT_FAMILY = {
  regular: "PlusJakartaSans_400Regular",
  medium: "PlusJakartaSans_500Medium",
  semibold: "PlusJakartaSans_600SemiBold",
  bold: "PlusJakartaSans_700Bold",
} as const;

export type FontWeightRole = keyof typeof FONT_FAMILY;

export const TEXT_ROLE_CLASS = {
  display: "bg-transparent text-[28px] font-bold leading-8 text-typography-900",
  screenTitle:
    "bg-transparent text-[20px] font-semibold leading-7 text-typography-900",
  sectionTitle:
    "bg-transparent text-[18px] font-semibold leading-6 text-typography-900",
  cardTitle:
    "bg-transparent text-base font-semibold leading-6 text-typography-900",
  body: "bg-transparent text-sm font-normal leading-5 text-typography-900",
  bodyStrong:
    "bg-transparent text-sm font-semibold leading-5 text-typography-900",
  label: "bg-transparent text-xs font-medium leading-4 text-typography-700",
  caption: "bg-transparent text-xs font-normal leading-4 text-typography-500",
  button: "bg-transparent text-sm font-semibold leading-5 text-typography-900",
  tab: "bg-transparent text-xs font-medium leading-4 text-typography-500",
  default: "bg-transparent text-sm font-normal leading-5 text-typography-900",
  defaultSemiBold:
    "bg-transparent text-sm font-semibold leading-5 text-typography-900",
  title: "bg-transparent text-base font-semibold leading-6 text-typography-900",
  subtitle:
    "bg-transparent text-[18px] font-semibold leading-6 text-typography-900",
  link: "bg-transparent text-sm font-medium leading-5 text-info-600",
} as const;

export type TextRole = keyof typeof TEXT_ROLE_CLASS;

export const TEXT_ROLE_FONT: Record<TextRole, string> = {
  display: FONT_FAMILY.bold,
  screenTitle: FONT_FAMILY.semibold,
  sectionTitle: FONT_FAMILY.semibold,
  cardTitle: FONT_FAMILY.semibold,
  body: FONT_FAMILY.regular,
  bodyStrong: FONT_FAMILY.semibold,
  label: FONT_FAMILY.medium,
  caption: FONT_FAMILY.regular,
  button: FONT_FAMILY.semibold,
  tab: FONT_FAMILY.medium,
  default: FONT_FAMILY.regular,
  defaultSemiBold: FONT_FAMILY.semibold,
  title: FONT_FAMILY.semibold,
  subtitle: FONT_FAMILY.semibold,
  link: FONT_FAMILY.medium,
};

export const INPUT_FONT_SIZE = {
  sm: 14,
  md: 16,
  lg: 16,
  xl: 16,
} as const;
