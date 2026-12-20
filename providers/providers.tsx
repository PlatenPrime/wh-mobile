import { AuthProvider } from "@/modules/auth/providers/auth-provider/auth-provider";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { QueryProvider } from "./query-provider";
import { setupReactQueryOnlineManager } from "./react-query-online-manager";
import { ThemeProvider } from "./theme-provider";

setupReactQueryOnlineManager();

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <KeyboardProvider>
      <ThemeProvider>
        <AuthProvider>
          <QueryProvider>{children}</QueryProvider>
        </AuthProvider>
      </ThemeProvider>
    </KeyboardProvider>
  );
};
