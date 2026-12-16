export const asksKeys = {
  all: ["asks"] as const,
  detail: (id: string) => [...asksKeys.all, id] as const,
  pull: (id: string) => [...asksKeys.all, id, "pull"] as const,
  pulls: () => [...asksKeys.all, "pulls"] as const,
  byArtikul: (artikul: string) =>
    [...asksKeys.all, "by-artikul", { artikul }] as const,
  byDate: (date: string) => [...asksKeys.all, "by-date", { date }] as const,
};
