import {
  ThemedButton,
  ThemedText as ThemedButtonText,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedView } from "@/components/themed/themed-view";
import { ApiError } from "@/lib/api/api-error";
import {
  classifyApiError,
  type ApiErrorKind,
  type ClassifiedApiError,
} from "@/lib/api/classify-api-error";
import { cn } from "@/lib/utils";
import { useRouter } from "expo-router";
import { Text } from "react-native";

export interface ErrorViewProps {
  /** Thrown query/mutation error — classified internally. */
  error?: unknown;
  /** Pre-classified kind when `error` is omitted. */
  kind?: ApiErrorKind;
  title?: string;
  message?: string;
  /** Override classifier retryable flag. */
  retryable?: boolean;
  onRetry?: () => void;
  className?: string;
  compact?: boolean;
}

function kindToStatus(kind: ApiErrorKind): number {
  switch (kind) {
    case "network":
      return 0;
    case "unauthorized":
      return 401;
    case "forbidden":
      return 403;
    case "not_found":
      return 404;
    case "timeout":
      return 408;
    case "server":
      return 500;
    default:
      return 400;
  }
}

function resolveClassification(props: ErrorViewProps): ClassifiedApiError {
  const classified =
    props.error !== undefined
      ? classifyApiError(props.error)
      : classifyApiError(
          props.kind === "unknown" || props.kind === undefined
            ? new Error(props.message ?? "")
            : new ApiError(kindToStatus(props.kind), props.message ?? ""),
        );

  return {
    ...classified,
    kind: props.kind ?? classified.kind,
    title: props.title ?? classified.title,
    message: props.message ?? classified.message,
    retryable: props.retryable ?? classified.retryable,
  };
}

/**
 * Shared query error surface: forbidden / network / server / timeout / unknown.
 */
export function ErrorView({
  error,
  kind,
  title,
  message,
  retryable,
  onRetry,
  className,
  compact = false,
}: ErrorViewProps) {
  const router = useRouter();
  const classified = resolveClassification({
    error,
    kind,
    title,
    message,
    retryable,
  });

  const showRetry = Boolean(classified.retryable && onRetry);
  const showHome = classified.kind === "forbidden";

  return (
    <ThemedView
      className={cn(
        "items-center justify-center",
        compact ? "p-3" : "flex-1 p-4",
        className,
      )}
    >
      <ThemedText
        type="defaultSemiBold"
        className={cn("mb-2 text-center", compact && "text-sm")}
      >
        {classified.title}
      </ThemedText>
      <ThemedText
        type="default"
        className={cn(
          "mb-4 text-center opacity-70",
          compact ? "text-xs" : "text-sm",
        )}
      >
        {classified.message}
      </ThemedText>
      {showRetry ? (
        <ThemedButton onPress={onRetry} variant="outline">
          <ThemedButtonText>Повторити</ThemedButtonText>
        </ThemedButton>
      ) : null}
      {showHome ? (
        <ThemedButton
          onPress={() => router.replace("/")}
          variant={showRetry ? "ghost" : "default"}
          className={showRetry ? "mt-2" : undefined}
        >
          {showRetry ? (
            <ThemedButtonText>На головну</ThemedButtonText>
          ) : (
            <Text className="text-base font-semibold text-white">
              На головну
            </Text>
          )}
        </ThemedButton>
      ) : null}
    </ThemedView>
  );
}
