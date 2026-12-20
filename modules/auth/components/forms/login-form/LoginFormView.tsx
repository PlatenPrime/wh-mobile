import { AuthAtmosphere } from "@/components/shared/auth-atmosphere";
import { GlassCard } from "@/components/shared/glass-card";
import {
  ThemedBox,
  ThemedButton,
  ThemedInput,
  ThemedInputField,
  ThemedInputIcon,
  ThemedInputSlot,
  ThemedScrollView,
  ThemedText,
} from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { useIconColor } from "@/hooks/use-icon-color";
import { useTheme } from "@/providers/theme-provider";
import type { UseFormReturn } from "react-hook-form";
import { Controller } from "react-hook-form";
import { ActivityIndicator } from "react-native";
import type { LoginFormValues } from "./schema";

export interface LoginFormViewProps {
  form: UseFormReturn<LoginFormValues>;
  showPassword: boolean;
  onTogglePassword: () => void;
  isLoading: boolean;
  error: string | null;
  onSubmit: (data: LoginFormValues) => void;
}

export function LoginFormView({
  form,
  showPassword,
  onTogglePassword,
  isLoading,
  error,
  onSubmit,
}: LoginFormViewProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = form;
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const placeholder = SemanticColors.placeholder[theme];
  const iconColor = useIconColor();

  return (
    <AuthAtmosphere>
      <ThemedScrollView
        contentContainerClassName="flex-1 justify-center items-center p-6"
        keyboardShouldPersistTaps="handled"
      >
        <GlassCard className="w-full max-w-sm gap-4 p-6">
          <ThemedText type="caption" className="text-center text-info-500">
            BTrade Warehouse App
          </ThemedText>
          <ThemedText type="display" className="text-center">
            Авторизація
          </ThemedText>

          {errors.root && (
            <ThemedBox className="rounded-2xl border border-error-300 bg-background-error p-3">
              <ThemedText type="body" className="text-error-700">
                {errors.root.message}
              </ThemedText>
            </ThemedBox>
          )}

          {error && (
            <ThemedBox className="rounded-2xl border border-error-300 bg-background-error p-3">
              <ThemedText type="body" className="text-error-700">
                {error}
              </ThemedText>
            </ThemedBox>
          )}

          <ThemedBox className="gap-2">
            <ThemedText type="label">Логін</ThemedText>
            <Controller
              control={control}
              name="username"
              render={({ field: { onChange, onBlur, value } }) => (
                <ThemedInput>
                  <ThemedInputField
                    placeholder="Введіть логін"
                    placeholderTextColor={placeholder}
                    autoComplete="username"
                    autoCapitalize="none"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    editable={!isLoading}
                  />
                </ThemedInput>
              )}
            />
            {errors.username && (
              <ThemedText type="caption" className="text-error-600">
                {errors.username.message}
              </ThemedText>
            )}
          </ThemedBox>

          <ThemedBox className="gap-2">
            <ThemedText type="label">Пароль</ThemedText>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <ThemedInput>
                  <ThemedInputField
                    placeholder="Введіть пароль"
                    placeholderTextColor={placeholder}
                    autoComplete="current-password"
                    secureTextEntry={!showPassword}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    editable={!isLoading}
                  />
                  <ThemedInputSlot onPress={onTogglePassword}>
                    <ThemedInputIcon
                      family="FontAwesome5"
                      name={showPassword ? "eye" : "eye-slash"}
                      size={22}
                      color={iconColor}
                    />
                  </ThemedInputSlot>
                </ThemedInput>
              )}
            />
            {errors.password && (
              <ThemedText type="caption" className="text-error-600">
                {errors.password.message}
              </ThemedText>
            )}
          </ThemedBox>

          <ThemedButton
            className="w-full"
            onPress={handleSubmit(onSubmit)}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={SemanticColors.white} />
            ) : (
              <ThemedText type="button" lightColor={SemanticColors.white}>
                Вхід
              </ThemedText>
            )}
          </ThemedButton>
        </GlassCard>
      </ThemedScrollView>
    </AuthAtmosphere>
  );
}
