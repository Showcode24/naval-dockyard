"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { CheckCircle2 } from "lucide-react"

interface QualityAssuranceSectionProps {
  title: string
  description: string
  backgroundColor?: string
  className?: string
}

export function QualityAssuranceSection({
  title,
  description,
  backgroundColor = "bg-muted/30",
  className = "",
}: QualityAssuranceSectionProps) {
  const qualityRef = useRef<HTMLDivElement>(null)
  const qualityInView = useInView(qualityRef, { once: true, margin: "-200px 0px" })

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
      ref={qualityRef}
      className={`py-16 sm:py-24 lg:py-32 ${backgroundColor} relative overflow-hidden ${className}`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gradient-to-tl from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -40, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" animate={qualityInView ? "visible" : "hidden"}>
          {/* Section Header */}
          <div className="grid grid-cols-12 gap-6">
            <motion.div variants={dramaticFadeInUp} className="col-span-12 text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                {title}
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8">{description}</p>

                {/* Quality Commitment Statement */}
                <motion.div
                  className="inline-flex items-center px-6 py-3 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/20"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={qualityInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    duration: 0.8,
                    delay: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <CheckCircle2 className="w-5 h-5 mr-3 text-primary" />
                  <span className="text-primary font-semibold">Quality Guaranteed</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
