import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  const host = process.env.NEXT_PUBLIC_DUMMYIDP_CUSTOM_DOMAIN;
  const base = host ? `https://${host}` : req.nextUrl.origin;
  const url = new URL(`${base}/apps/${params.id}/login`);
  url.search = new URLSearchParams((await req.formData()) as any).toString();
  return NextResponse.redirect(url, 302);
}
