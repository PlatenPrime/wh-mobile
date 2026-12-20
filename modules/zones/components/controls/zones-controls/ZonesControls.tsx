import { ThemeVars } from "@/components/theme-vars/ThemeVars";
import {
  ThemedBox,
  ThemedButton,
  ThemedHStack,
  ThemedIcon,
} from "@/components/themed";
import { SearchPanel } from "@/modules/arts/components/shared/search-panel/SearchPanel";
import { Modal, Pressable, TouchableWithoutFeedback, View } from "react-native";

import { ThemedText } from "@/components/themed/themed-text";
import { useIconColor } from "@/hooks/use-icon-color";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useState } from "react";

interface ZonesControlsProps {
  search: string;
  onSearchChange: (search: string) => void;
  onSearchSubmit?: () => void;
  sortBy: "title" | "bar" | "sector" | "createdAt";
  onSortByChange: (sortBy: "title" | "bar" | "sector" | "createdAt") => void;
  sortOrder: "asc" | "desc";
  onSortOrderChange: (sortOrder: "asc" | "desc") => void;
  onOpenScanner?: () => void;
  permissionMessage?: string | null;
}

const sortOptions: {
  value: "title" | "bar" | "sector" | "createdAt";
  label: string;
}[] = [
  { value: "title", label: "Назва" },
  { value: "bar", label: "Штрих-код" },
  { value: "sector", label: "Сектор" },
  { value: "createdAt", label: "Дата створення" },
];

export function ZonesControls({
  search,
  onSearchChange,
  onSearchSubmit,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  onOpenScanner,
  permissionMessage,
}: ZonesControlsProps) {
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const iconColor = useIconColor();
  const colors = useThemeColors();
  const currentSortLabel =
    sortOptions.find((opt) => opt.value === sortBy)?.label || "Назва";

  return (
    <ThemedBox className="gap-2 border-b border-outline-50 p-2">
      <ThemedHStack className="items-center gap-2">
        <ThemedBox className="flex-1">
          <SearchPanel
            search={search}
            onSearchChange={onSearchChange}
            onSearchSubmit={onSearchSubmit}
            placeholder="Пошук за назвою..."
          />
        </ThemedBox>
        {onOpenScanner ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Сканувати штрихкод зони"
            onPress={onOpenScanner}
            className="h-12 w-12 items-center justify-center rounded-2xl border border-outline-100/80 bg-background-0/85"
          >
            <ThemedIcon
              family="MaterialIcons"
              name="photo-camera"
              size={22}
              color={iconColor}
            />
          </Pressable>
        ) : null}
      </ThemedHStack>
      {permissionMessage ? (
        <ThemedText type="body" className="text-error-500">
          {permissionMessage}
        </ThemedText>
      ) : null}

      <ThemedHStack className="items-center justify-between gap-2">
        <Pressable
          onPress={() => setSortModalVisible(true)}
          className="flex-1 flex-row items-center gap-2 rounded-2xl border border-outline-50 p-3"
        >
          <ThemedIcon
            family="MaterialIcons"
            name="sort"
            size={20}
            color={iconColor}
          />
          <ThemedText type="body" className="flex-1">
            Сортування: {currentSortLabel}
          </ThemedText>
          <ThemedIcon
            family="MaterialIcons"
            name="arrow-drop-down"
            size={20}
            color={iconColor}
          />
        </Pressable>

        <ThemedButton
          onPress={() =>
            onSortOrderChange(sortOrder === "asc" ? "desc" : "asc")
          }
          variant="outline"
          className="px-3"
        >
          <ThemedIcon
            family="MaterialIcons"
            name={sortOrder === "asc" ? "arrow-upward" : "arrow-downward"}
            size={20}
            color={iconColor}
          />
        </ThemedButton>
      </ThemedHStack>

      <Modal
        visible={sortModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setSortModalVisible(false)}
      >
        <ThemeVars className="flex-1">
          <TouchableWithoutFeedback onPress={() => setSortModalVisible(false)}>
            <View className="flex-1 items-center justify-center bg-black/50">
              <TouchableWithoutFeedback>
                <ThemedBox className="min-w-[250px] rounded-2xl border border-info-400/50 bg-background-0 p-2 shadow-glow">
                  <ThemedText
                    type="sectionTitle"
                    className="border-b border-outline-50 p-3"
                  >
                    Виберіть поле для сортування
                  </ThemedText>
                  {sortOptions.map((option) => (
                    <Pressable
                      key={option.value}
                      onPress={() => {
                        onSortByChange(option.value);
                        setSortModalVisible(false);
                      }}
                      className={`flex-row items-center p-3 ${
                        sortBy === option.value ? "bg-background-200" : ""
                      }`}
                    >
                      <ThemedIcon
                        family="MaterialIcons"
                        name={
                          sortBy === option.value
                            ? "check"
                            : "radio-button-unchecked"
                        }
                        size={20}
                        color={
                          sortBy === option.value ? colors.primary : iconColor
                        }
                      />
                      <ThemedText
                        type={sortBy === option.value ? "bodyStrong" : "body"}
                        className="ml-2"
                      >
                        {option.label}
                      </ThemedText>
                    </Pressable>
                  ))}
                </ThemedBox>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </ThemeVars>
      </Modal>
    </ThemedBox>
  );
}
