import * as Linking from "expo-linking";

function createAppDeepLink(path: string): string {
  return Linking.createURL(path);
}

/**
 * Deep link на карточку артикула: whmobile://arts/<artikul>
 */
export function createArtDeepLink(artikul: string): string {
  return createAppDeepLink(`/arts/${encodeURIComponent(artikul)}`);
}

/**
 * Deep link на паллету: whmobile://warehouse/pallets/<palletId>
 */
export function createPalletDeepLink(palletId: string): string {
  return createAppDeepLink(`/warehouse/pallets/${palletId}`);
}

/**
 * Deep link на заявку: whmobile://refiling/asks/<id>
 */
export function createAskDeepLink(id: string): string {
  return createAppDeepLink(`/refiling/asks/${id}`);
}
