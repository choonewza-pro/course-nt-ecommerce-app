"use client"

import { useEffect, useState, useCallback } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { RiRefundLine, RiShoppingBagLine, RiTimeLine, RiBox3Line, RiGroupLine } from "@remixicon/react"
import type { AdminStats, RevenuePoint, AdminOrderItem, Period } from "@/types/admin"
import { KpiCard, KpiCardSkeleton } from "@/components/admin/kpi-card"
import PeriodSelector from "@/components/admin/period-selector"
import { RecentOrdersTable, RecentOrdersTableSkeleton } from "@/components/admin/recent-orders-table"
import dynamic from "next/dynamic"

const RevenueChart = dynamic<{ data: RevenuePoint[]; loading: boolean }>(
  () => import("@/components/admin/revenue-chart"),
  { ssr: false },
)

const kpis = [
  { key: "todaySales", label: "ยอดขายวันนี้", icon: RiRefundLine, color: "emerald" },
  { key: "todayOrders", label: "คำสั่งซื้อวันนี้", icon: RiShoppingBagLine, color: "blue" },
  { key: "pendingOrders", label: "รอดำเนินการ", icon: RiTimeLine, color: "amber" },
  { key: "totalProducts", label: "สินค้าทั้งหมด", icon: RiBox3Line, color: "violet" },
  { key: "totalUsers", label: "ผู้ใช้ทั้งหมด", icon: RiGroupLine, color: "rose" },
] as const

const spring = { type: "spring" as const, stiffness: 120, damping: 14 }

function ErrorSection({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center gap-3 rounded-4xl bg-red-50 p-8 text-center dark:bg-red-950/20"
    >
      <p className="text-sm text-red-600 dark:text-red-400">{message}</p>
      <button
        onClick={onRetry}
        className="inline-flex h-9 items-center gap-1.5 rounded-4xl bg-red-600 px-4 text-sm font-medium text-white hover:bg-red-700"
      >
        ลองใหม่
      </button>
    </motion.div>
  )
}

export default function DashboardClient() {
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [statsLoading, setStatsLoading] = useState(true)
  const [statsError, setStatsError] = useState<string | null>(null)

  const [revenue, setRevenue] = useState<RevenuePoint[]>([])
  const [revenueLoading, setRevenueLoading] = useState(true)
  const [revenueError, setRevenueError] = useState<string | null>(null)

  const [period, setPeriod] = useState<Period>("30d")

  const [orders, setOrders] = useState<AdminOrderItem[]>([])
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [ordersError, setOrdersError] = useState<string | null>(null)

  const fetchStats = useCallback(async () => {
    try {
      setStatsError(null)
      const res = await fetch("/api/admin/stats")
      if (!res.ok) throw new Error("Failed to fetch stats")
      const data = await res.json()
      setStats(data)
    } catch {
      setStatsError("ไม่สามารถโหลดสถิติได้")
    } finally {
      setStatsLoading(false)
    }
  }, [])

  const fetchRevenue = useCallback(async (p: Period) => {
    setRevenueLoading(true)
    try {
      setRevenueError(null)
      const res = await fetch(`/api/admin/revenue?period=${p}`)
      if (!res.ok) throw new Error("Failed to fetch revenue")
      const data = await res.json()
      setRevenue(data)
    } catch {
      setRevenueError("ไม่สามารถโหลดข้อมูลรายได้")
    } finally {
      setRevenueLoading(false)
    }
  }, [])

  const fetchOrders = useCallback(async () => {
    try {
      setOrdersError(null)
      const res = await fetch("/api/admin/orders?limit=5")
      if (!res.ok) throw new Error("Failed to fetch orders")
      const data = await res.json()
      setOrders(data.orders)
    } catch {
      setOrdersError("ไม่สามารถโหลดคำสั่งซื้อล่าสุด")
    } finally {
      setOrdersLoading(false)
    }
  }, [])

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    fetchStats()
    fetchOrders()
  }, [fetchStats, fetchOrders])

  useEffect(() => {
    fetchRevenue(period)
  }, [period, fetchRevenue])
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    const interval = setInterval(() => {
      fetchStats()
      fetchOrders()
    }, 30_000)
    return () => clearInterval(interval)
  }, [fetchStats, fetchOrders])

  function handleRetry(type: "stats" | "revenue" | "orders") {
    if (type === "stats") { setStatsLoading(true); fetchStats() }
    if (type === "revenue") { setRevenueLoading(true); fetchRevenue(period) }
    if (type === "orders") { setOrdersLoading(true); fetchOrders() }
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ staggerChildren: 0.08 }}
      className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 p-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring}
      >
        <h1 className="font-heading text-2xl font-medium">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">ภาพรวมร้านค้าของคุณ</p>
      </motion.div>

      <AnimatePresence mode="wait">
        {statsError ? (
          <motion.div key="stats-error" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
            <ErrorSection message={statsError} onRetry={() => handleRetry("stats")} />
          </motion.div>
        ) : statsLoading ? (
          <motion.div key="stats-loading" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <KpiCardSkeleton key={i} />
            ))}
          </motion.div>
        ) : stats ? (
          <motion.div key="stats-content" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {kpis.map((kpi) => (
              <KpiCard
                key={kpi.key}
                label={kpi.label}
                value={stats[kpi.key as keyof AdminStats] as number}
                icon={kpi.icon}
                color={kpi.color}
              />
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-heading text-lg font-medium">รายได้</h2>
        <PeriodSelector value={period} onChange={setPeriod} />
      </motion.div>

      <AnimatePresence mode="wait">
        {revenueError ? (
          <motion.div key="revenue-error" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
            <ErrorSection message={revenueError} onRetry={() => handleRetry("revenue")} />
          </motion.div>
        ) : (
          <motion.div key="revenue-chart" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="rounded-4xl bg-card p-6 shadow-md ring-1 ring-foreground/5">
            <RevenueChart data={revenue} loading={revenueLoading} />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
        <h2 className="mb-4 font-heading text-lg font-medium">คำสั่งซื้อล่าสุด</h2>
        <AnimatePresence mode="wait">
          {ordersError ? (
            <ErrorSection message={ordersError} onRetry={() => handleRetry("orders")} />
          ) : ordersLoading ? (
            <RecentOrdersTableSkeleton />
          ) : (
            <RecentOrdersTable orders={orders} />
          )}
        </AnimatePresence>
      </motion.div>
    </motion.main>
  )
}
