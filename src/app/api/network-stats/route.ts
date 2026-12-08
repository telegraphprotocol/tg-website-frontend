import { NextResponse } from "next/server";
import { getNetworkStats } from "@/lib/network-stats";

// Fetched at request time so a flaky upstream can't fail `next build`; getNetworkStats caches for 5 min
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getNetworkStats());
}
