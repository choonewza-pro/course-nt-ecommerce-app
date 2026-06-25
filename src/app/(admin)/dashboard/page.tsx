import { connection } from "next/server"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Suspense } from "react"
import { auth } from "@/lib/auth"
import DashboardClient from "./dashboard-client"

type SessionUser = { id: string; role: string | null }

async function AdminGate({ children }: { children: React.ReactNode }) {
  await connection()
  const session = await auth.api.getSession({ headers: await headers() })
  const user = session?.user as SessionUser | undefined

  if (!user || user.role !== "admin") {
    redirect("/")
  }

  return <>{children}</>
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><div className="size-8 animate-spin rounded-full border-4 border-muted border-t-primary" /></div>}>
      <AdminGate>
        <DashboardClient />
      </AdminGate>
    </Suspense>
  )
}
