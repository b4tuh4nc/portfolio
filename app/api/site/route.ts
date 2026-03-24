import { NextResponse } from "next/server";
import { loadSiteData } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await loadSiteData();
  return NextResponse.json(data);
}
