import { MetaRow } from "@/components/shared/meta-row";
import { SemanticColors } from "@/constants/theme";

interface AskZoneProps {
  zone?: string;
}

export function AskZone({ zone }: AskZoneProps) {
  if (!zone) {
    return null;
  }

  return (
    <MetaRow
      value={zone}
      icon={{
        family: "MaterialIcons",
        name: "place",
        color: SemanticColors.icon.orange,
      }}
    />
  );
}
