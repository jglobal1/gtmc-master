// Minimal ambient declaration to avoid TypeScript errors when
// `@supabase/auth-helpers-nextjs` is not installed in dev environments.
declare module "@supabase/auth-helpers-nextjs" {
  // The real package exports helpers for setting cookies in Next.js. We
  // declare a very small surface so the project type-checks when the
  // dependency is missing. If you install the package later, real types
  // from the package will be used instead.
  export function setAuthCookie(req: Request, res: any): Promise<void>
  export function removeAuthCookie(req: Request, res: any): Promise<void>
  export const SupabaseAuth: any
}
