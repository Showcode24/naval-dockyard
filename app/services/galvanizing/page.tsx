"use client"

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { OverviewSection } from "@/components/sections/overview-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FacilitiesSection } from "@/components/sections/facilities-section"
import { ProcessSection } from "@/components/sections/process-section"
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section"
import { galvanizingData } from "@/data/services/galvanizing"

export default function GalvanizingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Galvanizing",
          highlight: "Services",
        }}
        description="Industrial-scale hot-dip galvanizing for superior corrosion protection and long-lasting durability"
        slides={galvanizingData.heroSlides}
        autoplayInterval={6000}
      />

      {/* Overview Section */}
      <OverviewSection
        title="Expert Galvanizing Operations"
        description={galvanizingData.overview}
        features={galvanizingData.keyFeatures}
        image=""
        imageAlt=""
      />

      {/* Services Section */}
      <ServicesSection
        title="Our Galvanizing Services"
        description="Comprehensive hot-dip galvanizing solutions providing unmatched corrosion protection for marine and industrial applications"
        services={galvanizingData.services}
        defaultIcon={Wrench}
      />


      {/* Process Section */}
      <ProcessSection
        title="Our Galvanizing Process"
        steps={galvanizingData.process.steps}
        cta={{
          text: "Request Galvanizing Quote",
          href: "/contact",
        }}
      />

      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Quality Assurance"
        description="Our Galvanizing services adhere to international standards for hot-dip galvanizing. We implement comprehensive quality control measures to ensure optimal coating thickness, uniformity, and corrosion protection performance."
      />
    </div>
  )
}