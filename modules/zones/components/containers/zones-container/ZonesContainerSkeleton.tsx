import { ThemedBox, ThemedHStack, ThemedVStack } from "@/components/themed";
import { ZoneCardSkeleton } from "@/modules/zones/components/cards/zone-card/ZoneCardSkeleton";

export function ZonesContainerSkeleton() {
  return (
    <ThemedVStack className="flex-1">
      {/* ZonesControls skeleton */}
      <ThemedBox className="gap-2 border-b border-outline-50 p-2">
        {/* SearchPanel skeleton */}
        <ThemedBox className="flex-row items-center gap-2 rounded-2xl border border-outline-50 bg-background-0 px-3">
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 20, width: 20 }}
          />
          <ThemedBox
            className="flex-1 rounded bg-secondary-300"
            style={{ height: 48 }}
          />
        </ThemedBox>

        {/* Sort controls skeleton */}
        <ThemedHStack className="items-center justify-between gap-2">
          <ThemedBox className="flex-1 flex-row items-center gap-2 rounded-2xl border border-outline-50 bg-background-0 p-3">
            <ThemedBox
              className="rounded bg-secondary-300"
              style={{ height: 20, width: 20 }}
            />
            <ThemedBox
              className="flex-1 rounded bg-secondary-300"
              style={{ height: 16 }}
            />
            <ThemedBox
              className="rounded bg-secondary-300"
              style={{ height: 20, width: 20 }}
            />
          </ThemedBox>
          <ThemedBox className="rounded-2xl border border-outline-50 bg-background-0 px-3 py-2">
            <ThemedBox
              className="rounded bg-secondary-300"
              style={{ height: 20, width: 20 }}
            />
          </ThemedBox>
        </ThemedHStack>
      </ThemedBox>

      {/* List skeleton */}
      <ThemedVStack className="flex-1 gap-2 p-2">
        {Array.from({ length: 10 }, (_, index) => index).map((index) => (
          <ZoneCardSkeleton key={index} />
        ))}
      </ThemedVStack>

      {/* Pagination skeleton (reserve space to avoid layout shift) */}
      <ThemedBox className="border-t border-outline-50 p-4">
        <ThemedHStack className="items-center justify-between gap-2">
          <ThemedBox
            className="flex-1 rounded-2xl bg-secondary-300"
            style={{ height: 40 }}
          />
          <ThemedBox
            className="rounded bg-secondary-300"
            style={{ height: 16, width: 120 }}
          />
          <ThemedBox
            className="flex-1 rounded-2xl bg-secondary-300"
            style={{ height: 40 }}
          />
        </ThemedHStack>
      </ThemedBox>
    </ThemedVStack>
  );
}
