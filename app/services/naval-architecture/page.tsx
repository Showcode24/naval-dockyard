"use client"

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { OverviewSection } from "@/components/sections/overview-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FacilitiesSection } from "@/components/sections/facilities-section"
import { ProcessSection } from "@/components/sections/process-section"
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section"
import { navalArchitectureData } from "@/data/services/naval-architecture"

export default function NavalArchitecturePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Ship Design & Construction",
          highlight: "Services",
        }}
        description="Expert Ship Design & Construction services for vessel modifications, repairs and performance optimization"
        slides={navalArchitectureData.heroSlides}
        autoplayInterval={6000}
      />

      {/* Overview Section */}
      <OverviewSection
        title="Ship Design & Construction Excellence"
        description={navalArchitectureData.overview}
        features={navalArchitectureData.keyFeatures}
        image=""
        imageAlt=""
      />


      {/* Services Section */}
      <ServicesSection
        title="Our Ship Design & Construction Services"
        description="From concept to completion, we deliver innovative naval architecture solutions with precision engineering"
        services={navalArchitectureData.services}
        defaultIcon={Wrench}
      />

      {/* Design Tools Section */}
      <ServicesSection
        title="Our Design Tools & Technologies"
        description="Advanced engineering tools and software for precision naval architecture and marine engineering"
        services={navalArchitectureData.designTools}
        defaultIcon={Wrench}     />

      {/* Process Section */}
      <ProcessSection
        title="Our Design Process"
        description={navalArchitectureData.designProcess.description}
        steps={navalArchitectureData.designProcess.steps}
        cta={{
          text: "Discuss Your Design Needs",
          href: "/contact",
        }}
      />

      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Regulatory Compliance"
        description="Our Ship Design & Construction services adhere to all international maritime regulations and standards. We ensure full compliance with safety requirements and performance specifications throughout the design and construction process."
      />
    </div>
  )
}