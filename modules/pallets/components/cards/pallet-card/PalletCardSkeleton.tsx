import { ThemedBox } from "@/components/themed";

export function PalletCardSkeleton() {
  return (
    <ThemedBox className="gap-2 rounded-2xl border border-info-400/45 bg-background-0/85 p-4 shadow-glow">
      <ThemedBox className="flex-row items-center justify-between">
        <ThemedBox
          className="rounded bg-secondary-300"
          style={{ height: 20, width: 96 }}
        />
        <ThemedBox
          className="rounded bg-secondary-300"
          style={{ height: 16, width: 16 }}
        />
      </ThemedBox>
    </ThemedBox>
  );
}
