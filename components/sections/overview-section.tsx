"use client"

import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { CheckCircle2 } from "lucide-react"

interface OverviewSectionProps {
  title: string
  description: string
  features: string[]
  image?: string
  imageAlt: string
  backgroundColor?: string
  imagePosition?: "left" | "right"
  className?: string
}

export function OverviewSection({
  title,
  description,
  features,
  image,
  imageAlt,
  backgroundColor = "bg-muted/30",
  imagePosition = "right",
  className = "",
}: OverviewSectionProps) {
  const overviewRef = useRef<HTMLDivElement>(null)
  const overviewInView = useInView(overviewRef, { once: true, margin: "-200px 0px" })

  const dramaticSlideIn = {
    hidden: {
      opacity: 0,
      x: imagePosition === "right" ? -150 : 150,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
        type: "spring",
        stiffness: 80,
        damping: 12,
      },
    },
  }

  const dramaticSlideInOpposite = {
    hidden: {
      opacity: 0,
      x: imagePosition === "right" ? 150 : -150,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
        type: "spring",
        stiffness: 80,
        damping: 12,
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

  const cascadeContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const bulletAnimation = {
    hidden: {
      opacity: 0,
      x: -80,
      scale: 0.5,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.16, 1, 0.3, 1],
        type: "spring",
        stiffness: 120,
        damping: 15,
      },
    },
  }

  const ContentColumn = () => (
    <div className="col-span-12 lg:col-span-6">
      <motion.div variants={dramaticSlideIn}>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent leading-tight">
          {title}
        </h2>
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-12 leading-relaxed">{description}</p>

        {/* Only show features if there's an image */}
        {image && (
          <motion.div
            className="grid grid-cols-1 gap-3 sm:gap-4"
            variants={cascadeContainer}
            initial="hidden"
            animate={overviewInView ? "visible" : "hidden"}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={bulletAnimation}
                className="flex items-center p-4 sm:p-5 rounded-xl bg-card shadow-sm border border-border hover:shadow-md transition-all duration-300 group"
                whileHover={{ x: 8 }}
              >
                <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary mr-3 sm:mr-4 flex-shrink-0" />
                <span className="text-card-foreground font-medium text-sm sm:text-base">{feature}</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </motion.div>
    </div>
  )

  const ImageColumn = () => (
    <div className="col-span-12 lg:col-span-6">
      <motion.div variants={dramaticSlideInOpposite} className="relative">
        <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl sm:rounded-3xl blur-2xl" />
        <div className="relative bg-card p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-2xl border border-border">
          <Image
            src={image || "/placeholder.svg"}
            alt={imageAlt}
            width={700}
            height={600}
            className="w-full h-auto rounded-lg sm:rounded-xl"
          />
        </div>
      </motion.div>
    </div>
  )

  return (
    <section
      ref={overviewRef}
      className={`py-16 sm:py-24 lg:py-32 ${backgroundColor} relative overflow-hidden ${className}`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="grid grid-cols-12 gap-8 lg:gap-12 items-center"
          variants={staggerContainer}
          initial="hidden"
          animate={overviewInView ? "visible" : "hidden"}
        >
          {/* Content and Features Layout */}
          {!image ? (
            // No image - split content and features
            <>
              {/* Content Column */}
              <div className="col-span-12 lg:col-span-6">
                <motion.div variants={dramaticSlideIn}>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 sm:mb-8 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent leading-tight">
                    {title}
                  </h2>
                  <p className="text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-12 leading-relaxed">
                    {description}
                  </p>
                </motion.div>
              </div>

              {/* Features Column */}
              <div className="col-span-12 lg:col-span-6">
                <motion.div variants={dramaticSlideInOpposite}>
                  <motion.div
                    className="grid grid-cols-1 gap-3 sm:gap-4"
                    variants={cascadeContainer}
                    initial="hidden"
                    animate={overviewInView ? "visible" : "hidden"}
                  >
                    {features.map((feature, index) => (
                      <motion.div
                        key={index}
                        variants={bulletAnimation}
                        className="flex items-center p-4 sm:p-5 rounded-xl bg-card shadow-sm border border-border hover:shadow-md transition-all duration-300 group"
                        whileHover={{ x: 8 }}
                      >
                        <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6 text-primary mr-3 sm:mr-4 flex-shrink-0" />
                        <span className="text-card-foreground font-medium text-sm sm:text-base">{feature}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </div>
            </>
          ) : imagePosition === "left" ? (
            <>
              <ImageColumn />
              <ContentColumn />
            </>
          ) : (
            <>
              <ContentColumn />
              <ImageColumn />
            </>
          )}
        </motion.div>
      </div>
    </section>
  )
}
