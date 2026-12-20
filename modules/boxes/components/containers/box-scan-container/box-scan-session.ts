import type { BoxDto } from "@/modules/boxes/api/types/dto";

export type BoxScanSession =
  | { status: "idle" }
  | { status: "unknown"; barcode: string }
  | {
      status: "confirm-link";
      barcode: string;
      artikul: string;
      box: BoxDto;
    }
  | { status: "create-box"; barcode: string; artikul: string }
  | { status: "ready"; barcode: string; box: BoxDto };
