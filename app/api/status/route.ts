import { NextResponse } from "next/server";
import { personalInfo } from "@/constants/data";
import { skyFor } from "@/lib/weather";

// Islamabad's weather for the wallpaper. Cached, so visitors never hit Open-Meteo directly.
export const revalidate = 1800;

export async function GET() {
  const { lat, lon } = personalInfo.coords;
  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`, {
      next: { revalidate },
      signal: AbortSignal.timeout(6000),
    });
    const { current } = await res.json();
    return NextResponse.json({ temp: Math.round(current.temperature_2m), sky: skyFor(current.weather_code) });
  } catch {
    return NextResponse.json(null, { status: 503 }); // the desktop keeps a clear sky and shows no reading
  }
}
