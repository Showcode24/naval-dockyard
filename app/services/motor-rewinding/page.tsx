"use client";

import { Phone, Mail, Wrench, Star, Users, Award } from "lucide-react";
import { HeroSection } from "@/components/sections/hero-section";
import { StatsSection } from "@/components/sections/stats-section";
import { OverviewSection } from "@/components/sections/overview-section";
import { ServicesSection } from "@/components/sections/services-section";
import { FacilitiesSection } from "@/components/sections/facilities-section";
import { ProcessSection } from "@/components/sections/process-section";
import { QualityAssuranceSection } from "@/components/sections/quality-assurance-section";
import { motorRewindingData } from "@/data/services/motor-rewinding";

export default function MotorRewindingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Electrical Motor & Generator Rewinding",
          highlight: "Services",
        }}
        description="Expert motor & generator repair, rewinding and maintenance services to extend service life and improve performance"
        slides={motorRewindingData.heroSlides}
        autoplayInterval={6000}
      />
      {/* Overview Section */}
      <OverviewSection
        title="Expert Motor & Generator Rewinding Operations"
        description={motorRewindingData.overview}
        features={motorRewindingData.keyFeatures}
        image=""
        imageAlt=""
      />
      {/* Services Section */}
      <ServicesSection
        title="Our Motor & Generator Rewinding Services"
        description="Professional motor repair and rewinding solutions for marine and industrial applications with guaranteed performance"
        services={motorRewindingData.services}
        defaultIcon={Wrench}
      />
      * {/* Process Section */}
      <ProcessSection
        title="Our Motor & Generator Rewinding Process"
        steps={motorRewindingData.process.steps}
        cta={{
          text: "Request Motor Rewinding Quote",
          href: "/contact",
        }}
      />
      {/* Quality Assurance Section */}
      <QualityAssuranceSection
        title="Quality Assurance"
        description="Our Motor & Generator Rewinding services adhere to the highest electrical standards and safety protocols. We implement comprehensive testing and quality control measures to ensure motors meet or exceed original performance specifications."
      />
    </div>
  );
}
