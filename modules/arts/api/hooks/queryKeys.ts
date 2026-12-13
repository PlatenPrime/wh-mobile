export const artsKeys = {
  all: ["arts"] as const,
  infinite: (
    params: { limit: number; search: string } & Record<
      string,
      string | number | boolean
    >,
  ) => [...artsKeys.all, "infinite", params] as const,
  byZone: (zone: string) => [...artsKeys.all, "by-zone", zone] as const,
  detail: (artikul: string) =>
    [...artsKeys.all, "detail", { artikul }] as const,
  btrade: (artikul: string) =>
    [...artsKeys.all, "btrade", { artikul }] as const,
};
