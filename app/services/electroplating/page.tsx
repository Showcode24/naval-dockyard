"use client"

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { OverviewSection } from "@/components/sections/overview-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FacilitiesSection } from "@/components/sections/facilities-section"
import { ProcessSection } from "@/components/sections/process-section"
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section"
import { electroplatingData } from "@/data/services/electroplating"

export default function ElectroplatingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Electroplating",
          highlight: "Services",
        }}
        description="Modern solutions for marine applications with precision electroplating and surface treatment"
        slides={electroplatingData.heroSlides}
        autoplayInterval={6000}
      />


      {/* Overview Section */}
      <OverviewSection
        title="Expert Electroplating Operations"
        description={electroplatingData.overview}
        features={electroplatingData.keyFeatures}
        image=""
        imageAlt=""
      />

      {/* Services Section */}
      <ServicesSection
        title="Our Electroplating Services"
        description="Advanced electroplating solutions for enhanced durability, corrosion resistance, and aesthetic appeal"
        services={electroplatingData.services}
        defaultIcon={Wrench}
      />


      {/* Process Section */}
      <ProcessSection
        title="Our Electroplating Process"
        steps={electroplatingData.process.steps}
        cta={{
          text: "Request Electroplating Quote",
          href: "/contact",
        }}
      />

      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Quality Assurance"
        description="Our Electroplating services adhere to the highest standards of quality and precision. We implement rigorous quality control measures throughout the electroplating process to ensure optimal coating thickness, adhesion, and corrosion resistance."
      />
    </div>
  )
}