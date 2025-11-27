import { NextResponse } from "next/server"

// This route is used by the client after sign-in to set an HTTP-only Supabase
// auth cookie so server-side middleware and server components can read the
// session. The import for `@supabase/auth-helpers-nextjs` is done dynamically
// so the dev-bypass mode (DEV_AUTH=true) will not cause a build error when the
// helper package is not installed.
export async function POST(request: Request) {
  // If DEV_AUTH is enabled return a no-op success so local dev flows work
  if (process.env.DEV_AUTH === "true") {
    return NextResponse.json({ ok: true })
  }

  try {
    const body = await request.json()

    // Dynamically import the helper so the project doesn't fail to compile if
    // the package is not installed in a local environment where you want to
    // bypass the backend.
    const pkg = await import("@supabase/auth-helpers-nextjs")
    const setAuthCookie = pkg.setAuthCookie as unknown as (
      req: Request,
      res: typeof NextResponse
    ) => Promise<void>

    // setAuthCookie will add the Set-Cookie header to the response
    const res = NextResponse.json({ ok: true })
    await setAuthCookie(request, res as any)
    return res
  } catch (err) {
    // If the helper package is missing, return a helpful message with 501 so
    // you know to install the dependency for production usage.
    const message = (err as Error).message || String(err)
    return NextResponse.json({ error: message }, { status: 501 })
  }
}
