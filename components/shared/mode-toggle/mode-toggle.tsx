import { ThemedText } from "@/components/themed/themed-text";
import {
  ThemedModal,
  ThemedModalBackdrop,
  ThemedModalBody,
  ThemedModalCloseButton,
  ThemedModalContent,
  ThemedModalHeader,
  ThemedHStack,
  ThemedVStack,
  ThemedPressable,
  ThemedIcon,
} from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { useIconColor } from "@/hooks/use-icon-color";
import { useTheme } from "@/providers/theme-provider";
import React, { useCallback, useMemo, useState } from "react";

type ThemeOption = {
  value: "light" | "dark" | "system";
  label: string;
  icon: string;
};

const themeOptions: ThemeOption[] = [
  { value: "light", label: "Світла", icon: "wb-sunny" },
  { value: "dark", label: "Темна", icon: "dark-mode" },
  { value: "system", label: "Системна", icon: "settings-brightness" },
];

export const ModeToggle = React.memo(function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const iconColor = useIconColor();

  const iconName = useMemo(() => {
    if (theme === "system") {
      return "settings-brightness";
    }
    return theme === "dark" ? "dark-mode" : "wb-sunny";
  }, [theme]);

  const handleThemeSelect = useCallback(
    (selectedTheme: "light" | "dark" | "system") => {
      setTheme(selectedTheme);
      setIsModalVisible(false);
    },
    [setTheme],
  );

  const handleOpenModal = useCallback(() => {
    setIsModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalVisible(false);
  }, []);

  return (
    <>
      <ThemedPressable
        onPress={handleOpenModal}
        className="flex-row items-center justify-between rounded-2xl border border-info-400/45 bg-background-0 p-4"
      >
        <ThemedHStack className="items-center gap-3">
          <ThemedIcon
            family="MaterialIcons"
            name={iconName}
            size={24}
            color={iconColor}
          />
          <ThemedText type="bodyStrong">Тема</ThemedText>
        </ThemedHStack>
        <ThemedIcon
          family="MaterialIcons"
          name="chevron-right"
          size={24}
          color={iconColor}
        />
      </ThemedPressable>

      <ThemedModal isOpen={isModalVisible} onClose={handleCloseModal}>
        <ThemedModalBackdrop
          style={{ backgroundColor: SemanticColors.shadow.backdrop }}
        />
        <ThemedModalContent className="mx-4 w-full max-w-sm rounded-2xl border border-info-400/50 bg-background-0 p-4">
          <ThemedModalHeader>
            <ThemedHStack className="w-full items-center justify-between">
              <ThemedText type="sectionTitle">Виберіть тему</ThemedText>
              <ThemedModalCloseButton onPress={handleCloseModal}>
                <ThemedIcon
                  family="Ionicons"
                  name="close"
                  size={24}
                  color={iconColor}
                />
              </ThemedModalCloseButton>
            </ThemedHStack>
          </ThemedModalHeader>
          <ThemedModalBody scrollable={false} className="mb-0 mt-3">
            <ThemedVStack className="gap-2">
              {themeOptions.map((option) => {
                const isSelected = theme === option.value;
                return (
                  <ThemedPressable
                    key={option.value}
                    onPress={() => handleThemeSelect(option.value)}
                    className={`min-h-12 flex-row items-center gap-3 rounded-2xl px-3 py-3 ${
                      isSelected ? "bg-background-200" : "bg-background-50"
                    }`}
                  >
                    <ThemedIcon
                      family="MaterialIcons"
                      name={option.icon}
                      size={22}
                      color={iconColor}
                    />
                    <ThemedText type="bodyStrong" className="flex-1">
                      {option.label}
                    </ThemedText>
                    {isSelected ? (
                      <ThemedIcon
                        family="MaterialIcons"
                        name="check"
                        size={22}
                        color={iconColor}
                      />
                    ) : null}
                  </ThemedPressable>
                );
              })}
            </ThemedVStack>
          </ThemedModalBody>
        </ThemedModalContent>
      </ThemedModal>
    </>
  );
});
