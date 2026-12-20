import { MetaRow } from "@/components/shared/meta-row";
import { SemanticColors } from "@/constants/theme";
import { formatDisplayNumber } from "@/utils/format-display-number";

interface ArtLimitProps {
  limit: number | undefined;
}

export function ArtLimit({ limit }: ArtLimitProps) {
  if (!limit) return null;

  return (
    <MetaRow
      label="Ліміт"
      value={formatDisplayNumber(limit)}
      icon={{
        family: "MaterialIcons",
        name: "swap-horiz",
        color: SemanticColors.destructive,
      }}
    />
  );
}
