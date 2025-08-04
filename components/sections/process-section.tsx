"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight } from "lucide-react"

interface ProcessStep {
  title: string
  description?: string
}

interface ProcessSectionProps {
  title: string
  description?: string
  steps: ProcessStep[]
  cta?: {
    text: string
    href: string
  }
  backgroundColor?: string
  textColor?: string
  className?: string
}

export function ProcessSection({
  title,
  description,
  steps,
  cta,
  backgroundColor = "bg-foreground",
  textColor = "text-background",
  className = "",
}: ProcessSectionProps) {
  const processRef = useRef<HTMLDivElement>(null)
  const processInView = useInView(processRef, { once: true, margin: "-200px 0px" })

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
      ref={processRef}
      className={`py-16 sm:py-24 lg:py-32 ${backgroundColor} ${textColor} relative overflow-hidden ${className}`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-0 left-1/4 w-48 h-48 sm:w-96 sm:h-96 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
          animate={{
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-32 h-32 sm:w-64 sm:h-64 bg-gradient-to-tl from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl"
          animate={{
            y: [0, 30, 0],
            scale: [1.1, 1, 1.1],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" animate={processInView ? "visible" : "hidden"}>
          {/* Section Header */}
          <div className="grid grid-cols-12 gap-6 mb-12 sm:mb-20">
            <motion.div variants={dramaticFadeInUp} className="col-span-12 lg:col-span-10 lg:col-start-2 text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {title}
              </h2>
              <p className={`text-lg sm:text-xl ${textColor}/80 leading-relaxed max-w-4xl mx-auto`}>{description}</p>
            </motion.div>
          </div>

          {/* Process Timeline */}
          <div className="max-w-6xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-cyan-400" />

              {/* Process Steps */}
              <div className="space-y-8 sm:space-y-12">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -60 }}
                    animate={processInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.8,
                      delay: 0.2 * index,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative flex items-start"
                  >
                    {/* Step Number */}
                    <motion.div
                      className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl sm:rounded-2xl flex items-center justify-center font-bold text-lg sm:text-xl text-white shadow-2xl mr-6 sm:mr-8 flex-shrink-0"
                      whileHover={{
                        scale: 1.1,
                        transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                      }}
                    >
                      {index + 1}
                    </motion.div>

                    {/* Step Content */}
                    <motion.div
                      className="flex-1 bg-background/10 backdrop-blur-sm border border-background/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-background/15 transition-all duration-500"
                      whileHover={{
                        x: 8,
                        transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                      }}
                    >
                      <h3 className={`font-bold text-xl sm:text-2xl ${textColor} mb-3 sm:mb-4`}>{step.title}</h3>
                      <p className={`${textColor}/80 leading-relaxed text-base sm:text-lg`}>{step.description}</p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            {cta && (
              <motion.div
                variants={dramaticFadeInUp}
                className="mt-12 sm:mt-20 text-center"
                initial={{ opacity: 0, y: 40 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 sm:px-10 py-4 sm:py-6 text-base sm:text-lg font-semibold shadow-2xl"
                >
                  <Link href={cta.href} className="flex items-center">
                    {cta.text} <ArrowRight className="ml-2 sm:ml-3 w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                </Button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
