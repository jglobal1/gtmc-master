import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function ErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>
}) {
  const params = await searchParams

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <div className="text-center space-y-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive text-destructive-foreground mx-auto font-bold text-xl">
              !
            </div>
            <h1 className="text-2xl font-bold text-foreground">Error</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Something Went Wrong</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {params?.error ? (
                <p className="text-sm text-destructive">Error: {params.error}</p>
              ) : (
                <p className="text-sm text-muted-foreground">An error occurred. Please try again.</p>
              )}
              <Link href="/auth/login">
                <Button className="w-full">Back to Login</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
