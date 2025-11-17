import { type NextRequest, NextResponse } from "next/server";
// import { updateSession } from "@/utils/supabase/middleware";

export async function middleware(request: NextRequest) {
  // Temporarily bypass authentication - allow access to all routes
  return NextResponse.next();

  // Uncomment below when you want to enable real authentication
  // return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
