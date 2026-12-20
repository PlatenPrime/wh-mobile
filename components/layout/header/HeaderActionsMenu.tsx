import { ThemedIcon, ThemedPressable } from "@/components/themed";
import { useIconColor } from "@/hooks/use-icon-color";
import { useAuth } from "@/modules/auth/api/hooks/useAuth";
import { useCallback, useMemo, useState } from "react";
import { ConfirmHeaderActionDialog } from "./ConfirmHeaderActionDialog";
import { HeaderActionsModalContent } from "./components/modal-content/ModalContent";
import type { HeaderAction } from "./types";
import { useHeaderActions } from "./useHeaderActions";

interface HeaderActionsMenuProps {
  trigger?: React.ReactNode;
}

export function HeaderActionsMenu({ trigger }: HeaderActionsMenuProps) {
  const { actions } = useHeaderActions();
  const { hasRole } = useAuth();
  const [modalVisible, setModalVisible] = useState(false);
  const [pendingAction, setPendingAction] = useState<HeaderAction | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);
  const defaultIconColor = useIconColor();

  const visibleActions = useMemo(
    () =>
      actions.filter((action) => !action.minRole || hasRole(action.minRole)),
    [actions, hasRole],
  );

  const menuActions = useMemo(
    () =>
      visibleActions.map((action) => ({
        ...action,
        onClick: async () => {
          if (action.confirmation) {
            setPendingAction(action);
            return;
          }

          try {
            await action.onClick();
          } catch (error) {
            console.error(`Header action "${action.id}" failed:`, error);
          }
        },
      })),
    [visibleActions],
  );

  const trailingActions = menuActions.filter(
    (action) => action.placement === "end",
  );
  const groupedActions = menuActions.filter(
    (action) => action.placement !== "end",
  );
  const defaultActions = groupedActions.filter(
    (action) =>
      action.variant !== "destructive" &&
      action.variant !== "super-destructive",
  );
  const destructiveActions = groupedActions.filter(
    (action) => action.variant === "destructive",
  );
  const superDestructiveActions = groupedActions.filter(
    (action) => action.variant === "super-destructive",
  );

  const handleConfirmCancel = useCallback(() => {
    if (isConfirming) {
      return;
    }
    setPendingAction(null);
  }, [isConfirming]);

  const handleConfirm = useCallback(async () => {
    if (!pendingAction || isConfirming) {
      return;
    }

    setIsConfirming(true);
    try {
      await pendingAction.onClick();
      setPendingAction(null);
    } catch {
      // Keep dialog open so the user can retry or cancel.
    } finally {
      setIsConfirming(false);
    }
  }, [isConfirming, pendingAction]);

  if (visibleActions.length === 0) {
    return null;
  }

  const confirmDialog = pendingAction?.confirmation ? (
    <ConfirmHeaderActionDialog
      visible
      title={pendingAction.confirmation.title}
      message={pendingAction.confirmation.message}
      confirmLabel={pendingAction.confirmation.confirmLabel}
      variant={pendingAction.variant}
      isSubmitting={isConfirming}
      onConfirm={() => {
        void handleConfirm();
      }}
      onCancel={handleConfirmCancel}
    />
  ) : null;

  if (trigger) {
    return (
      <>
        <ThemedPressable
          onPress={() => setModalVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Додаткові дії"
        >
          {trigger}
        </ThemedPressable>
        <HeaderActionsModalContent
          defaultActions={defaultActions}
          destructiveActions={destructiveActions}
          superDestructiveActions={superDestructiveActions}
          trailingActions={trailingActions}
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
        />
        {confirmDialog}
      </>
    );
  }

  return (
    <>
      <ThemedPressable
        onPress={() => setModalVisible(true)}
        accessibilityRole="button"
        accessibilityLabel="Додаткові дії"
        className="p-2"
      >
        <ThemedIcon
          family="MaterialIcons"
          name="more-vert"
          size={24}
          color={defaultIconColor}
        />
      </ThemedPressable>

      <HeaderActionsModalContent
        defaultActions={defaultActions}
        destructiveActions={destructiveActions}
        superDestructiveActions={superDestructiveActions}
        trailingActions={trailingActions}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
      />
      {confirmDialog}
    </>
  );
}
