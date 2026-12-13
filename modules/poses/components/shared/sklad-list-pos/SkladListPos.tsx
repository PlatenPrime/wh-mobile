import type { IPos } from "@/modules/poses/api/types";
import { SkladListPosView } from "./SkladListPosView";

interface SkladListPosProps {
  pos: IPos;
  onClick?: () => void;
}

export function SkladListPos({ pos, onClick }: SkladListPosProps) {
  return <SkladListPosView pos={pos} onPress={onClick} />;
}
