"use client"

import { Badge } from "@/components/ui/badge"

import { Card, CardContent } from "@/components/ui/card"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface Service {
  title: string
  description: string
  capabilities: string[]
  icon?: LucideIcon
}

interface ServicesSectionProps {
  title: string
  description: string
  services: Service[]
  backgroundColor?: string
  defaultIcon?: LucideIcon
  className?: string
}

export function ServicesSection({
  title,
  description,
  services,
  backgroundColor = "bg-background",
  defaultIcon,
  className = "",
}: ServicesSectionProps) {
  const servicesRef = useRef<HTMLDivElement>(null)
  const servicesInView = useInView(servicesRef, { once: true, margin: "-200px 0px" })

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
    <section ref={servicesRef} className={`py-16 sm:py-24 lg:py-32 ${backgroundColor} ${className}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div variants={staggerContainer} initial="hidden" animate={servicesInView ? "visible" : "hidden"}>
          {/* Section Header */}
          <div className="grid grid-cols-12 gap-6 mb-12 sm:mb-20">
            <motion.div variants={dramaticFadeInUp} className="col-span-12 lg:col-span-10 lg:col-start-2 text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                {title}
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                {description}
              </p>
            </motion.div>
          </div>

          {/* Services Grid with 3D Flip Animation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => {
              const ServiceIcon = service.icon || defaultIcon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60, scale: 0.8 }}
                  animate={servicesInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{
                    duration: 0.8,
                    delay: 0.1 * index,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group perspective-1000"
                  style={{ perspective: "1000px" }}
                >
                  <div className="relative w-full h-[480px] group-hover:h-[580px] preserve-3d group-hover:rotate-y-180 transition-all duration-1000 ease-out">
                    {/* Front Face */}
                    <Card className="absolute inset-0 w-full h-full backface-hidden bg-card shadow-xl border border-border overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      <CardContent className="p-8 h-full flex flex-col justify-between relative z-10">
                        <div>
                          <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                            {ServiceIcon && <ServiceIcon className="w-8 h-8 text-primary-foreground" />}
                          </div>
                          <h3 className="text-2xl font-bold text-card-foreground mb-4 group-hover:text-primary/90 transition-colors duration-500 leading-tight">
                            {service.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed text-base line-clamp-4">
                            {service.description}
                          </p>
                        </div>
                        <div className="mt-8 pt-6 border-t border-border">
                          <div className="flex items-center text-primary font-medium">
                            <ArrowRight className="w-5 h-5 mr-2 group-hover:translate-x-2 transition-transform duration-500" />
                            <span className="text-sm">Hover to explore capabilities</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Back Face - Expanded */}
                    <Card className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 text-slate-50 shadow-2xl border-0 overflow-hidden">
                      <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=400')] opacity-5 bg-cover bg-center" />
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-purple-900/20" />
                      <CardContent className="p-8 h-full flex flex-col relative z-10">
                        <div className="flex items-center justify-between mb-8">
                          <div className="w-14 h-14 bg-slate-50/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                            {ServiceIcon && <ServiceIcon className="w-7 h-7 text-slate-50" />}
                          </div>
                          <Badge
                            variant="secondary"
                            className="bg-slate-50/20 text-slate-50 border-slate-50/30 backdrop-blur-sm"
                          >
                            Service Capabilities
                          </Badge>
                        </div>
                        <div className="flex-1 space-y-5">
                          {service.capabilities.map((capability, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -30 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                delay: 0.2 + idx * 0.1,
                                duration: 0.6,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="flex items-start group/item"
                            >
                              <div className="w-7 h-7 bg-slate-50/20 backdrop-blur-sm rounded-lg flex items-center justify-center mr-4 mt-0.5 flex-shrink-0 group-hover/item:bg-slate-50/30 transition-colors duration-300">
                                <CheckCircle2 className="w-4 h-4 text-slate-50" />
                              </div>
                              <span className="text-slate-100 font-medium text-sm leading-relaxed">{capability}</span>
                            </motion.div>
                          ))}
                        </div>
                        <div className="mt-8 pt-6 border-t border-slate-50/20">
                          <div className="flex items-center text-slate-200 font-medium">
                            <ArrowRight className="w-5 h-5 mr-2 rotate-180" />
                            <span className="text-sm">Hover away to return</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
