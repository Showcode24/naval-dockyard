import { HeroSection } from "@/components/sections/hero-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";
import { navalDockyardEventCentreData } from "@/data/services/event-center";
import { CheckCircle2, Shield } from "lucide-react";

export default function EventCentrePage() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Naval Dockyard",
          highlight: "Event Centre",
        }}
        description="Secure, serene and professionally managed spaces for formal indoor events and outdoor social gatherings"
        slides={navalDockyardEventCentreData.heroSlides}
      />

      {/* Overview and Key Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <p className="text-xl text-muted-foreground mb-16 max-w-3xl">
            {navalDockyardEventCentreData.overview}
          </p>

          <div className="mb-24">
            <div className="flex items-center mb-8">
              <Shield className="w-10 h-10 text-primary mr-4" />
              <h2 className="text-3xl font-bold">Key Features</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {navalDockyardEventCentreData.keyFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                  <p className="text-muted-foreground">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ServicesSection
        title="Our Facilities"
        description="Purpose-built facilities designed to support formal events and organised outdoor social activities within a secure and professionally managed environment"
        services={navalDockyardEventCentreData.services}
      />

      {/* Event Process */}
      <ProcessSection
        title="Event Process"
        description={navalDockyardEventCentreData.eventProcess.description}
        steps={navalDockyardEventCentreData.eventProcess.steps}
        cta={navalDockyardEventCentreData.eventProcess.cta}
      />
    </>
  );
}
