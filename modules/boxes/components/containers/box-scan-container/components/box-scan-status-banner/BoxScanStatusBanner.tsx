import { ThemedText } from "@/components/themed";

interface BoxScanStatusBannerProps {
  palletTitle: string;
  isBoxesLoading: boolean;
  statusMessage: string | null;
  errorMessage: string | null;
  isIdle: boolean;
}

export function BoxScanStatusBanner({
  palletTitle,
  isBoxesLoading,
  statusMessage,
  errorMessage,
  isIdle,
}: BoxScanStatusBannerProps) {
  return (
    <>
      <ThemedText type="caption">Палета: {palletTitle}</ThemedText>

      {isBoxesLoading ? (
        <ThemedText type="body">Завантаження списку коробок...</ThemedText>
      ) : null}

      {statusMessage ? (
        <ThemedText type="body" className="text-success-700">
          {statusMessage}
        </ThemedText>
      ) : null}

      {errorMessage ? (
        <ThemedText type="body" className="text-error-600">
          {errorMessage}
        </ThemedText>
      ) : null}

      {isIdle ? (
        <ThemedText type="body">
          Наведіть камеру на штрихкод коробки. Позиція створюється лише кнопкою
          нижче після вибору кількості.
        </ThemedText>
      ) : null}
    </>
  );
}
