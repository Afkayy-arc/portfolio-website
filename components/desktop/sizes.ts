import type { AppId } from "@/constants/data";

export const appSizes: Record<AppId, [width: number, height: number]> = {
  about: [600, 400], talkvane: [760, 500], ticketrush: [980, 640], tapreview: [520, 620], clinic: [720, 480], projects: [720, 520],
  calendar: [560, 480], terminal: [680, 420], experience: [620, 520], cv: [460, 240], contact: [540, 600],
};
