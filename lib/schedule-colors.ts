import { getTrainerName } from "@/lib/home-page";
import { isStretching, type ScheduleItem } from "@/lib/static-schedule";

// Schedule tile colours, as on the studio's timetable image: one colour per trainer,
// and one for Stretching whoever teaches it. Change them here only.
export type TileColors = { background: string; border: string };

const TRAINER_COLORS: Record<string, TileColors> = {
  Konstantina: { background: "#F6D3B6", border: "#E2B897" }, // peach
  Svetlana: { background: "#C9F2CE", border: "#A4DDAB" }, // light green
  Kristina: { background: "#EAD5F5", border: "#CDB2E0" }, // lilac
  Olga: { background: "#A9F0F5", border: "#7FD3DA" }, // light blue
};

const STRETCHING_COLORS: TileColors = { background: "#B6F59F", border: "#8ED676" }; // brighter green

const FALLBACK_COLORS: TileColors = { background: "#FFFFFF", border: "#E4E4E7" };

export function getTileColors(item: ScheduleItem): TileColors {
  if (isStretching(item)) return STRETCHING_COLORS;
  return TRAINER_COLORS[getTrainerName(item.trainer)] ?? FALLBACK_COLORS;
}
