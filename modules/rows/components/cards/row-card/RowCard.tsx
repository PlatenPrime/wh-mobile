import type { RowDto } from "@/modules/rows/api/types/dto";
import { RowCardMenu } from "@/modules/rows/components/menus/row-card-menu/RowCardMenu";
import { useRouter } from "expo-router";
import { RowCardView } from "./RowCardView";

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
      onPress={handlePress}
      menu={<RowCardMenu row={row} />}
    />
  );
}
