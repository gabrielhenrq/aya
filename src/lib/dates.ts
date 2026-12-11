import type { Bookable } from "@/types";

/** Próximas datas do item, sempre a partir de amanhã. */
export function nextSessions({ sessions = [], weeks = 3 }: Bookable, now = new Date()): Date[] {
  return Array.from({ length: weeks }, (_, week) =>
    sessions.map(({ weekday, time }) => {
      const [hour, minute] = time.split(":").map(Number);
      const days = ((weekday - now.getDay() + 7) % 7 || 7) + week * 7;
      return new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, hour, minute);
    }),
  ).flat().sort((a, b) => a.getTime() - b.getTime());
}

const weekdayFormat = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });
const dayFormat = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long" });

/** "Terça-feira, 15 de dezembro, 19h30" */
export function formatSession(value: Date | string): string {
  const date = new Date(value);
  const minutes = date.getMinutes();
  const day = weekdayFormat.format(date);
  return `${day[0].toUpperCase()}${day.slice(1)}, ${date.getHours()}h${minutes ? String(minutes).padStart(2, "0") : ""}`;
}

export const formatDay = (value: Date | string) => dayFormat.format(new Date(value));

export function closingDay(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatDay(date);
}

export const isUpcoming = (slot?: string) => !!slot && new Date(slot).getTime() > Date.now();
