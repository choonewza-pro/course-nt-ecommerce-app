"use client";

import { useRef } from "react";
import { ArrowUpRight, CirclePlay } from "lucide-react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 80, damping: 20 },
  },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <motion.div
        className="pointer-events-none absolute -inset-[100px] opacity-30 dark:opacity-20"
        animate={{
          background: [
            "radial-gradient(600px circle at 20% 30%, oklch(0.6 0.15 250 / 0.15), transparent)",
            "radial-gradient(600px circle at 80% 70%, oklch(0.6 0.15 250 / 0.15), transparent)",
            "radial-gradient(600px circle at 20% 30%, oklch(0.6 0.15 250 / 0.15), transparent)",
          ],
        }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 max-w-3xl text-center"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={itemVariants}>
          <Badge asChild className="rounded-full border-border py-1" variant="secondary">
            <Link href="#">
              Just released v1.0.0 <ArrowUpRight className="ml-1 size-4" />
            </Link>
          </Badge>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="mx-auto mt-6 max-w-xl font-medium text-4xl tracking-[-0.04em] sm:text-[2.75rem] md:text-6xl/[1.2]"
        >
          Ship better UI without&nbsp;the&nbsp;hassle
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-2xl text-muted-foreground text-xl md:text-2xl/normal"
        >
          Instead of starting from scratch every time, use thoughtfully designed
          blocks that give you a solid foundation for any UI.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-12 flex items-center justify-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="rounded-full" size="lg">
              Get Started <ArrowUpRight className="h-5! w-5!" />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="rounded-full shadow-none" size="lg" variant="outline">
              <CirclePlay className="h-5! w-5!" /> Watch Demo
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
