"use client"

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { OverviewSection } from "@/components/sections/overview-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FacilitiesSection } from "@/components/sections/facilities-section"
import { ProcessSection } from "@/components/sections/process-section"
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section"
import { boatConstructionData } from "@/data/services/boat-construction"

export default function BoatConstructionPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Boat & Barge Construction",
          highlight: "Services",
        }}
        description="Modern solutions for marine applications with precision engineering and innovative construction techniques"
        slides={boatConstructionData.heroSlides}
        autoplayInterval={6000}
      />

      {/* Overview Section */}
      <OverviewSection
        title="Expert Boat Construction Operations"
        description={boatConstructionData.overview}
        features={boatConstructionData.keyFeatures}
        image=""
        imageAlt=""
      />

      {/* Services Section */}
      <ServicesSection
        title="Our Boat Construction Services"
        description="From concept to launch, we deliver exceptional boat construction services with attention to detail and quality"
        services={boatConstructionData.services}
        defaultIcon={Wrench}
      />

      {/* Process Section */}
      <ProcessSection
        title="Our Boat Construction Process"
        // description={boatConstructionData.process.description}
        steps={boatConstructionData.process.steps}
        cta={{
          text: "Request Construction Quote",
          href: "/contact",
        }}
      />

      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Quality Assurance"
        description="Our Boat Construction services adhere to the highest standards of quality and safety. We implement rigorous quality control measures throughout the construction process to ensure vessels meet all performance requirements and regulatory standards."
      />
    </div>
  )
}