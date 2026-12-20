import { ThemedBox } from "@/components/themed";

export function SegmentCardSkeleton() {
  return (
    <ThemedBox className="rounded-2xl border border-info-400/45 bg-background-0/85 p-4 shadow-glow">
      <ThemedBox className="gap-2">
        <ThemedBox
          className="rounded bg-secondary-300"
          style={{ height: 24, width: "75%" }}
        />
        <ThemedBox className="gap-1">
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 16, width: "100%" }}
          />
          <ThemedBox className="my-1 h-px bg-outline-200" />
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 16, width: "100%" }}
          />
          <ThemedBox className="my-1 h-px bg-outline-200" />
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 16, width: "100%" }}
          />
          <ThemedBox className="my-1 h-px bg-outline-200" />
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 16, width: "100%" }}
          />
        </ThemedBox>
      </ThemedBox>
    </ThemedBox>
  );
}
