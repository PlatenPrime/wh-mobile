"use client";
import type {
  ModalBackdropProps,
  ModalBodyProps,
  ModalCloseButtonProps,
  ModalContentProps,
  ModalContextType,
  ModalFooterProps,
  ModalHeaderProps,
  ModalProps,
} from "@/components/types/modal";
import { ThemeVars } from "@/components/theme-vars/ThemeVars";
import { cn } from "@/lib/utils";
import { useTheme } from "@/providers/theme-provider";
import { BlurView } from "expo-blur";
import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Modal as RNModal,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";
import { ThemedPressable } from "./themed-pressable";
import { ThemedScrollView } from "./themed-scroll-view";
import { ThemedView } from "./themed-view";

const ModalContext = React.createContext<ModalContextType | null>(null);

export type ThemedModalProps = ModalProps & {
  lightColor?: string;
  darkColor?: string;
  className?: string;
};

export function ThemedModal({
  isOpen,
  onClose,
  children,
  className,
  lightColor,
  darkColor,
}: ThemedModalProps) {
  return (
    <RNModal
      visible={isOpen}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <ModalContext.Provider value={{ onClose }}>
        <ThemeVars className="flex-1">
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            className={cn("flex-1 items-center justify-center", className)}
          >
            {children}
          </KeyboardAvoidingView>
        </ThemeVars>
      </ModalContext.Provider>
    </RNModal>
  );
}

export type ThemedModalBackdropProps = ModalBackdropProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedModalBackdrop({
  onPress,
  className,
  style,
  children,
  lightColor,
  darkColor,
}: ThemedModalBackdropProps) {
  const context = React.useContext(ModalContext);
  const handlePress = onPress || context?.onClose || (() => {});

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <ThemedView
        lightColor={lightColor}
        darkColor={darkColor}
        className={cn("absolute bottom-0 left-0 right-0 top-0", className)}
        style={style}
      >
        {children}
      </ThemedView>
    </TouchableWithoutFeedback>
  );
}

export type ThemedModalContentProps = ModalContentProps & {
  lightColor?: string;
  darkColor?: string;
  glass?: boolean;
};

export function ThemedModalContent({
  className,
  style,
  children,
  lightColor,
  darkColor,
  glass = false,
  ...viewProps
}: ThemedModalContentProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const tint = isDark ? "dark" : "light";

  const baseClassName = cn(
    "rounded-2xl overflow-hidden border border-info-400/70 shadow-glow p-6",
    className,
  );

  if (glass && Platform.OS !== "web") {
    return (
      <TouchableWithoutFeedback>
        <ThemedView
          className={cn(
            "mx-4 flex w-full min-w-[280px] max-w-md flex-col",
            baseClassName,
          )}
          style={[{ maxHeight: "90%" }, style]}
          {...viewProps}
        >
          <BlurView
            intensity={50}
            tint={tint}
            style={StyleSheet.absoluteFill}
          />
          <ThemedView className="z-10 flex flex-1 flex-col gap-4">
            {children}
          </ThemedView>
        </ThemedView>
      </TouchableWithoutFeedback>
    );
  }

  if (glass && Platform.OS === "web") {
    return (
      <TouchableWithoutFeedback>
        <ThemedView
          lightColor={lightColor}
          darkColor={darkColor}
          className={cn(
            "flex min-w-[280px] flex-col gap-4",
            baseClassName,
            "bg-background-0/90",
          )}
          style={[
            {
              maxHeight: "90%",
              backgroundColor: isDark
                ? "rgba(12, 23, 40, 0.9)"
                : "rgba(247, 250, 254, 0.9)",
            },
            style,
          ]}
          {...viewProps}
        >
          {children}
        </ThemedView>
      </TouchableWithoutFeedback>
    );
  }

  return (
    <TouchableWithoutFeedback>
      <ThemedView
        lightColor={lightColor}
        darkColor={darkColor}
        className={cn(
          "flex flex-col overflow-hidden rounded-2xl border border-info-400/45 bg-background-0 p-6 shadow-glow",
          className,
        )}
        style={style}
        {...viewProps}
      >
        {children}
      </ThemedView>
    </TouchableWithoutFeedback>
  );
}

export type ThemedModalHeaderProps = ModalHeaderProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedModalHeader({
  className,
  children,
  lightColor,
  darkColor,
}: ThemedModalHeaderProps) {
  return (
    <ThemedView
      lightColor={lightColor}
      darkColor={darkColor}
      className={cn("flex-row items-center justify-between", className)}
    >
      {children}
    </ThemedView>
  );
}

export type ThemedModalBodyProps = ModalBodyProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedModalBody({
  className,
  children,
  scrollable = true,
  style,
  lightColor,
  darkColor,
}: ThemedModalBodyProps) {
  if (!scrollable) {
    return (
      <ThemedView
        lightColor={lightColor}
        darkColor={darkColor}
        className={cn("mb-6 mt-2", className)}
        style={style}
      >
        {children}
      </ThemedView>
    );
  }

  return (
    <ThemedScrollView
      lightColor={lightColor}
      darkColor={darkColor}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={true}
      className={cn("mb-6 mt-2 min-h-0 flex-1", className)}
      style={style}
    >
      {children}
    </ThemedScrollView>
  );
}

export type ThemedModalFooterProps = ModalFooterProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedModalFooter({
  className,
  children,
  lightColor,
  darkColor,
}: ThemedModalFooterProps) {
  return (
    <ThemedView
      lightColor={lightColor}
      darkColor={darkColor}
      className={cn(
        "shrink-0 flex-row items-center justify-end gap-2",
        className,
      )}
    >
      {children}
    </ThemedView>
  );
}

export type ThemedModalCloseButtonProps = ModalCloseButtonProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedModalCloseButton({
  onPress,
  className,
  children,
  lightColor,
  darkColor,
}: ThemedModalCloseButtonProps) {
  const context = React.useContext(ModalContext);
  const handlePress = onPress || context?.onClose || (() => {});

  return (
    <ThemedPressable
      lightColor={lightColor}
      darkColor={darkColor}
      onPress={handlePress}
      className={cn("z-10 rounded", className)}
    >
      {children}
    </ThemedPressable>
  );
}

ThemedModal.displayName = "ThemedModal";
ThemedModalBackdrop.displayName = "ThemedModalBackdrop";
ThemedModalContent.displayName = "ThemedModalContent";
ThemedModalHeader.displayName = "ThemedModalHeader";
ThemedModalBody.displayName = "ThemedModalBody";
ThemedModalFooter.displayName = "ThemedModalFooter";
ThemedModalCloseButton.displayName = "ThemedModalCloseButton";
