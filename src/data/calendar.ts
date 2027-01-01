import calendar2026 from "./calendar-2026.json";
import calendar2027 from "./calendar-2027.json";

export const calendar = [...calendar2026, ...calendar2027];

export const availableMonths = Array.from(
  new Set(
    calendar
      .filter((d) => d.date)
      .map((d) => {
        const [year, month] = d.date.split("-");
        return `${year}-${Number(month) - 1}`;
      }),
  ),
).map((key) => {
  const [year, month] = key.split("-");
  return { year, month };
});
