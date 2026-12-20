import { ThemedText } from "@/components/themed/themed-text";
import { ThemedBox, ThemedPressable } from "@/components/themed";
import { ThemedIcon } from "@/components/themed";
import { SemanticColors } from "@/constants/theme";
import { useIconColor } from "@/hooks/use-icon-color";
import type { PalletShortDto } from "@/modules/pallets/api/types";
import { DeletePalletDialogShort } from "@/modules/pallets/components/dialogs/delete-pallet-dialog/DeletePalletDialogShort";
import { UpdatePalletDialog } from "@/modules/pallets/components/dialogs/update-pallet-dialog/UpdatePalletDialog";
import { ThemeVars } from "@/components/theme-vars/ThemeVars";
import { useState } from "react";
import { Modal, TouchableWithoutFeedback } from "react-native";

interface PalletCardMenuProps {
  pallet: PalletShortDto;
  rowId: string;
  onSuccess?: () => void;
}

export function PalletCardMenu({
  pallet,
  rowId,
  onSuccess,
}: PalletCardMenuProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleEdit = () => {
    setModalVisible(false);
    setTimeout(() => {
      setIsEditOpen(true);
    }, 100);
  };

  const handleDelete = () => {
    setModalVisible(false);
    setTimeout(() => {
      setIsDeleteOpen(true);
    }, 100);
  };

  const handleEditSuccess = () => {
    setIsEditOpen(false);
    onSuccess?.();
  };

  const handleDeleteSuccess = () => {
    setIsDeleteOpen(false);
    onSuccess?.();
  };

  return (
    <>
      <ThemedPressable
        onPress={(e) => {
          e.stopPropagation?.();
          setModalVisible(true);
        }}
        className="p-2"
      >
        <ThemedIcon
          family="MaterialIcons"
          name="more-vert"
          size="md"
          color={SemanticColors.iconColors.sky}
        />
      </ThemedPressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <ThemeVars className="flex-1">
          <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
            <ThemedBox className="flex-1 items-center justify-center bg-black/50">
              <TouchableWithoutFeedback>
                <ThemedBox className="min-w-[200px] rounded-xl border border-outline-50 bg-background-0 p-2 shadow-lg">
                  <ThemedPressable
                    onPress={handleEdit}
                    className="flex-row items-center p-3"
                  >
                    <ThemedIcon
                      family="MaterialIcons"
                      name="edit"
                      size="md"
                      color={SemanticColors.iconColors.sky}
                    />
                    <ThemedText type="body">Редагувати</ThemedText>
                  </ThemedPressable>

                  <ThemedBox className="my-1 h-px bg-outline-200" />

                  <ThemedPressable
                    onPress={handleDelete}
                    className="flex-row items-center p-3"
                  >
                    <ThemedIcon
                      family="MaterialIcons"
                      name="delete"
                      size="md"
                      color={SemanticColors.error.text}
                    />
                    <ThemedText type="body" className="text-error-600">
                      Видалити
                    </ThemedText>
                  </ThemedPressable>
                </ThemedBox>
              </TouchableWithoutFeedback>
            </ThemedBox>
          </TouchableWithoutFeedback>
        </ThemeVars>
      </Modal>

      <UpdatePalletDialog
        pallet={pallet}
        rowId={rowId}
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        onSuccess={handleEditSuccess}
      />

      <DeletePalletDialogShort
        pallet={pallet}
        rowId={rowId}
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onSuccess={handleDeleteSuccess}
      />
    </>
  );
}
