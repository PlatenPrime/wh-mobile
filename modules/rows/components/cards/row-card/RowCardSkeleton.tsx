import { ThemedBox } from "@/components/themed";
import { ThemedHStack } from "@/components/themed";

export function RowCardSkeleton() {
  return (
    <ThemedBox className="rounded-2xl border border-info-400/45 bg-background-0 p-4 shadow-glow">
      <ThemedHStack className="items-center justify-between">
        <ThemedBox className="min-w-0 flex-1 gap-1">
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 20, width: 140 }}
          />
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 14, width: 72 }}
          />
        </ThemedBox>
        <ThemedBox
          className="rounded-full bg-secondary-300"
          style={{ height: 24, width: 24 }}
        />
      </ThemedHStack>
    </ThemedBox>
  );
}
