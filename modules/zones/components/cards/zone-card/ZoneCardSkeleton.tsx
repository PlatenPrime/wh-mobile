import { ThemedBox } from "@/components/themed";

export function ZoneCardSkeleton() {
  return (
    <ThemedBox className="gap-2 rounded-2xl border border-outline-100 bg-background-0 p-4 shadow-hard-2">
      <ThemedBox className="gap-2">
        <ThemedBox
          className="rounded bg-secondary-300"
          style={{ height: 24, width: 96 }}
        />
        <ThemedBox className="gap-1">
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 16, width: 120 }}
          />
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 16, width: 80 }}
          />
        </ThemedBox>
      </ThemedBox>
    </ThemedBox>
  );
}
