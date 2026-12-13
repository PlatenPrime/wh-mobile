import {
  ThemedButton,
  ThemedText as ThemedButtonText,
} from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedView } from "@/components/themed/themed-view";
import { cn } from "@/lib/utils";

export interface EmptyViewProps {
  title: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
  compact?: boolean;
}

/**
 * Shared empty / not-found surface for `exists: false` and empty lists.
 */
export function EmptyView({
  title,
  message,
  onRetry,
  retryLabel = "Повторити",
  className,
  compact = false,
}: EmptyViewProps) {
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
        {title}
      </ThemedText>
      {message ? (
        <ThemedText
          type="default"
          className={cn(
            "mb-4 text-center opacity-70",
            compact ? "text-xs" : "text-sm",
          )}
        >
          {message}
        </ThemedText>
      ) : null}
      {onRetry ? (
        <ThemedButton onPress={onRetry} variant="outline">
          <ThemedButtonText>{retryLabel}</ThemedButtonText>
        </ThemedButton>
      ) : null}
    </ThemedView>
  );
}
