export const skies = { clear: "Clear", partly: "Partly cloudy", cloudy: "Cloudy", fog: "Fog", rain: "Rain", storm: "Storm", snow: "Snow" } as const;
export type Sky = keyof typeof skies;

/** WMO weather code to the sky we draw. */
export const skyFor = (code: number): Sky =>
  code < 2 ? "clear" : code === 2 ? "partly" : code === 3 ? "cloudy" : code < 50 ? "fog" : code < 70 || (code >= 80 && code < 83) ? "rain" : code < 87 ? "snow" : "storm";
