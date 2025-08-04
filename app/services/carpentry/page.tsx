"use client"

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { OverviewSection } from "@/components/sections/overview-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FacilitiesSection } from "@/components/sections/facilities-section"
import { ProcessSection } from "@/components/sections/process-section"
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section"
import { carpentryData } from "@/data/services/carpentry"

export default function CarpentryPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Carpentry",
          highlight: "Services",
        }}
        description="Modern solutions for marine applications with expert woodworking and carpentry services"
        slides={carpentryData.heroSlides}
        autoplayInterval={6000}
      />

      {/* Overview Section */}
      <OverviewSection
        title="Expert Carpentry Operations"
        description={carpentryData.overview}
        features={carpentryData.keyFeatures}
        image=""
        imageAlt=""
      />
      

      {/* Services Section */}
      <ServicesSection
        title="Our Carpentry Services"
        description="Professional woodworking and carpentry solutions for marine and industrial applications with precision craftsmanship"
        services={carpentryData.services}
        defaultIcon={Wrench}
      />


      {/* Process Section */}
      <ProcessSection
        title="Our Carpentry Process"
        steps={carpentryData.process.steps}
        cta={{
          text: "Request Carpentry Services",
          href: "/contact",
        }}
      />

      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Quality Assurance"
        description="Our Carpentry services adhere to the highest standards of craftsmanship and durability. We implement rigorous quality control measures and use premium materials to ensure long-lasting and aesthetically pleasing woodwork."
      />
    </div>
  )
}