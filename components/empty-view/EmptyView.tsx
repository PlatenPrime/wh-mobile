import { ThemedButton, ThemedText } from "@/components/themed";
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
        compact
          ? "mx-1 my-2 rounded-2xl border border-info-400/40 bg-background-0 px-4 py-6"
          : "flex-1 bg-transparent p-4",
        className,
      )}
    >
      <ThemedText type="bodyStrong" className="mb-2 text-center">
        {title}
      </ThemedText>
      {message ? (
        <ThemedText type="body" className="mb-4 text-center">
          {message}
        </ThemedText>
      ) : null}
      {onRetry ? (
        <ThemedButton onPress={onRetry} variant="outline">
          <ThemedText type="button">{retryLabel}</ThemedText>
        </ThemedButton>
      ) : null}
    </ThemedView>
  );
}
