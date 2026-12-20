import { hasAnyRole as checkAnyRole, hasRoleAccess } from "@/constants/roles";
import {
  clearUnauthorizedLock,
  setUnauthorizedHandler,
} from "@/lib/api/http-client";
import * as api from "@/modules/auth/api/services/index";
import { getItem, removeItem, setItem } from "@/modules/auth/utils/storage";
import { queryClient } from "@/providers/query-provider";
import { createContext, useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import type {
  AuthContextType,
  AuthProviderProps,
  RegisterData,
  RoleType,
  UpdateUserData,
  User,
} from "../../api/types";
import { isTokenExpired } from "../../utils/token";

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

// Define the expected API response type
type AuthApiResponse = {
  user: User;
  token: string;
};

function isAuthApiResponse(obj: unknown): obj is AuthApiResponse {
  return (
    typeof obj === "object" && obj !== null && "user" in obj && "token" in obj
  );
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const isLoggingOut = useRef(false);
  const hasHydratedAuth = useRef(false);
  const router = useRouter();

  const persistSession = useCallback(
    async (nextUser: User, nextToken: string) => {
      await setItem("auth_token", nextToken);
      await setItem("auth_user", nextUser);
    },
    [],
  );

  // Load token from auth storage on mount and validate
  useEffect(() => {
    const loadAuthData = async () => {
      const storedToken = await getItem("auth_token");
      const storedUser = await getItem("auth_user");

      if (storedToken && storedUser) {
        // Проверяем, не истек ли токен
        if (isTokenExpired(storedToken)) {
          // Токен истек - очищаем данные
          await removeItem("auth_token");
          await removeItem("auth_user");
          setToken(null);
          setUser(null);
        } else {
          // Токен валиден - загружаем данные
          setToken(storedToken);
          setUser(storedUser);
        }
      }

      hasHydratedAuth.current = true;
      setIsLoading(false);
    };

    void loadAuthData();
  }, []);

  // Persist session after hydration so the initial null state cannot wipe storage
  useEffect(() => {
    const saveAuthData = async () => {
      if (!hasHydratedAuth.current || isLoggingOut.current) return;
      if (token && user) {
        await persistSession(user, token);
      } else {
        await removeItem("auth_token");
        await removeItem("auth_user");
      }
    };

    void saveAuthData();
  }, [token, user, persistSession]);

  const login = useCallback(
    async (username: string, password: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await api.login(username, password);
        if (isAuthApiResponse(data)) {
          await persistSession(data.user, data.token);
          setUser(data.user);
          setToken(data.token);
          // Редирект на tabs после успешного входа
          router.replace("/(tabs)");
        } else {
          throw new Error("Невірна відповідь сервера при вході");
        }
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Сталася невідома помилка");
        }
        setUser(null);
        setToken(null);
      } finally {
        setIsLoading(false);
      }
    },
    [persistSession, router],
  );

  const register = useCallback(
    async (data: RegisterData) => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await api.register(data);
        if (
          typeof res === "object" &&
          res !== null &&
          "user" in res &&
          data.password
        ) {
          await login(data.username, data.password);
        }
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Сталася невідома помилка");
        }
      } finally {
        setIsLoading(false);
      }
    },
    [login],
  );

  const logout = useCallback(async () => {
    if (isLoggingOut.current) {
      return;
    }
    isLoggingOut.current = true;
    try {
      setUser(null);
      setToken(null);
      setError(null);
      await removeItem("auth_token");
      await removeItem("auth_user");
      queryClient.clear();
      console.log("Logout: cleared auth storage");
      router.replace("/login");
    } finally {
      // Unlock 401 coalescing only after session clear finishes.
      clearUnauthorizedLock();
      setTimeout(() => {
        isLoggingOut.current = false;
      }, 100); // allow state to settle
    }
  }, [router]);

  // Any authenticated API 401 → clear session and open login
  useEffect(() => {
    setUnauthorizedHandler(() => {
      void logout();
    });
    return () => {
      setUnauthorizedHandler(null);
    };
  }, [logout]);

  const updateUser = useCallback(
    async (data: UpdateUserData) => {
      if (!user || !token) return;
      setIsLoading(true);
      setError(null);
      try {
        const res = await api.updateUser(user._id, data, token);
        if (isAuthApiResponse(res)) {
          const nextToken = res.token || token;
          await persistSession(res.user, nextToken);
          setUser(res.user);
          setToken(nextToken);
        } else {
          throw new Error(
            "Невірна відповідь сервера при оновленні користувача",
          );
        }
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Сталася невідома помилка");
        }
      } finally {
        setIsLoading(false);
      }
    },
    [persistSession, user, token],
  );

  const fetchCurrentUser = useCallback(async () => {
    if (!user || !token) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await api.getMe(user._id, token);
      if (isAuthApiResponse(res)) {
        const nextToken = res.token || token;
        await persistSession(res.user, nextToken);
        setUser(res.user);
        setToken(nextToken);
      } else {
        throw new Error("Невірна відповідь сервера при отриманні користувача");
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Сталася невідома помилка");
      }
      logout();
    } finally {
      setIsLoading(false);
    }
  }, [persistSession, user, token, logout]);

  /**
   * Проверяет, имеет ли пользователь требуемую роль (с учетом иерархии)
   *
   * @param requiredRole - Минимальная требуемая роль
   * @returns true если у пользователя достаточно прав
   */
  const hasRole = useCallback(
    (requiredRole: RoleType): boolean => {
      if (!user || !user.role) return false;
      return hasRoleAccess(user.role, requiredRole);
    },
    [user],
  );

  /**
   * Проверяет, имеет ли пользователь хотя бы одну из указанных ролей
   *
   * @param allowedRoles - Массив разрешенных ролей
   * @returns true если пользователь имеет одну из ролей
   */
  const hasAnyRole = useCallback(
    (allowedRoles: RoleType[]): boolean => {
      if (!user || !user.role) return false;
      return checkAnyRole(user.role, allowedRoles);
    },
    [user],
  );

  const isAuthenticated = !!(user && token && !isTokenExpired(token));

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        error,
        login,
        register,
        logout,
        updateUser,
        fetchCurrentUser,
        hasRole,
        hasAnyRole,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
