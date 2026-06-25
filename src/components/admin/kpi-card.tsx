"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import type { RemixiconComponentType } from "@remixicon/react"

const colorMap = {
  emerald: { bg: "bg-emerald-50 dark:bg-emerald-950/20", icon: "text-emerald-600 dark:text-emerald-400", ring: "ring-emerald-200/50 dark:ring-emerald-800/30" },
  blue: { bg: "bg-blue-50 dark:bg-blue-950/20", icon: "text-blue-600 dark:text-blue-400", ring: "ring-blue-200/50 dark:ring-blue-800/30" },
  amber: { bg: "bg-amber-50 dark:bg-amber-950/20", icon: "text-amber-600 dark:text-amber-400", ring: "ring-amber-200/50 dark:ring-amber-800/30" },
  violet: { bg: "bg-violet-50 dark:bg-violet-950/20", icon: "text-violet-600 dark:text-violet-400", ring: "ring-violet-200/50 dark:ring-violet-800/30" },
  rose: { bg: "bg-rose-50 dark:bg-rose-950/20", icon: "text-rose-600 dark:text-rose-400", ring: "ring-rose-200/50 dark:ring-rose-800/30" },
} as const

function useCountUp(target: number, enabled: boolean): number {
  const [count, setCount] = useState(0)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)

  useEffect(() => {
    if (!enabled) return
    startRef.current = null
    const duration = 800

    function animate(now: number) {
      if (startRef.current === null) startRef.current = now
      const elapsed = now - startRef.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [target, enabled])

  return count
}

interface KpiCardProps {
  label: string
  value: number
  icon: RemixiconComponentType
  color: keyof typeof colorMap
}

export function KpiCard({ label, value, icon: Icon, color }: KpiCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-40px" })
  const displayValue = useCountUp(value, isInView)
  const c = colorMap[color]

  return (
    <motion.div
      ref={ref}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`flex items-center gap-4 rounded-4xl p-5 shadow-md ring-1 ring-foreground/5 transition-shadow hover:shadow-lg ${c.bg} ${c.ring}`}
    >
      <div className={`flex size-12 shrink-0 items-center justify-center rounded-full bg-white/70 backdrop-blur dark:bg-white/10 ${c.icon}`}>
        <Icon className="size-6" />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <motion.p
          key={value}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-heading text-2xl font-medium tabular-nums"
        >
          {Intl.NumberFormat("th-TH").format(displayValue)}
        </motion.p>
      </div>
    </motion.div>
  )
}

export function KpiCardSkeleton() {
  return (
    <div className="flex animate-pulse items-center gap-4 rounded-4xl bg-card p-5 shadow-md ring-1 ring-foreground/5">
      <div className="size-12 rounded-full bg-muted" />
      <div className="flex flex-col gap-2">
        <div className="h-3 w-16 rounded-full bg-muted" />
        <div className="h-6 w-20 rounded-full bg-muted" />
      </div>
    </div>
  )
}
