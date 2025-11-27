import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  // Bypass all Supabase checks - allow all requests for frontend development
  return NextResponse.next({ request })
}
