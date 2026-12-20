import { ThemedBox, ThemedHStack, ThemedButton } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { BarcodeScanner } from "@/modules/arts/components/barcode-scanner/BarcodeScanner";
import { useCameraPermission } from "@/modules/arts/hooks/use-camera-permission";
import { normalizeBar } from "@/modules/arts/logic/normalize-bar";
import { getZones } from "@/modules/zones/api/services/queries/getZones";
import type { ZonesResponseDto } from "@/modules/zones/api/types/dto";
import { ZonesControls } from "@/modules/zones/components/controls/zones-controls/ZonesControls";
import { ZonesList } from "@/modules/zones/components/lists/zones-list/ZonesList";
import { useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";

interface ZonesContainerViewProps {
  data: ZonesResponseDto | undefined;
  isLoading: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  onPageChange?: (page: number) => void;
  search: string;
  onSearchChange: (search: string) => void;
  onSearchSubmit?: () => void;
  sortBy: "title" | "bar" | "sector" | "createdAt";
  onSortByChange: (sortBy: "title" | "bar" | "sector" | "createdAt") => void;
  sortOrder: "asc" | "desc";
  onSortOrderChange: (sortOrder: "asc" | "desc") => void;
}

export function ZonesContainerView({
  data,
  isLoading,
  refreshing,
  onRefresh,
  onPageChange,
  search,
  onSearchChange,
  onSearchSubmit,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
}: ZonesContainerViewProps) {
  const router = useRouter();
  const { ensurePermission } = useCameraPermission();
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [permissionMessage, setPermissionMessage] = useState<string | null>(
    null,
  );
  const [scanMessage, setScanMessage] = useState<string | null>(null);
  const isRequestingPermissionRef = useRef(false);

  const handleOpenScanner = useCallback(async () => {
    if (isRequestingPermissionRef.current) {
      return;
    }

    isRequestingPermissionRef.current = true;
    setPermissionMessage(null);
    setScanMessage(null);

    try {
      const isGranted = await ensurePermission();
      if (!isGranted) {
        setPermissionMessage("Немає доступу до камери");
        return;
      }

      setIsScannerOpen(true);
    } finally {
      isRequestingPermissionRef.current = false;
    }
  }, [ensurePermission]);

  const handleCloseScanner = useCallback(() => {
    setIsScannerOpen(false);
  }, []);

  const handleScan = useCallback(
    async (raw: string) => {
      const normalized = normalizeBar(raw);
      setIsScannerOpen(false);

      if (!normalized) {
        setScanMessage("Порожній штрихкод зони");
        return;
      }

      onSearchChange(normalized);

      try {
        const page = await getZones({
          page: 1,
          limit: 20,
          search: normalized,
          sortBy: "bar",
          sortOrder: "asc",
        });
        const barNumber = Number(normalized);
        const matched =
          page.data.find((zone) => zone.bar === barNumber) ??
          page.data.find((zone) => String(zone.bar) === normalized) ??
          (page.data.length === 1 ? page.data[0] : undefined);

        if (!matched) {
          setScanMessage("Зону за цим штрихкодом не знайдено");
          return;
        }

        setScanMessage(null);
        router.push({
          pathname: "/(tabs)/warehouse/zones/[id]",
          params: { id: matched._id },
        });
      } catch {
        setScanMessage("Не вдалося знайти зону");
      }
    },
    [onSearchChange, router],
  );

  if (isLoading) {
    return (
      <ThemedBox className="flex-1 items-center justify-center py-8">
        <ThemedText type="body" className="text-center">
          Завантаження...
        </ThemedText>
      </ThemedBox>
    );
  }

  const zones = data?.data;

  return (
    <>
      <ThemedBox className="flex-1">
        <ZonesControls
          search={search}
          onSearchChange={onSearchChange}
          onSearchSubmit={onSearchSubmit}
          sortBy={sortBy}
          onSortByChange={onSortByChange}
          sortOrder={sortOrder}
          onSortOrderChange={onSortOrderChange}
          onOpenScanner={() => {
            void handleOpenScanner();
          }}
          permissionMessage={permissionMessage}
        />
        {scanMessage ? (
          <ThemedBox className="px-2 pb-1">
            <ThemedText type="body" className="text-error-500">
              {scanMessage}
            </ThemedText>
          </ThemedBox>
        ) : null}
        <ThemedBox className="min-h-0 flex-1">
          <ZonesList
            zones={zones}
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        </ThemedBox>

        {data && data.totalPages > 1 && (
          <ThemedBox className="shrink-0 border-t border-outline-50 p-4">
            <ThemedHStack className="items-center justify-between gap-2">
              <ThemedButton
                onPress={() => onPageChange?.(data.page - 1)}
                disabled={!data.hasPrev}
                variant="outline"
                className="flex-1"
              >
                <ThemedText type="button">Попередня</ThemedText>
              </ThemedButton>
              <ThemedText type="body">
                Сторінка {data.page} з {data.totalPages}
              </ThemedText>
              <ThemedButton
                onPress={() => onPageChange?.(data.page + 1)}
                disabled={!data.hasNext}
                variant="outline"
                className="flex-1"
              >
                <ThemedText type="button">Наступна</ThemedText>
              </ThemedButton>
            </ThemedHStack>
          </ThemedBox>
        )}
      </ThemedBox>
      <BarcodeScanner
        visible={isScannerOpen}
        onClose={handleCloseScanner}
        onScan={(raw) => {
          void handleScan(raw);
        }}
        title="Сканувати зону"
        hint="Наведіть рамку на штрихкод зони"
      />
    </>
  );
}
