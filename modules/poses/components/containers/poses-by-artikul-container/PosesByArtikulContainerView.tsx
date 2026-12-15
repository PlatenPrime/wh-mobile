import { SkladPreferenceToggle } from "@/components/shared/sklad-preference-toggle/SkladPreferenceToggle";
import { ThemedVStack } from "@/components/themed";
import { useSkladPreference } from "@/hooks/use-sklad-preference";
import { SkladPosesList } from "./components/sklad-poses-list/SkladPosesList";
import type { PosesByArtikulContainerViewProps } from "./types";

export function PosesByArtikulContainerView({
  data,
  renderPos,
  additionalProps,
}: PosesByArtikulContainerViewProps) {
  const { pogrebi, merezhi } = data;
  const { preference, setPreference } = useSkladPreference();

  const showPogrebi = preference === "both" || preference === "pogrebi";
  const showMerezhi = preference === "both" || preference === "merezhi";

  return (
    <ThemedVStack className="gap-4">
      <SkladPreferenceToggle
        value={preference}
        onChange={(next) => {
          void setPreference(next);
        }}
      />

      <ThemedVStack className="gap-4">
        {showPogrebi ? (
          <SkladPosesList
            skladData={pogrebi}
            title="Погреби"
            renderPos={renderPos}
            additionalProps={additionalProps}
          />
        ) : null}
        {showMerezhi ? (
          <SkladPosesList
            skladData={merezhi}
            title="Мережі"
            renderPos={renderPos}
            additionalProps={additionalProps}
          />
        ) : null}
      </ThemedVStack>
    </ThemedVStack>
  );
}
