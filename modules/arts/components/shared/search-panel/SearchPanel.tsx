import {
  ThemedInput,
  ThemedInputField,
  ThemedInputIcon,
  ThemedInputSlot,
} from "@/components/themed";
import { useIconColor } from "@/hooks/use-icon-color";
import { ActivityIndicator, Keyboard } from "react-native";

interface SearchPanelProps {
  search: string;
  onSearchChange: (text: string) => void;
  /** Flush debounce / commit search immediately (return key). */
  onSearchSubmit?: () => void;
  placeholder?: string;
  /** True while debounce has not fired yet or the search query is in flight. */
  isPending?: boolean;
}

export function SearchPanel({
  search,
  onSearchChange,
  onSearchSubmit,
  placeholder = "Пошук артикулів...",
  isPending = false,
}: SearchPanelProps) {
  const iconColor = useIconColor();

  return (
    <ThemedInput
      variant="outline"
      size="md"
      className="rounded-2xl border border-outline-100/80 bg-background-0/85 px-3 shadow-hard-2"
    >
      <ThemedInputSlot>
        <ThemedInputIcon
          family="MaterialIcons"
          name="search"
          size={20}
          color={iconColor}
        />
      </ThemedInputSlot>
      <ThemedInputField
        value={search}
        onChangeText={onSearchChange}
        placeholder={placeholder}
        returnKeyType="search"
        onSubmitEditing={() => {
          onSearchSubmit?.();
          Keyboard.dismiss();
        }}
      />
      {isPending ? (
        <ThemedInputSlot>
          <ActivityIndicator size="small" color={iconColor} />
        </ThemedInputSlot>
      ) : null}
    </ThemedInput>
  );
}
