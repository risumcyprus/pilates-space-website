import Link from "next/link";
import { BOOKING_PAGE_PATH } from "@/lib/booking";
import {
  formatClockTime,
  getTrainerName,
  privateBookingPhone,
  whatsappHref,
  contactPhoneHref,
  type Mode,
  type ScheduleDay,
} from "@/lib/home-page";
import { translations } from "@/lib/i18n";
import { getTileColors } from "@/lib/schedule-colors";
import { getWeekdayTimeRows, isStretching, minutesOf, type ScheduleItem } from "@/lib/static-schedule";

export type ScheduleSectionCopy = {
  join: string;
  group: string;
  private: string;
};

type ScheduleSectionProps = {
  copy: ScheduleSectionCopy;
  locale: "ru" | "en";
  scheduleMode: Mode;
  onScheduleModeChange: (mode: Mode) => void;
  scheduleByDay: ScheduleDay[];
  id?: string;
  className?: string;
  compact?: boolean;
};

// One class: a coloured tile with the time large and the trainer's name under it.
// Only Stretching names the class; everything else is Reformer Pilates.
function ScheduleTile({ item, locale, compact }: { item: ScheduleItem; locale: "ru" | "en"; compact: boolean }) {
  const colors = getTileColors(item);
  return (
    <Link
      href={BOOKING_PAGE_PATH}
      style={{ backgroundColor: colors.background, borderColor: colors.border }}
      className="block rounded-[12px] border px-1 py-2 text-center transition hover:brightness-[0.97] hover:shadow-[0_6px_16px_rgba(24,20,16,0.08)] md:py-1.5 lg:py-2"
    >
      <p
        className={`font-bold leading-none tracking-tight tabular-nums text-zinc-900 ${
          compact ? "text-[1.3rem] md:text-[1.2rem] lg:text-[1.45rem]" : "text-[1.35rem] md:text-[1.3rem] lg:text-[1.7rem]"
        }`}
      >
        {formatClockTime(item.hour, item.minute)}
      </p>
      {isStretching(item) ? (
        <p className="mt-1 text-[0.78rem] font-semibold leading-tight text-zinc-700 lg:text-[0.85rem]">
          {translations[locale].schedule.stretching}
        </p>
      ) : null}
      <p className="mt-1 truncate text-[0.8rem] leading-tight text-zinc-600 lg:text-[0.9rem]">
        {getTrainerName(item.trainer)}
      </p>
    </Link>
  );
}

function DayHeading({ weekday, locale, className = "" }: { weekday: number; locale: "ru" | "en"; className?: string }) {
  return (
    <h3
      className={`text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-800 lg:text-[13px] lg:tracking-[0.1em] ${className}`.trim()}
    >
      {translations[locale].schedule.weekdays[weekday - 1]}
    </h3>
  );
}

