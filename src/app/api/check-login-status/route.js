import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();   // ✅ await 필수
  const session = cookieStore.get("session");

  if (session?.value === "true") {
    return NextResponse.json({ loggedIn: true }, { status: 200 });
  }
  return NextResponse.json({ loggedIn: false }, { status: 401 });
}
