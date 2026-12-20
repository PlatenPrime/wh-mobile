import { ThemedText } from "@/components/themed/themed-text";
import {
  getBigImageUrl,
  getSmallImageUrl,
  type SharikImageSize,
} from "@/modules/arts/constants/art-image-url";
import { Image, type ImageProps } from "expo-image";
import { useCallback, useState } from "react";
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

const DEFAULT_BLURHASH = "LGF5]+Yk^6#M@-5c,1J5@[or[Q6.";

export type SharikImageProps = Omit<ImageProps, "source"> & {
  artikul: string;
  size?: SharikImageSize;
};

/**
 * Картинка артикула с нашего media API + memory-disk cache expo-image.
 * Показывает скелет при загрузке и кнопку повтора при ошибке.
 */
export function SharikImage({
  artikul,
  size = "prev",
  cachePolicy = "memory-disk",
  placeholder = { blurhash: DEFAULT_BLURHASH },
  transition = 200,
  contentFit = "cover",
  style,
  onLoad,
  onError,
  ...props
}: SharikImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const baseUri =
    size === "big" ? getBigImageUrl(artikul) : getSmallImageUrl(artikul);

  const handleLoad: NonNullable<ImageProps["onLoad"]> = useCallback(
    (event) => {
      setIsLoading(false);
      setHasError(false);
      onLoad?.(event);
    },
    [onLoad],
  );

  const handleError: NonNullable<ImageProps["onError"]> = useCallback(
    (event) => {
      setIsLoading(false);
      setHasError(true);
      onError?.(event);
    },
    [onError],
  );

  const handleRetry = useCallback(() => {
    setHasError(false);
    setIsLoading(true);
    setRetryKey((key) => key + 1);
  }, []);

  if (!baseUri) {
    return null;
  }

  const uri =
    retryKey > 0
      ? `${baseUri}${baseUri.includes("?") ? "&" : "?"}r=${retryKey}`
      : baseUri;

  const containerStyle: StyleProp<ViewStyle> = [
    styles.container,
    style as StyleProp<ViewStyle>,
  ];

  if (hasError) {
    return (
      <View
        style={containerStyle}
        className="items-center justify-center bg-secondary-100"
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Повторити завантаження зображення"
          onPress={handleRetry}
          className="items-center gap-1 px-2"
        >
          <ThemedText type="caption" className="text-center">
            Помилка
          </ThemedText>
          <ThemedText type="link" className="text-center">
            Повторити
          </ThemedText>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={containerStyle} className="bg-secondary-100">
      {isLoading ? (
        <View
          pointerEvents="none"
          style={StyleSheet.absoluteFill}
          className="rounded-2xl bg-secondary-100"
        />
      ) : null}
      <Image
        key={retryKey}
        source={{ uri }}
        cachePolicy={cachePolicy}
        placeholder={placeholder}
        transition={transition}
        contentFit={contentFit}
        style={StyleSheet.absoluteFill}
        onLoad={handleLoad}
        onError={handleError}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    position: "relative",
  },
});
