import { ThemedBox } from "@/components/themed";

export function ArtGridCardSkeleton() {
  return (
    <ThemedBox className="flex-row items-center rounded-2xl border border-outline-100 bg-background-0 p-3 shadow-hard-2">
      <ThemedBox
        className="rounded-lg bg-secondary-300"
        style={{ height: 60, width: 60 }}
      />
      <ThemedBox className="ml-3 flex-1 gap-2">
        <ThemedBox
          className="rounded bg-secondary-300"
          style={{ height: 16, width: 120 }}
        />
        <ThemedBox
          className="rounded bg-secondary-300"
          style={{ height: 14, width: "100%" }}
        />
        <ThemedBox
          className="rounded bg-secondary-300"
          style={{ height: 14, width: "80%" }}
        />
      </ThemedBox>
    </ThemedBox>
  );
}
