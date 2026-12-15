export interface ISklads {
  pogrebi: string;
  merezhi: string;
}

export type SkladCode = keyof ISklads;

/** List filter: one warehouse or both. */
export type SkladPreference = SkladCode | "both";

export const sklads: ISklads = {
  pogrebi: "Погреби",
  merezhi: "Мережі",
};

export const SKLAD_PREFERENCE_LABELS: Record<SkladPreference, string> = {
  pogrebi: "Погреби",
  merezhi: "Мережі",
  both: "Обидва",
};

export const SKLAD_PREFERENCE_OPTIONS: SkladPreference[] = [
  "pogrebi",
  "merezhi",
  "both",
];
