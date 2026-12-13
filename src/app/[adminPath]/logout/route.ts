import { NextResponse, type NextRequest } from "next/server";
import { adminBasePath } from "@/lib/admin/config";
import { endAdminSession } from "@/lib/admin/session";

export async function POST(request: NextRequest) {
  if (request.nextUrl.pathname !== adminBasePath() + "/logout") return new NextResponse(null, { status: 404 });
  if (request.headers.get("origin") !== request.nextUrl.origin) return new NextResponse(null, { status: 403 });
  try {
    await endAdminSession();
    return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  } catch {
    return new NextResponse(null, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
