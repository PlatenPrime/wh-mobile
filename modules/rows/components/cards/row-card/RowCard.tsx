import type { RowDto } from "@/modules/rows/api/types/dto";
import { useRouter } from "expo-router";
import { RowCardView } from "./RowCardView";
import { RowCardMenu } from "@/modules/rows/components/menus/row-card-menu/RowCardMenu";

interface RowCardProps {
  row: RowDto;
}

export function RowCard({ row }: RowCardProps) {
  const router = useRouter();

  const handlePress = () => {
    router.push({
      pathname: "/(tabs)/warehouse/rows/[rowId]",
      params: { rowId: row._id },
    });
  };

  return (
    <RowCardView
      title={row.title}
      palletCount={row.pallets?.length ?? 0}
      onPress={handlePress}
      menu={<RowCardMenu row={row} />}
    />
  );
}
