import {
  StatusBadge,
  type StatusBadgeTone,
} from "@/components/shared/status-badge";
import type { AskStatus } from "@/modules/asks/api/types/dto";

interface AskStatusBadgeProps {
  status: AskStatus;
}

const STATUS_CONFIG: Record<
  AskStatus,
  { tone: StatusBadgeTone; text: string }
> = {
  new: { tone: "success", text: "новий" },
  processing: { tone: "warning", text: "в процесі" },
  completed: { tone: "neutral", text: "завершено" },
  solved: { tone: "neutral", text: "завершено" },
  rejected: { tone: "error", text: "відмовлено" },
  fail: { tone: "error", text: "відмовлено" },
};

export function AskStatusBadge({ status }: AskStatusBadgeProps) {
  const config = STATUS_CONFIG[status];

  return <StatusBadge label={config.text} tone={config.tone} />;
}
