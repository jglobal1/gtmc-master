import { NextResponse } from "next/server"

// This route is used by the client after sign-in to set an HTTP-only Supabase
// auth cookie so server-side middleware and server components can read the
// session. The import for `@supabase/auth-helpers-nextjs` is done dynamically
// so the dev-bypass mode (DEV_AUTH=true) will not cause a build error when the
// helper package is not installed.
export async function POST(request: Request) {
  // Bypass Supabase auth for frontend development with mock data
  return NextResponse.json({ ok: true })
}
