import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { saveSiteData } from "@/lib/site-data";
import { isSiteData } from "@/lib/validate-site";

/**
 * İleride şifre veya NextAuth eklemek için:
 * - middleware.ts ile /admin ve bu route'u koruyun
 * - veya ADMIN_SECRET başlığı doğrulaması ekleyin
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!isSiteData(body)) {
      return NextResponse.json({ error: "Geçersiz veri" }, { status: 400 });
    }
    await saveSiteData(body);
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Kaydedilemedi" }, { status: 500 });
  }
}
