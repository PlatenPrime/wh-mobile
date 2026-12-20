import { ThemedBox, ThemedVStack } from "@/components/themed";
import { ThemedView } from "@/components/themed/themed-view";

export function AskEventsSkeleton() {
  return (
    <ThemedView className="rounded-2xl border border-info-400/45 bg-background-0 p-3 shadow-glow">
      <ThemedVStack className="gap-3">
        <ThemedBox
          className="rounded bg-secondary-300"
          style={{ height: 16, width: 128 }}
        />
        <ThemedVStack className="gap-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <ThemedBox
              key={index}
              className="rounded-md border bg-secondary-300"
              style={{ height: 56, width: "100%" }}
            />
          ))}
        </ThemedVStack>
      </ThemedVStack>
    </ThemedView>
  );
}
