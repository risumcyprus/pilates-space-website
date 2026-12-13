"use client";

import { useState } from "react";
import { ScheduleSection, type ScheduleSectionCopy } from "@/components/home/ScheduleSection";
import { getWeeklySchedule } from "@/lib/static-schedule";
import type { Mode } from "@/lib/home-page";

type ScheduleModuleProps = {
  copy: ScheduleSectionCopy;
  locale: "ru" | "en";
  id?: string;
  className?: string;
  compact?: boolean;
};

export function ScheduleModule({ copy, locale, id, className, compact = false }: ScheduleModuleProps) {
  const [scheduleMode, setScheduleMode] = useState<Mode>("group");

  return (
    <ScheduleSection
      copy={copy}
      locale={locale}
      scheduleMode={scheduleMode}
      onScheduleModeChange={setScheduleMode}
      scheduleByDay={getWeeklySchedule(scheduleMode)}
      id={id}
      className={className}
      compact={compact}
    />
  );
}
