import calendar2026 from "./calendar-2026.json";
import calendar2027 from "./calendar-2027.json";

export const calendar = [...calendar2026, ...calendar2027];

export const availableYears = Array.from(
  new Set(
    calendar
      .filter((d) => d.date)
      .map((d) => d.date.split("-")[0]),
  ),
);

export const availableMonths = availableYears.flatMap((year) =>
  Array.from({ length: 12 }, (_, i) => ({
    year,
    month: String(i),
  })),
);
