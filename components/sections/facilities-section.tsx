"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { CheckCircle2, ArrowRight, Building2, Anchor, Shield } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { ImageSlider } from "@/components/image-slider"

interface Facility {
  name: string
  description: string
  image: string | string[]
  specifications: string[]
  capabilities?: string[]
}

interface FacilitiesSectionProps {
  title: string
  description: string
  facilities: Facility[]
  bottomCTA?: {
    title: string
    description: string
    primaryButton?: {
      text: string
      href: string
      icon: LucideIcon
    }
    secondaryButton?: {
      text: string
      href?: string
      onClick?: () => void
      icon: LucideIcon
    }
  }
  backgroundColor?: string
  className?: string
}

export function FacilitiesSection({
  title,
  description,
  facilities,
  bottomCTA,
  backgroundColor = "bg-muted/30",
  className = "",
}: FacilitiesSectionProps) {
  const facilitiesRef = useRef<HTMLDivElement>(null)
  const facilitiesInView = useInView(facilitiesRef, { once: true, margin: "-200px 0px" })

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
      ref={facilitiesRef}
      className={`py-16 sm:py-24 lg:py-32 ${backgroundColor} relative overflow-hidden ${className}`}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-bl from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-0 w-64 h-64 bg-gradient-to-tr from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, 100, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" animate={facilitiesInView ? "visible" : "hidden"}>
          {/* Section Header */}
          <div className="grid grid-cols-12 gap-6 mb-12 sm:mb-20">
            <motion.div variants={dramaticFadeInUp} className="col-span-12 text-center">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent leading-tight">
                {title}
              </h2>
              <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
                {description}
              </p>
            </motion.div>
          </div>

          {/* Enhanced Facilities Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100, scale: 0.8 }}
                animate={facilitiesInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 1.2,
                  delay: 0.3 * index,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative"
              >
                {/* Main Facility Card */}
                <div className="relative bg-card rounded-3xl shadow-2xl overflow-hidden border border-border group-hover:shadow-3xl transition-all duration-700">
                  {/* Hero Section with Overlay */}
                  <div className="relative h-80 sm:h-96 overflow-hidden">
                    {/* Background Image */}
                    {Array.isArray(facility.image) && facility.image.length > 0 ? (
                      <div className="relative w-full h-full">
                        <ImageSlider images={facility.image} facilityName={facility.name} />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent z-10" />
                      </div>
                    ) : facility.image ? (
                      <>
                        <Image
                          src={facility.image || "/placeholder.svg"}
                          alt={facility.name}
                          width={800}
                          height={600}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent z-10" />
                      </>
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                        <Building2 className="w-24 h-24 text-muted-foreground/50" />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent z-10" />
                      </div>
                    )}

                    {/* Floating Elements */}
                    <motion.div
                      className="absolute top-6 right-6 z-20"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={facilitiesInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.5 + index * 0.2, duration: 0.6 }}
                    >
                      <div className="w-16 h-16 bg-background/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-background/30">
                        <Anchor className="w-8 h-8 text-background" />
                      </div>
                    </motion.div>

                    {/* Facility Title Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={facilitiesInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.7 + index * 0.2, duration: 0.8 }}
                      >
                        <div className="flex items-center mb-4">
                          <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-4" />
                        </div>
                        <h3 className="text-3xl sm:text-4xl font-bold text-background mb-2 group-hover:text-blue-200 transition-colors duration-500">
                          {facility.name}
                        </h3>
                      </motion.div>
                    </div>

                    {/* Animated Corner Accents */}
                    <motion.div
                      className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent"
                      style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: index * 0.5,
                      }}
                    />
                  </div>

                  {/* Content Section */}
                  <div className="p-8 sm:p-10">
                    {/* Description */}
                    <motion.p
                      className="text-muted-foreground text-lg leading-relaxed mb-8"
                      initial={{ opacity: 0, y: 20 }}
                      animate={facilitiesInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.9 + index * 0.2, duration: 0.6 }}
                    >
                      {facility.description}
                    </motion.p>

                    {/* Technical Specifications with Enhanced Design */}
                    <motion.div
                      className="relative"
                      initial={{ opacity: 0, y: 30 }}
                      animate={facilitiesInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 1.1 + index * 0.2, duration: 0.8 }}
                    >
                      {/* Header with divider line */}
                      <div className="mb-6 pb-6 border-b border-border">
                        <div className="flex items-center text-primary font-medium">
                          <Shield className="w-5 h-5 mr-2" />
                          <span className="text-sm">Technical Specifications</span>
                        </div>
                      </div>

                      {/* Specifications Grid - 2x2 layout */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {facility.specifications.map((spec, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-start group/item"
                            initial={{ opacity: 0, x: -30 }}
                            animate={facilitiesInView ? { opacity: 1, x: 0 } : {}}
                            transition={{
                              delay: 1.3 + index * 0.2 + idx * 0.1,
                              duration: 0.6,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            <div className="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center mr-4 mt-0.5 flex-shrink-0 group-hover/item:bg-primary/20 transition-colors duration-300">
                              <CheckCircle2 className="w-4 h-4 text-primary" />
                            </div>
                            <span className="text-card-foreground font-medium text-sm leading-relaxed">{spec}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-primary/5 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>

                {/* Floating Shadow Effect */}
                <motion.div
                  className="absolute -inset-4 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-10"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                    delay: index * 2,
                  }}
                />
              </motion.div>
            ))}
          </div>

          {/* Enhanced Bottom CTA Section */}
          {bottomCTA && (
            <motion.div
              variants={dramaticFadeInUp}
              className="mt-20 sm:mt-32"
              initial={{ opacity: 0, y: 60 }}
              animate={facilitiesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.8, duration: 1 }}
            >
              <div className="relative">
                {/* Background Elements */}
                <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/95 to-foreground rounded-3xl" />
                <div className="absolute inset-0 bg-[url('/placeholder.svg?height=400&width=800')] opacity-10 bg-cover bg-center rounded-3xl" />

                {/* Animated Background Accents */}
                <motion.div
                  className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-3xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />

                <div className="relative z-10 p-12 sm:p-16 text-center text-background">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={facilitiesInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 2, duration: 0.8 }}
                  >
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">{bottomCTA.title}</h3>
                    <p className="text-background/80 mb-10 text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto">
                      {bottomCTA.description}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                      {bottomCTA.primaryButton && (
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            size="lg"
                            className="bg-background text-foreground hover:bg-background/90 px-8 py-4 font-semibold text-lg shadow-2xl rounded-xl"
                          >
                            <Link href={bottomCTA.primaryButton.href} className="flex items-center">
                              <bottomCTA.primaryButton.icon className="mr-3 w-5 h-5" />
                              {bottomCTA.primaryButton.text}
                              <ArrowRight className="ml-3 w-5 h-5" />
                            </Link>
                          </Button>
                        </motion.div>
                      )}
                      {bottomCTA.secondaryButton && (
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            variant="outline"
                            size="lg"
                            className="border-2 border-background/40 text-background hover:bg-background/15 px-8 py-4 backdrop-blur-sm bg-background/5 font-semibold text-lg rounded-xl"
                            onClick={bottomCTA.secondaryButton.onClick}
                          >
                            {bottomCTA.secondaryButton.href ? (
                              <a href={bottomCTA.secondaryButton.href} className="flex items-center">
                                <bottomCTA.secondaryButton.icon className="mr-3 w-5 h-5" />
                                {bottomCTA.secondaryButton.text}
                              </a>
                            ) : (
                              <div className="flex items-center">
                                <bottomCTA.secondaryButton.icon className="mr-3 w-5 h-5" />
                                {bottomCTA.secondaryButton.text}
                              </div>
                            )}
                          </Button>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
