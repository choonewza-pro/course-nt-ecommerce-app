"use client"

import { motion } from "framer-motion"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"
import type { RevenuePoint } from "@/types/admin"

type TooltipPayload = Array<{ value: number; payload: { orders: number } }>

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: TooltipPayload; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-2xl bg-popover px-4 py-3 text-sm shadow-lg ring-1 ring-foreground/10">
      <p className="font-medium text-foreground">{label}</p>
      <p className="text-emerald-600 dark:text-emerald-400">
        {Intl.NumberFormat("th-TH", { style: "currency", currency: "THB" }).format(payload[0].value)}
      </p>
      <p className="text-muted-foreground">{payload[0].payload.orders} ออเดอร์</p>
    </div>
  )
}

interface RevenueChartProps {
  data: RevenuePoint[]
  loading: boolean
}

export default function RevenueChart({ data, loading }: RevenueChartProps) {
  if (loading) {
    return (
      <div className="flex h-[300px] items-center justify-center">
        <div className="size-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
      </div>
    )
  }

  if (!data.length) {
    return (
      <div className="flex h-[300px] items-center justify-center">
        <p className="text-sm text-muted-foreground">ไม่มีข้อมูลในช่วงเวลานี้</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            className="text-muted-foreground"
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12 }}
            className="text-muted-foreground"
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => Intl.NumberFormat("th-TH").format(v)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="var(--color-primary, oklch(0.508 0.118 165.612))"
            strokeWidth={2}
            dot={{ r: 3, fill: "var(--color-primary, oklch(0.508 0.118 165.612))" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
