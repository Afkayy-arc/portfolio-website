// Dates are always Islamabad's, wherever the visitor is.
const timeZone = "Asia/Karachi";
const part = (o: Intl.DateTimeFormatOptions, at = Date.now()) => new Intl.DateTimeFormat("en-GB", { timeZone, ...o }).format(at);

export type Phase = "day" | "dusk" | "night";
export const clock = () => part({ hour: "2-digit", minute: "2-digit" });
export const phaseNow = (): Phase => {
  const h = +part({ hour: "2-digit", hourCycle: "h23" });
  return h >= 7 && h < 16 ? "day" : h >= 5 && h < 19 ? "dusk" : "night";
};
/** "Tuesday 29 Dec", a number of days from today. */
export const dayName = (days: number) => part({ weekday: "long", day: "numeric", month: "short" }, Date.now() + days * 864e5);
/** Days until the next given weekday (0 = Sunday), never today. */
export const daysUntil = (weekday: number) => {
  const today = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(part({ weekday: "short" }));
  return (weekday - today + 7) % 7 || 7;
};
