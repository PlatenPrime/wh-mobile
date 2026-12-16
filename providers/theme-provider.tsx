import { resolveSemanticColors, type ThemeColors } from "@/constants/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useColorScheme as useRNColorScheme } from "react-native";

type Theme = "dark" | "light" | "system";

type ThemeProviderProps = {
  children: ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: "dark" | "light";
  colors: ThemeColors;
};

export const ThemeProviderContext = createContext<
  ThemeProviderState | undefined
>(undefined);

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "mobile-ui-theme",
  ...props
}: ThemeProviderProps) {
  const systemColorScheme = useRNColorScheme();
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem(storageKey);
        if (
          savedTheme &&
          (savedTheme === "light" ||
            savedTheme === "dark" ||
            savedTheme === "system")
        ) {
          setThemeState(savedTheme as Theme);
        }
      } catch (error) {
        console.error("Ошибка загрузки темы:", error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadTheme();
  }, [storageKey]);

  const setTheme = useCallback(
    async (newTheme: Theme) => {
      try {
        await AsyncStorage.setItem(storageKey, newTheme);
        setThemeState(newTheme);
      } catch (error) {
        console.error("Ошибка сохранения темы:", error);
      }
    },
    [storageKey],
  );

  const resolvedTheme: "dark" | "light" =
    theme === "system"
      ? systemColorScheme === "dark"
        ? "dark"
        : "light"
      : theme;

  const colors = useMemo(
    () => resolveSemanticColors(resolvedTheme),
    [resolvedTheme],
  );

  const value = useMemo<ThemeProviderState>(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
      colors,
    }),
    [theme, setTheme, resolvedTheme, colors],
  );

  if (!isLoaded) {
    return null;
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined) {
    throw new Error("useTheme должен использоваться в пределах ThemeProvider");
  }

  return context;
};
