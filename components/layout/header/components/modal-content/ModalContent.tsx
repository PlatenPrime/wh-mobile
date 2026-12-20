import { ThemeVars } from "@/components/theme-vars/ThemeVars";
import { ThemedBox } from "@/components/themed/themed-box";
import React from "react";
import { Modal, TouchableWithoutFeedback } from "react-native";
import { type HeaderAction } from "../../types";
import { RenderActionItem } from "../render-action-item/RenderActionItem";

interface HeaderActionsModalContentProps {
  defaultActions: HeaderAction[];
  destructiveActions: HeaderAction[];
  superDestructiveActions: HeaderAction[];
  trailingActions: HeaderAction[];
  modalVisible: boolean;
  setModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

function ActionGroupDivider() {
  return <ThemedBox className="my-1 h-px bg-outline-200" />;
}

export function HeaderActionsModalContent({
  defaultActions,
  destructiveActions,
  superDestructiveActions,
  trailingActions,
  modalVisible,
  setModalVisible,
}: HeaderActionsModalContentProps) {
  const hasActionsAboveTrailing =
    defaultActions.length > 0 ||
    destructiveActions.length > 0 ||
    superDestructiveActions.length > 0;

  return (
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
              <ThemedBox className="min-w-[200px] rounded-2xl border border-info-400/50 bg-background-0 p-2 shadow-glow">
                {defaultActions.map((action) => (
                  <RenderActionItem
                    key={action.id}
                    action={action}
                    textColorClass="text-typography-900"
                    setModalVisible={setModalVisible}
                  />
                ))}

                {destructiveActions.length > 0 && defaultActions.length > 0 && (
                  <ActionGroupDivider />
                )}

                {destructiveActions.map((action) => (
                  <RenderActionItem
                    key={action.id}
                    action={action}
                    textColorClass="text-error-600"
                    setModalVisible={setModalVisible}
                  />
                ))}

                {superDestructiveActions.length > 0 &&
                  (defaultActions.length > 0 ||
                    destructiveActions.length > 0) && <ActionGroupDivider />}

                {superDestructiveActions.map((action) => (
                  <RenderActionItem
                    key={action.id}
                    action={action}
                    textColorClass="text-error-700"
                    setModalVisible={setModalVisible}
                  />
                ))}

                {trailingActions.length > 0 && hasActionsAboveTrailing && (
                  <ActionGroupDivider />
                )}

                {trailingActions.map((action) => (
                  <RenderActionItem
                    key={action.id}
                    action={action}
                    textColorClass="text-typography-900"
                    setModalVisible={setModalVisible}
                  />
                ))}
              </ThemedBox>
            </TouchableWithoutFeedback>
          </ThemedBox>
        </TouchableWithoutFeedback>
      </ThemeVars>
    </Modal>
  );
}
