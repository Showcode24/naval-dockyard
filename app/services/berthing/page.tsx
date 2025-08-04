"use client"

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { OverviewSection } from "@/components/sections/overview-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FacilitiesSection } from "@/components/sections/facilities-section"
import { ProcessSection } from "@/components/sections/process-section"
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section"
import { berthingData } from "@/data/services/berthing"

export default function BerthingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Berthing",
          highlight: "Services",
        }}
        description="Modern solutions for marine applications with comprehensive berthing and docking services"
        slides={berthingData.heroSlides}
        autoplayInterval={6000}
      />

      {/* Overview Section */}
      <OverviewSection
        title="Expert Berthing Operations"
        description={berthingData.overview}
        features={berthingData.keyFeatures}
        image=""
        imageAlt=""
      />

      {/* Services Section */}
      <ServicesSection
        title="Our Berthing Services"
        description="Comprehensive berthing solutions for safe and efficient vessel docking and mooring operations"
        services={berthingData.services}
        defaultIcon={Wrench}
      />

      {/* Process Section */}
      <ProcessSection
        title="Our Berthing Process"
        steps={berthingData.process.steps}
        cta={{
          text: "Request Berthing Services",
          href: "/contact",
        }}
      />

      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Quality Assurance"
        description="Our Berthing services adhere to the highest standards of safety and operational excellence. We implement rigorous safety protocols and quality control measures to ensure secure and efficient berthing operations for all vessel types."
      />
    </div>
  )
}