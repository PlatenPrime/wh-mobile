import { AuthProvider } from "@/modules/auth/providers/auth-provider/auth-provider";
import { QueryProvider } from "./query-provider";
import { setupReactQueryOnlineManager } from "./react-query-online-manager";
import { ThemeProvider } from "./theme-provider";

setupReactQueryOnlineManager();

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QueryProvider>{children}</QueryProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};
