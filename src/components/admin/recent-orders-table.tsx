"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { AdminOrderItem } from "@/types/admin"

const statusBadge = {
  delivered: { label: "จัดส่งแล้ว", variant: "default" as const },
  received: { label: "ได้รับแล้ว", variant: "secondary" as const },
  processing: { label: "กำลังดำเนินการ", variant: "outline" as const },
}

interface RecentOrdersTableProps {
  orders: AdminOrderItem[]
}

export function RecentOrdersTable({ orders }: RecentOrdersTableProps) {
  if (!orders.length) {
    return (
      <div className="flex h-32 items-center justify-center rounded-4xl bg-card shadow-md ring-1 ring-foreground/5">
        <p className="text-sm text-muted-foreground">ไม่มีคำสั่งซื้อ</p>
      </div>
    )
  }

  return (
    <div className="rounded-4xl bg-card shadow-md ring-1 ring-foreground/5">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>ลูกค้า</TableHead>
            <TableHead>สถานะ</TableHead>
            <TableHead>ยอดรวม</TableHead>
            <TableHead>วันที่</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order, i) => {
            const badge = statusBadge[order.status as keyof typeof statusBadge] ?? statusBadge.processing
            return (
              <motion.tr
                key={order.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, type: "spring" as const, stiffness: 100, damping: 16 }}
                whileHover={{ backgroundColor: "var(--muted)", transition: { duration: 0.2 } }}
                className="border-b transition-colors has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted"
              >
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>
                  <Badge variant={badge.variant}>{badge.label}</Badge>
                </TableCell>
                <TableCell>
                  {Intl.NumberFormat("th-TH", { style: "currency", currency: "THB" }).format(order.total)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(order.date).toLocaleDateString("th-TH")}
                </TableCell>
              </motion.tr>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

export function RecentOrdersTableSkeleton() {
  return (
    <div className="animate-pulse rounded-4xl bg-card shadow-md ring-1 ring-foreground/5">
      <div className="p-6">
        <div className="mb-4 flex gap-4">
          <div className="h-4 w-8 rounded bg-muted" />
          <div className="h-4 w-24 rounded bg-muted" />
          <div className="h-4 w-20 rounded bg-muted" />
          <div className="h-4 w-16 rounded bg-muted" />
          <div className="h-4 w-20 rounded bg-muted" />
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-4 py-3">
            <div className="h-4 w-8 rounded bg-muted" />
            <div className="h-4 w-24 rounded bg-muted" />
            <div className="h-5 w-20 rounded-full bg-muted" />
            <div className="h-4 w-16 rounded bg-muted" />
            <div className="h-4 w-20 rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  )
}
