export type ScheduleMode = "group" | "private";

// The studio's weekly timetable, Monday (1) to Saturday (6). Weekdays only, no calendar dates:
// the output is the same at build time and in every browser, whatever the date or timezone.
export type ScheduleItem = {
  id: string;
  weekday: number;
  hour: number;
  minute: number;
  trainer: string;
  service: string;
  mode: ScheduleMode;
};

export const SCHEDULE_WEEKDAYS = [1, 2, 3, 4, 5, 6] as const;

const scheduleTemplate: ScheduleItem[] = [
  { id: "r1-mon-0705", weekday: 1, hour: 7, minute: 5, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-mon-0830", weekday: 1, hour: 8, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-mon-0930", weekday: 1, hour: 9, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-mon-1030", weekday: 1, hour: 10, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-mon-1130", weekday: 1, hour: 11, minute: 30, trainer: "Kristina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-mon-1230", weekday: 1, hour: 12, minute: 30, trainer: "Olga · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-mon-1330", weekday: 1, hour: 13, minute: 30, trainer: "Olga · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-mon-1730", weekday: 1, hour: 17, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-mon-1830", weekday: 1, hour: 18, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "p-mon-1500", weekday: 1, hour: 15, minute: 0, trainer: "Olga · Private Studio", service: "One-on-one training", mode: "private" },
  { id: "r1-tue-0705", weekday: 2, hour: 7, minute: 5, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-tue-0830", weekday: 2, hour: 8, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-tue-0930", weekday: 2, hour: 9, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-tue-1030", weekday: 2, hour: 10, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-tue-1130", weekday: 2, hour: 11, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-tue-1230", weekday: 2, hour: 12, minute: 30, trainer: "Kristina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-tue-1330", weekday: 2, hour: 13, minute: 30, trainer: "Kristina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-tue-1730", weekday: 2, hour: 17, minute: 30, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-tue-1830", weekday: 2, hour: 18, minute: 30, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-tue-1930", weekday: 2, hour: 19, minute: 30, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "p-tue-1500", weekday: 2, hour: 15, minute: 0, trainer: "Christina · Private Studio", service: "Duet training", mode: "private" },
  { id: "r1-wed-0705", weekday: 3, hour: 7, minute: 5, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-wed-0830", weekday: 3, hour: 8, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-wed-0930", weekday: 3, hour: 9, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-wed-1030", weekday: 3, hour: 10, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-wed-1130", weekday: 3, hour: 11, minute: 30, trainer: "Kristina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-wed-1230", weekday: 3, hour: 12, minute: 30, trainer: "Olga · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-wed-1330", weekday: 3, hour: 13, minute: 30, trainer: "Olga · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-wed-1730", weekday: 3, hour: 17, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-wed-1830", weekday: 3, hour: 18, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "p-wed-1500", weekday: 3, hour: 15, minute: 0, trainer: "Konstantina · Private Studio", service: "One-on-one training", mode: "private" },
  { id: "r1-thu-0705", weekday: 4, hour: 7, minute: 5, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-thu-0830", weekday: 4, hour: 8, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-thu-0930", weekday: 4, hour: 9, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-thu-1030", weekday: 4, hour: 10, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-thu-1130", weekday: 4, hour: 11, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-thu-1230", weekday: 4, hour: 12, minute: 30, trainer: "Kristina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-thu-1330", weekday: 4, hour: 13, minute: 30, trainer: "Kristina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-thu-1730", weekday: 4, hour: 17, minute: 30, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-thu-1830", weekday: 4, hour: 18, minute: 30, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-thu-1930", weekday: 4, hour: 19, minute: 30, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "p-thu-1500", weekday: 4, hour: 15, minute: 0, trainer: "Christina · Private Studio", service: "Duet training", mode: "private" },
  { id: "r1-fri-0705", weekday: 5, hour: 7, minute: 5, trainer: "Konstantina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-fri-0830", weekday: 5, hour: 8, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-fri-0930", weekday: 5, hour: 9, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-fri-1030", weekday: 5, hour: 10, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-fri-1130", weekday: 5, hour: 11, minute: 30, trainer: "Kristina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-fri-1230", weekday: 5, hour: 12, minute: 30, trainer: "Olga · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-fri-1330", weekday: 5, hour: 13, minute: 30, trainer: "Olga · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-fri-1730", weekday: 5, hour: 17, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-fri-1830", weekday: 5, hour: 18, minute: 30, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "p-fri-1500", weekday: 5, hour: 15, minute: 0, trainer: "Olga · Private Studio", service: "One-on-one training", mode: "private" },
  { id: "r1-sat-0800", weekday: 6, hour: 8, minute: 0, trainer: "Kristina · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-sat-0900", weekday: 6, hour: 9, minute: 0, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-sat-1000", weekday: 6, hour: 10, minute: 0, trainer: "Svetlana · Room 1", service: "Reformer Pilates", mode: "group" },
  { id: "r1-sat-1100", weekday: 6, hour: 11, minute: 0, trainer: "Svetlana · Room 1", service: "Stretching", mode: "group" },
  { id: "r1-sat-1200", weekday: 6, hour: 12, minute: 0, trainer: "Svetlana · Room 1", service: "Stretching", mode: "group" },
  { id: "p-sat-1200", weekday: 6, hour: 12, minute: 0, trainer: "Svetlana · Private Studio", service: "Duet training", mode: "private" },
  { id: "r2-mon-0815", weekday: 1, hour: 8, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-mon-0915", weekday: 1, hour: 9, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-mon-1015", weekday: 1, hour: 10, minute: 15, trainer: "Kristina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-tue-0815", weekday: 2, hour: 8, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-tue-0915", weekday: 2, hour: 9, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-wed-0815", weekday: 3, hour: 8, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-wed-0915", weekday: 3, hour: 9, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-wed-1015", weekday: 3, hour: 10, minute: 15, trainer: "Kristina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-thu-0815", weekday: 4, hour: 8, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-thu-0915", weekday: 4, hour: 9, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-fri-0815", weekday: 5, hour: 8, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-fri-0915", weekday: 5, hour: 9, minute: 15, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-fri-1015", weekday: 5, hour: 10, minute: 15, trainer: "Kristina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-sat-0900", weekday: 6, hour: 9, minute: 0, trainer: "Konstantina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-sat-1000", weekday: 6, hour: 10, minute: 0, trainer: "Kristina · Room 2", service: "Reformer Pilates", mode: "group" },
  { id: "r2-sat-1100", weekday: 6, hour: 11, minute: 0, trainer: "Kristina · Room 2", service: "Reformer Pilates", mode: "group" },
];

export function isStretching(item: ScheduleItem) {
  return item.service === "Stretching";
}

export function minutesOf(item: Pick<ScheduleItem, "hour" | "minute">) {
  return item.hour * 60 + item.minute;
}

/** Monday to Saturday, each with that day's classes of the given mode, in time order
 *  (at the same time, Reformer before Stretching, as on the studio's timetable image). */
export function getWeeklySchedule(mode: ScheduleMode): { weekday: number; items: ScheduleItem[] }[] {
  return SCHEDULE_WEEKDAYS.map((weekday) => ({
    weekday,
    items: scheduleTemplate
      .filter((item) => item.mode === mode && item.weekday === weekday)
      .sort((a, b) => minutesOf(a) - minutesOf(b) || Number(isStretching(a)) - Number(isStretching(b))),
  }));
}

/** The distinct class times Monday to Friday, in order: one row each in the desktop grid,
 *  so the same time sits on the same row on every weekday. */
export function getWeekdayTimeRows(mode: ScheduleMode): number[] {
  const times = scheduleTemplate
    .filter((item) => item.mode === mode && item.weekday <= 5)
    .map(minutesOf);
  return Array.from(new Set(times)).sort((a, b) => a - b);
}
