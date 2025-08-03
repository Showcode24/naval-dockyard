"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import type { LucideIcon } from "lucide-react"

interface StatItem {
  icon: LucideIcon
  number: string
  label: string
  delay?: number
}

interface StatsSectionProps {
  stats: StatItem[]
  backgroundColor?: string
  className?: string
}

export function StatsSection({ stats, backgroundColor = "bg-background", className = "" }: StatsSectionProps) {
  const statsRef = useRef<HTMLDivElement>(null)
  const statsInView = useInView(statsRef, { once: true, margin: "-100px 0px" })

  const dramaticFadeInUp = {
    hidden: {
      opacity: 0,
      y: 100,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  return (
    <section
      ref={statsRef}
      className={`py-16 sm:py-24 lg:py-32 ${backgroundColor} relative overflow-hidden ${className}`}
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          className="grid grid-cols-12 gap-6"
          variants={staggerContainer}
          initial="hidden"
          animate={statsInView ? "visible" : "hidden"}
        >
          <div className="col-span-12 lg:col-span-10 lg:col-start-2">
            <div
              className={`grid grid-cols-1 ${stats.length === 2 ? "md:grid-cols-2" : stats.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"} gap-8 sm:gap-12`}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  variants={dramaticFadeInUp}
                  className="text-center group"
                  whileHover={{ scale: 1.05, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.div
                    className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-primary to-primary/70 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-6 sm:mb-10 shadow-2xl"
                    whileHover={{
                      scale: 1.2,
                      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                    }}
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: stat.delay || index * 0.2,
                    }}
                  >
                    <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-primary-foreground" />
                  </motion.div>
                  <motion.h3
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-2 sm:mb-4"
                    initial={{ opacity: 0, scale: 0.3 }}
                    animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 1.2,
                      delay: 0.8 + (stat.delay || index * 0.2),
                      ease: [0.16, 1, 0.3, 1],
                      type: "spring",
                      stiffness: 100,
                    }}
                  >
                    {stat.number}
                  </motion.h3>
                  <motion.p
                    className="text-muted-foreground font-medium text-lg sm:text-xl"
                    initial={{ opacity: 0, y: 30 }}
                    animate={statsInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 1 + (stat.delay || index * 0.2), ease: [0.16, 1, 0.3, 1] }}
                  >
                    {stat.label}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
