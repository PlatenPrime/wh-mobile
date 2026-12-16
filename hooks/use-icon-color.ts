import { useThemeColors } from "@/hooks/use-theme-colors";

/**
 * Хук для получения цвета иконки в зависимости от текущей темы
 *
 * Цвет соответствует Tailwind классу text-typography-500
 * @returns Цвет иконки для текущей темы
 */
export function useIconColor(): string {
  return useThemeColors().text.icon;
}
