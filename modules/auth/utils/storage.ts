import * as SecureStore from "expo-secure-store";
import type { User } from "@/modules/auth/api/types";

/**
 * Схема типов для всех ключей auth storage
 * Добавляй сюда новые ключи при необходимости
 */
type AuthStorageSchema = {
  auth_token: string;
  auth_user: User;
};

/**
 * Тип для всех допустимых ключей auth storage
 */
type StorageKey = keyof AuthStorageSchema;

const STORAGE_KEYS: StorageKey[] = ["auth_token", "auth_user"];

/** In-memory session so API calls do not wait on disk after login. */
const memoryStore = new Map<StorageKey, AuthStorageSchema[StorageKey]>();

function serializeValue<K extends StorageKey>(
  value: AuthStorageSchema[K],
): string {
  return typeof value === "string" ? value : JSON.stringify(value);
}

function deserializeValue<K extends StorageKey>(
  raw: string,
): AuthStorageSchema[K] {
  try {
    return JSON.parse(raw) as AuthStorageSchema[K];
  } catch {
    return raw as AuthStorageSchema[K];
  }
}

function getWebStorage(): Storage | null {
  try {
    if (typeof localStorage === "undefined") {
      return null;
    }
    return localStorage;
  } catch {
    return null;
  }
}

async function isSecureStoreAvailable(): Promise<boolean> {
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
}

async function readRawItem(key: StorageKey): Promise<string | null> {
  if (await isSecureStoreAvailable()) {
    return SecureStore.getItemAsync(key);
  }

  return getWebStorage()?.getItem(key) ?? null;
}

async function writeRawItem(key: StorageKey, value: string): Promise<void> {
  if (await isSecureStoreAvailable()) {
    await SecureStore.setItemAsync(key, value);
    return;
  }

  const webStorage = getWebStorage();
  if (!webStorage) {
    throw new Error("Web storage is unavailable");
  }
  webStorage.setItem(key, value);
}

async function deleteRawItem(key: StorageKey): Promise<void> {
  if (await isSecureStoreAvailable()) {
    await SecureStore.deleteItemAsync(key);
    return;
  }

  getWebStorage()?.removeItem(key);
}

/**
 * Получить значение из auth storage с автоматической десериализацией
 *
 * @template K - ключ из схемы auth storage
 * @param key - ключ для получения данных
 * @returns значение типа, соответствующего ключу, или null
 */
export const getItem = async <K extends StorageKey>(
  key: K,
): Promise<AuthStorageSchema[K] | null> => {
  const cached = memoryStore.get(key);
  if (cached !== undefined) {
    return cached as AuthStorageSchema[K];
  }

  try {
    const item = await readRawItem(key);

    if (item === null) {
      return null;
    }

    const parsed = deserializeValue<K>(item);
    memoryStore.set(key, parsed);
    return parsed;
  } catch (error) {
    console.error(`Ошибка чтения из auth storage (${key}):`, error);
    return null;
  }
};

/**
 * Сохранить значение в auth storage с автоматической сериализацией
 *
 * @template K - ключ из схемы auth storage
 * @param key - ключ для сохранения данных
 * @param value - значение для сохранения
 */
export const setItem = async <K extends StorageKey>(
  key: K,
  value: AuthStorageSchema[K],
): Promise<void> => {
  memoryStore.set(key, value);

  try {
    await writeRawItem(key, serializeValue(value));
  } catch (error) {
    console.error(`Ошибка записи в auth storage (${key}):`, error);
  }
};

/**
 * Удалить значение из auth storage
 *
 * @template K - ключ из схемы auth storage
 * @param key - ключ для удаления
 */
export const removeItem = async <K extends StorageKey>(
  key: K,
): Promise<void> => {
  memoryStore.delete(key);

  try {
    await deleteRawItem(key);
  } catch (error) {
    console.error(`Ошибка удаления из auth storage (${key}):`, error);
  }
};

/**
 * Очистить весь auth storage (удалить все ключи из схемы)
 */
export const clear = async (): Promise<void> => {
  memoryStore.clear();

  try {
    await Promise.all(STORAGE_KEYS.map((key) => deleteRawItem(key)));
  } catch (error) {
    console.error("Ошибка очистки auth storage:", error);
  }
};
