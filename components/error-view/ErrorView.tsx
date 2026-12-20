import { ThemedButton, ThemedText } from "@/components/themed";
import { ThemedView } from "@/components/themed/themed-view";
import { SemanticColors } from "@/constants/theme";
import { ApiError } from "@/lib/api/api-error";
import {
  classifyApiError,
  type ApiErrorKind,
  type ClassifiedApiError,
} from "@/lib/api/classify-api-error";
import { cn } from "@/lib/utils";
import { useRouter } from "expo-router";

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
        "items-center justify-center bg-transparent",
        compact ? "p-3" : "flex-1 p-4",
        className,
      )}
    >
      <ThemedText
        type={compact ? "bodyStrong" : "sectionTitle"}
        className="mb-2 text-center"
      >
        {classified.title}
      </ThemedText>
      <ThemedText type="caption" className="mb-4 text-center">
        {classified.message}
      </ThemedText>
      {showRetry ? (
        <ThemedButton onPress={onRetry} variant="outline">
          <ThemedText type="button">Повторити</ThemedText>
        </ThemedButton>
      ) : null}
      {showHome ? (
        <ThemedButton
          onPress={() => router.replace("/")}
          variant={showRetry ? "ghost" : "default"}
          className={showRetry ? "mt-2" : undefined}
        >
          <ThemedText
            type="button"
            lightColor={showRetry ? undefined : SemanticColors.white}
          >
            На головну
          </ThemedText>
        </ThemedButton>
      ) : null}
    </ThemedView>
  );
}
