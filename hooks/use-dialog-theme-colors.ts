import { useThemeColors } from "@/hooks/use-theme-colors";
import { useMemo } from "react";

export interface DialogThemeColors {
  bgColor: string;
  textColor: string;
  borderColor: string;
}

/**
 * Хук для получения цветов темы для диалогов
 * Возвращает bgColor, textColor и borderColor в зависимости от текущей темы
 */
export function useDialogThemeColors(): DialogThemeColors {
  const colors = useThemeColors();

  return useMemo(
    () => ({
      bgColor: colors.dialog.bg,
      textColor: colors.dialog.text,
      borderColor: colors.dialog.border,
    }),
    [colors],
  );
}
