import { EmptyView } from "@/components/empty-view/EmptyView";
import { ThemedText } from "@/components/themed/themed-text";
import { ThemedVStack } from "@/components/themed/themed-vstack";
import type { GetAsksByArtikulResponse } from "@/modules/asks/api/types/dto";
import { AsksByArtikulCard } from "@/modules/asks/components/cards/asks-by-artikul-card/AsksByArtikulCard";
import { useMemo } from "react";

const OPEN_ASK_STATUSES = new Set(["new", "processing"]);

interface AsksByArtikulContainerViewProps {
  data: GetAsksByArtikulResponse;
}

export function AsksByArtikulContainerView({
  data,
}: AsksByArtikulContainerViewProps) {
  const openAsks = useMemo(
    () => data.data.filter((ask) => OPEN_ASK_STATUSES.has(ask.status)),
    [data.data],
  );

  return (
    <ThemedVStack className="gap-4">
      <ThemedText type="sectionTitle" className="text-center">
        Відкриті запити
      </ThemedText>

      {openAsks.length === 0 ? (
        <EmptyView
          compact
          title="Немає відкритих запитів"
          message="За цим артикулом відкритих запитів немає"
        />
      ) : (
        <ThemedVStack className="gap-2">
          {openAsks.map((ask) => (
            <AsksByArtikulCard key={ask._id} ask={ask} />
          ))}
        </ThemedVStack>
      )}
    </ThemedVStack>
  );
}
