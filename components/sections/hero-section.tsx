"use client"

import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

interface CarouselSlide {
  image: string
  title: string
  subtitle?: string
  description?: string
}

interface HeroSectionProps {
  title: {
    main: string
    highlight: string
  }
  description: string
  slides?: CarouselSlide[]
  autoplayInterval?: number
  staticBackground?: string
}

export function HeroSection({
  title,
  description,
  slides = [],
  autoplayInterval = 5000,
  staticBackground,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  const heroInView = useInView(heroRef, { once: true, margin: "-100px 0px" })
  const titleInView = useInView(titleRef, { once: true, margin: "-50px 0px" })

  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [direction, setDirection] = useState(0)

  const hasSlides = slides.length > 0

  // Auto-play functionality - only if slides exist
  useEffect(() => {
    if (!isPlaying || !hasSlides) return

    const interval = setInterval(() => {
      setDirection(1)
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, autoplayInterval)

    return () => clearInterval(interval)
  }, [isPlaying, slides.length, autoplayInterval, hasSlides])

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1)
    setCurrentSlide(index)
  }

  const goToPrevious = () => {
    setDirection(-1)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setDirection(1)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
  }

  const swipeConfidenceThreshold = 10000
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity
  }

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Background Container */}
      <div className="absolute inset-0">
        {hasSlides ? (
          // Carousel Background
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.6 },
                scale: { duration: 0.6 },
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = swipePower(offset.x, velocity.x)

                if (swipe < -swipeConfidenceThreshold) {
                  goToNext()
                } else if (swipe > swipeConfidenceThreshold) {
                  goToPrevious()
                }
              }}
              className="absolute inset-0"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
                style={{ backgroundImage: `url('${slides[currentSlide]?.image}')` }}
              />

              {/* Gradient Overlay - More subtle on the left for text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/60 to-foreground/30" />
            </motion.div>
          </AnimatePresence>
        ) : (
          // Static Background
          <div className="absolute inset-0">
            {staticBackground ? (
              <>
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${staticBackground}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/60 to-foreground/30" />
              </>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
            )}
          </div>
        )}
      </div>

      {/* Navigation Controls - Only show if slides exist */}
      {hasSlides && slides.length > 1 && (
        <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-8 z-20 pointer-events-none">
          <motion.button
            className="w-12 h-12 sm:w-14 sm:h-14 bg-background/10 backdrop-blur-xl border border-background/20 rounded-full flex items-center justify-center text-background hover:bg-background/20 transition-all duration-300 pointer-events-auto group"
            onClick={goToPrevious}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
          </motion.button>

          <motion.button
            className="w-12 h-12 sm:w-14 sm:h-14 bg-background/10 backdrop-blur-xl border border-background/20 rounded-full flex items-center justify-center text-background hover:bg-background/20 transition-all duration-300 pointer-events-auto group"
            onClick={goToNext}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
          </motion.button>
        </div>
      )}

      {/* Play/Pause Control - Only show if slides exist */}
      {hasSlides && slides.length > 1 && (
        <motion.button
          className="absolute top-6 right-6 sm:top-8 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 bg-background/10 backdrop-blur-xl border border-background/20 rounded-full flex items-center justify-center text-background hover:bg-background/20 transition-all duration-300 z-20 group"
          onClick={togglePlayPause}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
          ) : (
            <Play className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform ml-0.5" />
          )}
        </motion.button>
      )}

      {/* Left-Aligned Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center min-h-screen">
          <div className="w-full lg:w-1/2 xl:w-2/5">
            <motion.h1
              ref={titleRef}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-background leading-tight"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={titleInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
            >
              <motion.span
                className="block"
                initial={{ opacity: 0, x: -50 }}
                animate={titleInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {title.main}
              </motion.span>
              <motion.span
                className="block bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
                initial={{ opacity: 0, x: -50, scale: 0.9 }}
                animate={titleInView ? { opacity: 1, x: 0, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {title.highlight}
              </motion.span>
            </motion.h1>

            {/* Dynamic Slide Content or Static Description */}
            {hasSlides ? (
              <AnimatePresence mode="wait">
                <motion.div key={currentSlide} className="mb-6 sm:mb-8">
                  {slides[currentSlide]?.subtitle && (
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="text-lg sm:text-xl md:text-2xl font-semibold text-background/90 mb-3"
                    >
                      {slides[currentSlide].subtitle}
                    </motion.h2>
                  )}

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-base sm:text-lg text-background/80 leading-relaxed max-w-lg"
                  >
                    {slides[currentSlide]?.description || description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            ) : (
              <motion.div
                className="mb-6 sm:mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={titleInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <p className="text-base sm:text-lg text-background/80 leading-relaxed max-w-lg">{description}</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Slide Indicators - Only show if slides exist */}
      {hasSlides && slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-background scale-125 shadow-lg" : "bg-background/40 hover:bg-background/60"
              }`}
              onClick={() => goToSlide(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      )}

      {/* Progress Bar - Only show if slides exist */}
      {hasSlides && slides.length > 1 && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-background/20 z-20">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400"
            initial={{ width: "0%" }}
            animate={{ width: isPlaying ? "100%" : "0%" }}
            transition={{
              duration: autoplayInterval / 1000,
              ease: "linear",
              repeat: isPlaying ? Number.POSITIVE_INFINITY : 0,
            }}
          />
        </div>
      )}
    </section>
  )
}
