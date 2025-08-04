"use client"

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { OverviewSection } from "@/components/sections/overview-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FacilitiesSection } from "@/components/sections/facilities-section"
import { ProcessSection } from "@/components/sections/process-section"
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section"
import { fabricationData } from "@/data/services/fabrication"

export default function FabricationPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Fabrication &",
          highlight: "Engineering",
        }}
        description="Metal fabrication and engineering solutions for marine applications"
        slides={fabricationData.heroSlides}
        autoplayInterval={6000}
      />

      {/* Overview Section */}
      <OverviewSection
        title="Modern Fabrication Capabilities"
        description={fabricationData.overview}
        features={fabricationData.keyFeatures}
        
        imageAlt="Fabrication Capabilities"
      />

      {/* Services Section */}
      <ServicesSection
        title="Our Fabrication Services"
        description="From concept to completion, we deliver precision fabrication and engineering excellence"
        services={fabricationData.services}
        defaultIcon={Wrench}
      />

      {/* Equipment Section (using FacilitiesSection component) */}
      {/* <FacilitiesSection
        title="Our Equipment"
        description="State-of-the-art fabrication equipment engineered for precision and reliability"
        facilities={fabricationData.equipment}
        bottomCTA={{
          title: "Customized Fabrication Projects",
          description:
            "Our engineering team is ready to discuss your custom fabrication needs. From concept to completion, we provide comprehensive solutions for even the most complex marine applications.",
          primaryButton: {
            text: "Discuss Your Project",
            href: "/contact",
            icon: Mail,
          },
          secondaryButton: {
            text: "Emergency Line",
            icon: Phone,
          },
        }}
      /> */}

      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Quality Assurance"
        description="Our fabrication services adhere to the highest standards of quality and precision. We implement rigorous quality control measures throughout the fabrication process to ensure all products meet performance requirements and industry standards."
        // standards={fabricationData.qualityAssurance.standards}
      />
    </div>
  )
}