// Phone: the days one under another, each day's tiles three across.
function PhoneSchedule({ days, locale, compact }: { days: ScheduleDay[]; locale: "ru" | "en"; compact: boolean }) {
  return (
    <div className="space-y-6 md:hidden">
      {days.map((day) => (
        <section key={day.weekday}>
          <DayHeading weekday={day.weekday} locale={locale} className="mb-2.5 !text-left !text-[13px]" />
          {day.items.length === 0 ? (
            <p className="text-sm text-zinc-400">{translations[locale].schedule.noClasses}</p>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {day.items.map((item) => (
                <ScheduleTile key={item.id} item={item} locale={locale} compact={compact} />
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

// Tablet and desktop: six columns. Monday to Friday share one row per class time, so the same
// time sits on the same row and a day without that class leaves a gap; Saturday is stacked from the top.
function WeekGrid({
  days,
  locale,
  compact,
  scheduleMode,
}: {
  days: ScheduleDay[];
  locale: "ru" | "en";
  compact: boolean;
  scheduleMode: Mode;
}) {
  const timeRows = getWeekdayTimeRows(scheduleMode);
  const weekdays = days.filter((day) => day.weekday <= 5);
  const saturday = days.find((day) => day.weekday === 6);
  const gap = "gap-x-2 lg:gap-x-3";

  return (
    <div className={`hidden grid-cols-6 gap-y-3 md:grid ${gap}`}>
      {days.map((day) => (
        <DayHeading key={day.weekday} weekday={day.weekday} locale={locale} />
      ))}

      <div
        className={`col-span-5 grid grid-cols-5 gap-y-2 lg:gap-y-2.5 ${gap}`}
        style={{ gridTemplateRows: `repeat(${timeRows.length}, auto)` }}
      >
        {weekdays.flatMap((day) =>
          day.items.map((item) => (
            <div
              key={item.id}
              style={{ gridColumn: day.weekday, gridRow: timeRows.indexOf(minutesOf(item)) + 1 }}
            >
              <ScheduleTile item={item} locale={locale} compact={compact} />
            </div>
          )),
        )}
      </div>

      <div className="flex flex-col gap-2 lg:gap-2.5">
        {saturday?.items.map((item) => (
          <ScheduleTile key={item.id} item={item} locale={locale} compact={compact} />
        ))}
      </div>
    </div>
  );
}

export function ScheduleSection({
  copy,
  locale,
  scheduleMode,
  onScheduleModeChange,
  scheduleByDay,
  id = "schedule",
  className = "",
  compact = false,
}: ScheduleSectionProps) {
  const privateCopy = translations[locale].homeLite;
  const scheduleCopy = translations[locale].schedule;

  return (
    <section
      id={id}
      className={`mx-auto max-w-6xl ${compact ? "px-2 pb-6 sm:px-3 sm:pb-8" : "px-4 pb-14"} ${className}`.trim()}
    >
      <div className={`flex flex-col md:flex-row md:items-end md:justify-between ${compact ? "mb-5 gap-4" : "mb-8 gap-5"}`}>
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">{scheduleCopy.eyebrow}</p>
          <h2 className={`font-display mt-2 tracking-tight ${compact ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"}`}>
            {scheduleMode === "group" ? scheduleCopy.groupTitle : copy.join}
          </h2>
          {scheduleMode === "group" ? (
            <p className={`max-w-2xl leading-relaxed text-zinc-600 ${compact ? "mt-2 text-sm" : "mt-3 text-sm sm:text-base"}`}>
              {privateCopy.join}
            </p>
          ) : null}
        </div>

        <div className={`inline-flex w-full rounded-[14px] border border-zinc-200 bg-white p-1 shadow-[0_8px_24px_rgba(24,20,16,0.04)] md:w-auto ${compact ? "md:self-start" : ""}`}>
          {(["group", "private"] as const).map((mode) => {
            const active = scheduleMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onScheduleModeChange(mode)}
                className={`flex-1 rounded-[10px] font-medium uppercase tracking-[0.12em] transition md:flex-none ${compact ? "px-4 py-2 text-xs" : "px-6 py-2.5 text-sm"} ${
                  active ? "border border-zinc-900 bg-zinc-900 text-white" : "text-zinc-500 hover:bg-[#f7f4ef] hover:text-zinc-900"
                }`}
              >
                {mode === "group" ? copy.group : copy.private}
              </button>
            );
          })}
        </div>
      </div>

      {scheduleMode === "private" ? (
        <div className="overflow-hidden rounded-[24px] border border-[#ddd2c2] bg-[linear-gradient(135deg,#fffdfa_0%,#f4ede2_100%)] shadow-[0_12px_34px_rgba(24,20,16,0.06)]">
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">{privateCopy.privateBadge}</p>
              <p className="font-display mt-3 text-3xl leading-tight tracking-tight text-zinc-900 sm:text-4xl">
                {privateCopy.privateTitle}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg">
                {privateCopy.privateMessage}
              </p>
            </div>
            <div className="rounded-[20px] border border-white/70 bg-white/85 p-5 shadow-[0_10px_24px_rgba(24,20,16,0.04)]">
              <p className="text-[10px] uppercase tracking-[0.16em] text-zinc-500">{privateCopy.adminPhone}</p>
              <a
                href={contactPhoneHref}
                className="font-display mt-3 inline-flex text-4xl leading-none tracking-tight text-zinc-900 transition hover:text-zinc-700"
              >
                {privateBookingPhone}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center rounded-[14px] border border-zinc-900 bg-zinc-900 px-6 py-3 text-xs uppercase tracking-[0.18em] text-white shadow-[0_8px_24px_rgba(24,20,16,0.06)] transition hover:-translate-y-0.5 hover:bg-zinc-800"
              >
                {privateCopy.whatsappButton}
              </a>
            </div>
          </div>
        </div>
      ) : (
        <>
          <PhoneSchedule days={scheduleByDay} locale={locale} compact={compact} />
          <WeekGrid days={scheduleByDay} locale={locale} compact={compact} scheduleMode={scheduleMode} />
        </>
      )}
    </section>
  );
}
