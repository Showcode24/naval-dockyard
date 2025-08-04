"use client"

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { OverviewSection } from "@/components/sections/overview-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FacilitiesSection } from "@/components/sections/facilities-section"
import { ProcessSection } from "@/components/sections/process-section"
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section"
import { machineShopData } from "@/data/services/machine-shop"

export default function MachineShopPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Foundry",
          highlight: "Services",
        }}
        description="Precision Fabrication, metal casting and fabrication solutions for maritime and industrial applications"
        slides={machineShopData.heroSlides}
        autoplayInterval={6000}
      />

      {/* Overview Section */}
      <OverviewSection
        title="Modern Manufacturing Solutions"
        description={machineShopData.overview}
        features={machineShopData.keyFeatures}
        image=""
        imageAlt=""
      />

      {/* Services Section */}
      <ServicesSection
        title="Our Foundry Services"
        description="Advanced manufacturing and fabrication solutions with precision engineering and quality craftsmanship"
        services={machineShopData.services}
        defaultIcon={Wrench}
      />


      {/* Process Section */}
      <ProcessSection
        title="Our Manufacturing Process"
        steps={machineShopData.process.steps}
        cta={{
          text: "Request Manufacturing Quote",
          href: "/contact",
        }}
      />

      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Quality Assurance"
        description="Our Manufacturing services adhere to the highest standards of precision and quality. We implement comprehensive quality control measures throughout the manufacturing process to ensure components meet all specifications and performance requirements."
      />
    </div>
  )
}