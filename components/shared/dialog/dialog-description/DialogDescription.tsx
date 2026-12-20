import { ThemedText } from "@/components/themed/themed-text";

interface DialogDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function DialogDescription({
  children,
  className,
}: DialogDescriptionProps) {
  return (
    <ThemedText type="caption" className={className}>
      {children}
    </ThemedText>
  );
}
