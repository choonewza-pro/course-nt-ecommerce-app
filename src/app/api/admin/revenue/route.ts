import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import prisma from "@/lib/prisma"

type SessionUser = { id: string; role: string | null }

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })
  const user = session?.user as SessionUser | undefined
  if (!user || user.role !== "admin") {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const period = searchParams.get("period") ?? "30d"
  const days = period === "7d" ? 7 : period === "90d" ? 90 : 30

  const since = new Date()
  since.setDate(since.getDate() - days)
  since.setHours(0, 0, 0, 0)

  const orders = await prisma.orders.findMany({
    where: { date: { gte: since } },
    orderBy: { date: "asc" },
    select: { date: true, total_amount: true },
  })

  const map = new Map<string, { revenue: number; orders: number }>()
  for (const o of orders) {
    if (!o.date) continue
    const key = o.date.toLocaleDateString("th-TH", { day: "2-digit", month: "2-digit" })
    const entry = map.get(key) ?? { revenue: 0, orders: 0 }
    entry.revenue += Number(o.total_amount ?? 0)
    entry.orders += 1
    map.set(key, entry)
  }

  const result = Array.from(map.entries()).map(([date, v]) => ({
    date,
    revenue: v.revenue,
    orders: v.orders,
  }))

  return NextResponse.json(result)
}
