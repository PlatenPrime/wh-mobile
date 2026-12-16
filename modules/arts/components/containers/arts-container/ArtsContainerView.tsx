import { useCallback, useRef, useState } from "react";
import { Pressable, View } from "react-native";
import { ThemedIcon } from "@/components/themed";
import { ThemedText } from "@/components/themed/themed-text";
import { useIconColor } from "@/hooks/use-icon-color";
import type { ArtDto } from "@/modules/arts/api/types/dto";
import { BarcodeScanner } from "@/modules/arts/components/barcode-scanner/BarcodeScanner";
import { ArtsGrid } from "@/modules/arts/components/lists/arts-grid/ArtsGrid";
import { SearchPanel } from "@/modules/arts/components/shared/search-panel/SearchPanel";
import { useCameraPermission } from "@/modules/arts/hooks/use-camera-permission";
import { normalizeBar } from "@/modules/arts/logic/normalize-bar";

interface ArtsContainerViewProps {
  data: ArtDto[];
  isFetchingNextPage: boolean;
  search: string;
  onSearchChange: (text: string) => void;
  onSearchSubmit?: () => void;
  isSearchPending?: boolean;
  onEndReached?: () => void;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export function ArtsContainerView({
  data,
  isFetchingNextPage,
  search,
  onSearchChange,
  onSearchSubmit,
  isSearchPending = false,
  onEndReached,
  refreshing,
  onRefresh,
}: ArtsContainerViewProps) {
  const iconColor = useIconColor();
  const { ensurePermission } = useCameraPermission();
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [permissionMessage, setPermissionMessage] = useState<string | null>(
    null,
  );
  const isRequestingPermissionRef = useRef(false);

  const handleOpenScanner = useCallback(async () => {
    if (isRequestingPermissionRef.current) {
      return;
    }

    isRequestingPermissionRef.current = true;
    setPermissionMessage(null);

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
    (raw: string) => {
      const normalized = normalizeBar(raw);
      if (normalized.length > 0) {
        onSearchChange(normalized);
      }
      setIsScannerOpen(false);
    },
    [onSearchChange],
  );

  return (
    <View className="flex-1">
      <View className="gap-1 p-2">
        <View className="flex-row items-center gap-2">
          <View className="flex-1">
            <SearchPanel
              search={search}
              onSearchChange={onSearchChange}
              onSearchSubmit={onSearchSubmit}
              placeholder="Пошук артикулів..."
              isPending={isSearchPending}
            />
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Сканувати штрихкод"
            onPress={() => {
              void handleOpenScanner();
            }}
            className="h-12 w-12 items-center justify-center rounded-2xl border border-outline-100/80 bg-background-0/85"
          >
            <ThemedIcon
              family="MaterialIcons"
              name="photo-camera"
              size={22}
              color={iconColor}
            />
          </Pressable>
        </View>
        {permissionMessage ? (
          <ThemedText type="default" className="text-error-500">
            {permissionMessage}
          </ThemedText>
        ) : null}
      </View>
      <ArtsGrid
        arts={data}
        search={search}
        onEndReached={onEndReached}
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
      {isFetchingNextPage && (
        <View className="py-2">
          <ThemedText type="default" className="text-center">
            Завантаження...
          </ThemedText>
        </View>
      )}
      <BarcodeScanner
        visible={isScannerOpen}
        onClose={handleCloseScanner}
        onScan={handleScan}
        title="Сканувати артикул"
        hint="Наведіть рамку на штрихкод товару"
      />
    </View>
  );
}
