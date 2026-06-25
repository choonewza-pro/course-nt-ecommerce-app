"use client"

import { motion } from "framer-motion"
import type { Period } from "@/types/admin"

const options: { value: Period; label: string }[] = [
  { value: "7d", label: "7 วัน" },
  { value: "30d", label: "30 วัน" },
  { value: "90d", label: "90 วัน" },
]

interface PeriodSelectorProps {
  value: Period
  onChange: (v: Period) => void
}

export default function PeriodSelector({ value, onChange }: PeriodSelectorProps) {
  return (
    <div className="relative flex rounded-full bg-muted p-1">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className="relative z-10 px-4 py-1.5 text-sm font-medium transition-colors"
        >
          {value === opt.value && (
            <motion.div
              layoutId="period-bg"
              className="absolute inset-0 rounded-full bg-background shadow-sm"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative z-10">{opt.label}</span>
        </button>
      ))}
    </div>
  )
}
