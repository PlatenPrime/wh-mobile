import { GlassCard } from "@/components/shared/glass-card";
import { ThemedPressable } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import type { AskDto } from "@/modules/asks/api/types/dto";
import { AskStatusBadge } from "@/modules/asks/components/elements/ask-status-badge/AskStatusBadge";
import { formatDateTime } from "@/modules/asks/utils/format-date";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { View } from "react-native";

interface AsksByArtikulCardViewProps {
  ask: AskDto;
}

export function AsksByArtikulCardView({ ask }: AsksByArtikulCardViewProps) {
  const router = useRouter();
  const formattedDate = formatDateTime(ask.createdAt);

  const handlePress = () => {
    router.push({
      pathname: "/(tabs)/refiling/asks/[id]",
      params: { id: ask._id },
    });
  };

  return (
    <GlassCard className="p-5">
      <ThemedPressable onPress={handlePress}>
        <View className="flex-row items-start justify-between gap-2">
          <View className="flex-1 gap-2">
            <ThemedText className="text-sm opacity-70">
              {formattedDate}
            </ThemedText>
            {ask.askerData && (
              <View className="flex-row items-center gap-2">
                {ask.askerData.photo ? (
                  <Image
                    source={{ uri: ask.askerData.photo }}
                    style={{ width: 20, height: 20, borderRadius: 10 }}
                  />
                ) : null}
                <ThemedText className="text-sm">
                  {ask.askerData.fullname}
                </ThemedText>
              </View>
            )}
          </View>

          <View style={{ alignSelf: "flex-start" }}>
            <AskStatusBadge status={ask.status} />
          </View>
        </View>
      </ThemedPressable>
    </GlassCard>
  );
}
