import { AuthAtmosphere } from "@/components/shared/auth-atmosphere";
import { GlassCard } from "@/components/shared/glass-card";
import {
  ThemedBox,
  ThemedButton,
  ThemedInput,
  ThemedInputField,
  ThemedScrollView,
  ThemedText,
} from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { useTheme } from "@/providers/theme-provider";
import type { UseFormReturn } from "react-hook-form";
import { Controller } from "react-hook-form";
import { ActivityIndicator } from "react-native";
import type { RegisterFormValues } from "./schema";

export interface RegisterFormViewProps {
  form: UseFormReturn<RegisterFormValues>;
  isLoading: boolean;
  error: string | null;
  onSubmit: (data: RegisterFormValues) => void;
}

export function RegisterFormView({
  form,
  isLoading,
  error,
  onSubmit,
}: RegisterFormViewProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = form;
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "dark" ? "dark" : "light";
  const placeholder = SemanticColors.placeholder[theme];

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
            Реєстрація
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
                    autoComplete="new-password"
                    secureTextEntry
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    editable={!isLoading}
                  />
                </ThemedInput>
              )}
            />
            {errors.password && (
              <ThemedText type="caption" className="text-error-600">
                {errors.password.message}
              </ThemedText>
            )}
          </ThemedBox>

          <ThemedBox className="gap-2">
            <ThemedText type="label">Повне ім&apos;я</ThemedText>
            <Controller
              control={control}
              name="fullname"
              render={({ field: { onChange, onBlur, value } }) => (
                <ThemedInput>
                  <ThemedInputField
                    placeholder="Введіть повне ім'я"
                    placeholderTextColor={placeholder}
                    autoComplete="name"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    editable={!isLoading}
                  />
                </ThemedInput>
              )}
            />
            {errors.fullname && (
              <ThemedText type="caption" className="text-error-600">
                {errors.fullname.message}
              </ThemedText>
            )}
          </ThemedBox>

          <ThemedBox className="gap-2">
            <ThemedText type="label">Роль (необов&apos;язково)</ThemedText>
            <Controller
              control={control}
              name="role"
              render={({ field: { onChange, onBlur, value } }) => (
                <ThemedInput>
                  <ThemedInputField
                    placeholder="USER, ADMIN, PRIME"
                    placeholderTextColor={placeholder}
                    autoCapitalize="characters"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    editable={!isLoading}
                  />
                </ThemedInput>
              )}
            />
          </ThemedBox>

          <ThemedBox className="gap-2">
            <ThemedText type="label">Telegram (необов&apos;язково)</ThemedText>
            <Controller
              control={control}
              name="telegram"
              render={({ field: { onChange, onBlur, value } }) => (
                <ThemedInput>
                  <ThemedInputField
                    placeholder="Введіть telegram"
                    placeholderTextColor={placeholder}
                    autoCapitalize="none"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    editable={!isLoading}
                  />
                </ThemedInput>
              )}
            />
          </ThemedBox>

          <ThemedBox className="gap-2">
            <ThemedText type="label">URL фото (необов&apos;язково)</ThemedText>
            <Controller
              control={control}
              name="photo"
              render={({ field: { onChange, onBlur, value } }) => (
                <ThemedInput>
                  <ThemedInputField
                    placeholder="https://example.com/photo.jpg"
                    placeholderTextColor={placeholder}
                    autoCapitalize="none"
                    keyboardType="url"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    editable={!isLoading}
                  />
                </ThemedInput>
              )}
            />
            {errors.photo && (
              <ThemedText type="caption" className="text-error-600">
                {errors.photo.message}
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
                Зареєструватися
              </ThemedText>
            )}
          </ThemedButton>
        </GlassCard>
      </ThemedScrollView>
    </AuthAtmosphere>
  );
}
