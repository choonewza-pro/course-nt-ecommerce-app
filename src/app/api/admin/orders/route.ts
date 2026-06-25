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
  const limit = Math.min(Math.max(parseInt(searchParams.get("limit") ?? "5"), 1), 50)

  const [orders, total] = await Promise.all([
    prisma.orders.findMany({
      take: limit,
      orderBy: { date: "desc" },
      include: { customers: { select: { name: true } } },
    }),
    prisma.orders.count(),
  ])

  return NextResponse.json({
    orders: orders.map((o) => ({
      id: o.id,
      customer: o.customers?.name ?? "—",
      status: o.status ?? "processing",
      total: Number(o.total_amount ?? 0),
      date: o.date?.toISOString() ?? "",
    })),
    total,
  })
}
