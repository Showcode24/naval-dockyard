"use client"
import { useState, useEffect } from 'react'
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { CheckCircle2, ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

// Type definitions
export interface ServiceItem {
  id?: string | number
  title?: string
  name?: string
  description?: string
  desc?: string
  images?: string[] // Multiple images for each service
  image?: string // Fallback single image
  badge?: string
  capabilities?: string[] | CapabilityItem[]
  features?: string[] | CapabilityItem[]
  capabilitiesTitle?: string
  ctaText?: string
  slug?: string
  [key: string]: any
}

export interface CapabilityItem {
  name?: string
  title?: string
  description?: string
}

export type ThemeType = 'default' | 'dark' | 'marine' | 'industrial'

export interface AnimatedServicesGridProps {
  title?: string
  subtitle?: string
  services: ServiceItem[]
  theme?: ThemeType
  imageAutoPlayInterval?: number
  showCapabilities?: boolean
  showCTA?: boolean
  ctaText?: string
  onServiceClick?: (service: ServiceItem, serviceIndex: number) => void
  className?: string
  columns?: 1 | 2 | 3
}

interface ThemeConfig {
  background: string
  titleColor: string
  accent: string
  cardBg: string
}

// Individual Service Card Component
const ServiceCard: React.FC<{
  service: ServiceItem
  index: number
  theme: ThemeConfig
  imageAutoPlayInterval: number
  showCapabilities: boolean
  showCTA: boolean
  ctaText: string
  onServiceClick?: (service: ServiceItem, serviceIndex: number) => void
}> = ({
  service,
  index,
  theme,
  imageAutoPlayInterval,
  showCapabilities,
  showCTA,
  ctaText,
  onServiceClick
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0)
  const [isImageAutoPlaying, setIsImageAutoPlaying] = useState<boolean>(true)
  const [showAllCapabilities, setShowAllCapabilities] = useState<boolean>(false)

  const serviceImages = service?.images || (service?.image ? [service.image] : ["/placeholder.svg"])

  // Auto-advance images within this service
  useEffect(() => {
    if (!isImageAutoPlaying || serviceImages.length <= 1) return
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % serviceImages.length)
    }, imageAutoPlayInterval)

    return () => clearInterval(interval)
  }, [currentImageIndex, isImageAutoPlaying, serviceImages.length, imageAutoPlayInterval])

  const nextImage = (): void => {
    setCurrentImageIndex((prev) => (prev + 1) % serviceImages.length)
  }

  const prevImage = (): void => {
    setCurrentImageIndex((prev) => (prev - 1 + serviceImages.length) % serviceImages.length)
  }

  const goToImage = (imgIndex: number): void => {
    setCurrentImageIndex(imgIndex)
  }

  const toggleImageAutoPlay = (): void => {
    setIsImageAutoPlaying(!isImageAutoPlaying)
  }

  const handleServiceClick = (): void => {
    if (onServiceClick) {
      onServiceClick(service, index)
    }
  }

  const getCapabilityText = (item: string | CapabilityItem): string => {
    if (typeof item === 'string') return item
    return item.name || item.title || 'Feature'
  }

  const getCapabilitiesArray = (): (string | CapabilityItem)[] => {
    return service.capabilities || service.features || []
  }

  return (
    <div className={`rounded-2xl overflow-hidden shadow-2xl ${theme.cardBg} group hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col`}>
      {/* Image Section */}
      <div className="relative overflow-hidden h-64">
        {/* Image Display with Enhanced Transitions */}
        <div className="relative h-full">
          {serviceImages.map((image, imageIdx) => {
            const isActive = imageIdx === currentImageIndex
            const isPrev = imageIdx === (currentImageIndex - 1 + serviceImages.length) % serviceImages.length
            const isNext = imageIdx === (currentImageIndex + 1) % serviceImages.length
            
            return (
              <div
                key={imageIdx}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  isActive
                    ? 'opacity-100 scale-100 rotate-0 z-20'
                    : isPrev
                    ? 'opacity-30 scale-95 -rotate-1 -translate-x-4 z-10'
                    : isNext
                    ? 'opacity-30 scale-95 rotate-1 translate-x-4 z-10'
                    : 'opacity-0 scale-110 rotate-2 z-0'
                }`}
                style={{
                  filter: isActive 
                    ? 'blur(0px) brightness(1) saturate(1.1)' 
                    : 'blur(2px) brightness(0.7) saturate(0.8)',
                  transition: 'all 1000ms cubic-bezier(0.4, 0, 0.2, 1), filter 800ms ease-out'
                }}
              >
                {/* <Image
                  src={image}
                  alt={`${service?.title || service?.name || 'Service'} - Image ${imageIdx + 1}`}
                  fill
                  className="object-cover"
                /> */}
                
                {/* Animated Geometric Shapes */}
                {isActive && (
                  <>
                    <div 
                      className={`absolute top-1/4 right-1/4 w-8 h-8 bg-gradient-to-br ${theme.accent} opacity-20 rounded-full animate-pulse`}
                      style={{ animationDelay: '0.5s', animationDuration: '3s' }}
                    ></div>
                    <div 
                      className={`absolute bottom-1/3 left-1/4 w-4 h-4 bg-gradient-to-tr ${theme.accent} opacity-15 transform rotate-45 animate-bounce`}
                      style={{ animationDelay: '1s', animationDuration: '4s' }}
                    ></div>
                  </>
                )}
                
                {/* Bottom border only */}
                <div className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-l ${theme.accent} transition-all duration-1000 ${
                  isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                }`} style={{ transformOrigin: 'right', transitionDelay: '200ms' }}></div>
              </div>
            )
          })}
          


          {/* Image Navigation */}
          {serviceImages.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-40 group bg-black/40 hover:bg-black/70 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300 hover:scale-110 shadow-xl opacity-0 group-hover:opacity-100"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-40 group bg-black/40 hover:bg-black/70 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300 hover:scale-110 shadow-xl opacity-0 group-hover:opacity-100"
                aria-label="Next image"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Image Dots */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-40 flex space-x-1 bg-black/30 backdrop-blur-md px-2 py-1 rounded-full">
                {serviceImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToImage(idx)}
                    className={`transition-all duration-500 rounded-full ${
                      idx === currentImageIndex
                        ? 'w-4 h-2 bg-white shadow-lg'
                        : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                    }`}
                    aria-label={`View image ${idx + 1}`}
                  >
                    {idx === currentImageIndex && (
                      <div className={`absolute inset-0 bg-gradient-to-r ${theme.accent} opacity-80 animate-pulse rounded-full`}></div>
                    )}
                  </button>
                ))}
              </div>

              {/* Image Auto-play Toggle */}
              <button
                onClick={toggleImageAutoPlay}
                className="absolute top-4 right-4 z-40 group bg-black/40 hover:bg-black/70 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300 shadow-xl opacity-0 group-hover:opacity-100"
                title={isImageAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
              >
                {isImageAutoPlaying ? (
                  <Pause className="h-3 w-3" />
                ) : (
                  <Play className="h-3 w-3" />
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content Section - Now flex-grow to fill remaining space */}
      <div className="p-6 flex-grow flex flex-col">
        {/* Service Title */}
        <h3 className={`text-xl font-bold ${theme.titleColor} mb-3 leading-tight`}>
          <span className={`bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>
            {service?.title || service?.name}
          </span>
        </h3>

        {/* Service Description - Fixed text truncation */}
        <p 
          className="text-gray-600 text-sm leading-relaxed mb-4"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {service?.description || service?.desc || "Service description not available"}
        </p>

        {/* Capabilities/Features */}
        {showCapabilities && getCapabilitiesArray().length > 0 && (
          <div className="mb-4 flex-grow">
            <h4 className={`text-sm font-semibold ${theme.titleColor} mb-2 flex items-center`}>
              <CheckCircle2 className="h-4 w-4 mr-1 text-current" />
              {service?.capabilitiesTitle || "Key Features"}
            </h4>
            <div className="space-y-1">
              {(showAllCapabilities ? getCapabilitiesArray() : getCapabilitiesArray().slice(0, 3)).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start text-xs text-gray-700"
                >
                  <ArrowRight className="h-3 w-3 mt-0.5 mr-2 flex-shrink-0 text-current" />
                  <span 
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 1,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {getCapabilityText(item)}
                  </span>
                </div>
              ))}
              {getCapabilitiesArray().length > 3 && (
                <button 
                  onClick={() => setShowAllCapabilities(!showAllCapabilities)}
                  className={`text-xs font-medium bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent hover:underline cursor-pointer transition-all duration-200`}
                >
                  {showAllCapabilities 
                    ? 'Show less' 
                    : `+${getCapabilitiesArray().length - 3} more features`
                  }
                </button>
              )}
            </div>
          </div>
        )}

        {/* CTA Button - Always at bottom */}
        {showCTA && (
          <div className="mt-auto">
            <Button 
              onClick={handleServiceClick}
              className={`w-full bg-gradient-to-r ${theme.accent} hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg text-white text-sm`}
            >
              {service?.ctaText || ctaText}
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

// Main Grid Component
const AnimatedServicesGrid: React.FC<AnimatedServicesGridProps> = ({
  title = "Our Services",
  subtitle = "",
  services = [],
  theme = "default",
  imageAutoPlayInterval = 3000,
  showCapabilities = true,
  showCTA = true,
  ctaText = "Learn More",
  onServiceClick,
  className = "",
  columns = 3
}) => {
  // Theme configurations
  const themes: Record<ThemeType, ThemeConfig> = {
    default: {
      background: "bg-gradient-to-br from-gray-50 to-gray-100",
      titleColor: "text-gray-900",
      accent: "from-primary to-blue-600",
      cardBg: "bg-white"
    },
    dark: {
      background: "bg-gradient-to-br from-gray-900 to-gray-800",
      titleColor: "text-white",
      accent: "from-blue-400 to-purple-600",
      cardBg: "bg-gray-800"
    },
    marine: {
      background: "bg-gradient-to-br from-slate-50 to-blue-50",
      titleColor: "text-slate-900",
      accent: "from-slate-700 to-blue-900",
      cardBg: "bg-white"
    },
    industrial: {
      background: "bg-gradient-to-br from-slate-100 to-gray-200",
      titleColor: "text-slate-900",
      accent: "from-slate-600 to-gray-700",
      cardBg: "bg-white"
    }
  }

  const currentTheme = themes[theme] || themes.default

  // Grid columns class mapping
  const gridColsClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
  }

  // Return empty if no services
  if (!services || services.length === 0) {
    return (
      <section className={`py-12 ${currentTheme.background} ${className}`}>
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500">No services available</p>
        </div>
      </section>
    )
  }

  return (
    <section className={`py-12 ${currentTheme.background} overflow-hidden ${className}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className={`text-4xl font-bold ${currentTheme.titleColor} mb-4`}>
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-4">
              {subtitle}
            </p>
          )}
          <div className={`w-24 h-1 bg-gradient-to-r ${currentTheme.accent} mx-auto rounded-full`}></div>
        </div>

        {/* Services Grid - All services displayed at once */}
        <div className={`grid ${gridColsClass[columns]} gap-8 max-w-7xl mx-auto`}>
          {services.map((service, index) => (
            <ServiceCard
              key={service.id || index}
              service={service}
              index={index}
              theme={currentTheme}
              imageAutoPlayInterval={imageAutoPlayInterval}
              showCapabilities={showCapabilities}
              showCTA={showCTA}
              ctaText={ctaText}
              onServiceClick={onServiceClick}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-12deg); }
          100% { transform: translateX(200%) skewX(-12deg); }
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </section>
  )
}

export default AnimatedServicesGrid