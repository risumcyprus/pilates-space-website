"use client";

import { useMemo, useState } from "react";
import { PublicNav } from "@/components/PublicNav";
import { SiteFooter } from "@/components/SiteFooter";
import { useI18n } from "@/components/LanguageProvider";
import { buildPriceCards, type Mode, type PriceCard } from "@/lib/home-page";

// A card left alone in the last row is centred: in two columns it takes half the width in the
// middle, in three columns it sits in the middle column (Maxim, 27 Dec 2026: Stretching under
// the welcome offer and the packs, bottom row, centre).
function lastRowClass(count: number, index: number) {
  if (index !== count - 1) return "";
  const classes: string[] = [];
  if (count % 2 === 1) classes.push("md:col-span-2 md:mx-auto md:w-[calc(50%-0.5rem)]");
  if (count % 3 === 1) classes.push("2xl:col-span-1 2xl:col-start-2 2xl:mx-0 2xl:w-full");
  else if (count % 2 === 1) classes.push("2xl:col-span-1 2xl:mx-0 2xl:w-full");
  return classes.join(" ");
}

// The /prices page: the former prices pop-up as a page. On a phone the two groups are tabs;
// from the sm breakpoint up both are shown, each under its heading. Every card is rendered
// once, so all prices are in the server HTML.
// Private sessions have two cards with long titles (RU "Индивидуальная тренировка"), so they get
// wide cards: one per row up to lg, then two per row, never three (Maxim, 27 Dec 2026).
const gridClass: Record<Mode, string> = {
  group: "md:grid-cols-2 2xl:grid-cols-3",
  private: "lg:grid-cols-2",
};

// Card titles. Group packs are smaller where their cards are narrow (two columns up to 879px,
// three columns), so "10 занятий" / "20 classes" stay on one line. On phones the RU private title
// shrinks with the screen, so "Индивидуальная" never runs under the price (Maxim, 27 Dec 2026).
const titleClass: Record<Mode, string> = {
  group: "text-[1.55rem] sm:text-[2rem] md:max-[879px]:text-[1.5rem] 2xl:text-[1.6rem]",
  private:
    "text-[1.55rem] max-sm:[&:lang(ru)]:text-[clamp(0.95rem,calc(12.3vw-1.58rem),1.55rem)] sm:text-[2rem]",
};

function PriceCards({ items, mode }: { items: PriceCard[]; mode: Mode }) {
  return (
    <div className={`grid gap-4 ${gridClass[mode]}`}>
      {items.map((item, index) => (
        <article
          key={item.id}
          className={`${mode === "group" ? lastRowClass(items.length, index) : ""} ${item.highlight ? "border-[#efc6cf] bg-[#fdf1f3]" : "border-[#e5dbcc] bg-white/92"} flex h-full flex-col overflow-hidden rounded-[20px] border px-4 py-4 shadow-[0_10px_24px_rgba(24,20,16,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_34px_rgba(24,20,16,0.08)] sm:px-5 sm:py-5`}
        >
          {item.highlight && item.label ? (
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#d12a43] sm:text-[13px]">
              {item.label}
            </p>
          ) : null}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-3 sm:gap-x-6 sm:gap-y-3">
            <div className="min-w-0">
              {item.label && !item.highlight ? (
                <p className="mb-3 text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  {item.label}
                </p>
              ) : null}
              <p className={`font-display ${titleClass[mode]} font-normal leading-[0.98] tracking-tight text-zinc-900`}>
                {item.title}
              </p>
              {item.unitPrice ? (
                <p className="mt-2 text-base leading-none tracking-tight text-zinc-500 sm:text-[1.15rem]">
                  {item.unitPrice}
                </p>
              ) : null}
            </div>

            <p className={`font-display rounded-[14px] border ${item.highlight ? "border-[#efc6cf] bg-white" : "border-[#ece2d5] bg-[#fcfaf6]"} px-3 py-2 text-right text-[2rem] font-normal leading-none tracking-tight text-zinc-900 sm:text-[2.5rem]`}>
              {item.price}
            </p>
          </div>

          {item.note ? (
            <p className="mt-4 text-base leading-tight tracking-tight text-zinc-700 sm:mt-auto sm:text-lg">
              {item.note}
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function PricesPage() {
  const { locale, t } = useI18n();
  const copy = t.homeLite;
  const allPrices = useMemo(() => buildPriceCards(copy), [copy]);
  const [mode, setMode] = useState<Mode>("group");

  const groups: { mode: Mode; heading: string }[] = [
    { mode: "group", heading: copy.groupLessons },
    { mode: "private", heading: copy.privateLessons },
  ];

  return (
    <div className="min-h-screen bg-[#f7f4ef] text-zinc-900">
      <PublicNav />

      <main lang={locale} className="mx-auto max-w-6xl px-1 py-4 sm:px-4 sm:py-10">
        <div className="relative overflow-hidden rounded-[22px] border border-[#e5dbcc] bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.95)_0%,rgba(248,244,237,0.98)_55%,rgba(241,232,220,0.95)_100%)] shadow-[0_24px_80px_rgba(20,16,12,0.12)]">
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/60 to-transparent" />

          <div className="relative p-5 sm:p-8">
            <div className="mb-6 sm:mb-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">PilatesSpace Limassol</p>
              <h1 className="font-display text-3xl tracking-tight sm:text-5xl">{copy.pricesTitle}</h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                {copy.pricesLead}
              </p>
            </div>

            <div className="mb-5 grid w-full grid-cols-2 rounded-[14px] border border-zinc-200 bg-white p-1 text-xs uppercase tracking-[0.12em] shadow-[0_8px_24px_rgba(24,20,16,0.04)] sm:hidden">
              {groups.map((group) => (
                <button
                  key={group.mode}
                  type="button"
                  aria-pressed={mode === group.mode}
                  onClick={() => setMode(group.mode)}
                  className={`rounded-[10px] px-4 py-2 text-center transition ${
                    mode === group.mode
                      ? "border border-zinc-900 bg-zinc-900 text-white"
                      : "text-zinc-500 hover:bg-[#f7f4ef] hover:text-zinc-900"
                  }`}
                >
                  {group.heading}
                </button>
              ))}
            </div>

            {groups.map((group, index) => (
              <section
                key={group.mode}
                className={`${index > 0 ? "sm:mt-8" : ""} ${mode === group.mode ? "" : "hidden sm:block"}`.trim()}
              >
                <div className="mb-4 hidden items-center gap-3 sm:flex">
                  <h2 className="text-base uppercase tracking-[0.16em] text-zinc-500">{group.heading}</h2>
                  <div className="h-px flex-1 bg-zinc-300" />
                </div>
                <PriceCards mode={group.mode} items={allPrices.filter((item) => item.mode === group.mode)} />
              </section>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
