"use client"

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { OverviewSection } from "@/components/sections/overview-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FacilitiesSection } from "@/components/sections/facilities-section"
import { ProcessSection } from "@/components/sections/process-section"
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section"
import { shipRepairData } from "@/data/services/ship-repair"

export default function ShipRepairPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Ship Repair",
          highlight: "Services",
        }}
        description="Comprehensive repair services for all vessel types, from routine maintenance to complex overhauls"
        slides={shipRepairData.heroSlides}
        autoplayInterval={6000}
      />

{/* Overview Section */}
      <OverviewSection
        title="Expert Ship Repair Operations"
        description={shipRepairData.overview}
        features={shipRepairData.keyFeatures}
        image=""
        imageAlt=""
      />

      {/* Services Section */}
      <ServicesSection
        title="Our Ship Repair Services"
        description="From routine maintenance to major overhauls, we deliver precision repairs with uncompromising quality"
        services={shipRepairData.services}
        defaultIcon={Wrench}
      />

      {/* Process Section */}
      <ProcessSection
        title="Our Dry Docking Process"
        // description={shipRepairData.process.description}
        steps={shipRepairData.process.steps}
        cta={{
          text: "Request Dry Docking Quote",
          href: "/contact",
        }}
      />

      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Quality Assurance"
        description="Our Ship Repair services adhere to the highest standards of quality and safety. We implement rigorous quality control measures throughout the repair process to ensure vessels meet all performance requirements and regulatory standards."
      />
    </div>
  )
}