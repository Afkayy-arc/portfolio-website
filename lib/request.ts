import type { NextRequest } from "next/server";

export const clientIp = (r: NextRequest) => r.headers.get("x-forwarded-for")?.split(",")[0].trim() || r.headers.get("x-real-ip") || "unknown";
