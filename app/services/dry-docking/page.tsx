"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { dryDockingData } from "../../../data/services/dry-docking";
import AnimatedServicesGrid from "@/components/animated-carousel";
import { ImageSlider } from "@/components/image-slider";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef } from "react";

export default function DryDocking() {
  const controls = useAnimation();
  const heroY = useAnimation();

  // Refs for scroll detection
  const heroRef = useRef<HTMLDivElement>(null);
  const overviewRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const equipmentRef = useRef<HTMLDivElement>(null);
  const qualityRef = useRef<HTMLDivElement>(null);
  const materialsRef = useRef<HTMLDivElement>(null);
  // Check if sections are in view
  const heroInView = useInView(heroRef, { once: true, margin: "-100px 0px" });
  const overviewInView = useInView(overviewRef, {
    once: true,
    margin: "-100px 0px",
  });
  const servicesInView = useInView(servicesRef, {
    once: true,
    margin: "-100px 0px",
  });
  const equipmentInView = useInView(equipmentRef, {
    once: true,
    margin: "-100px 0px",
  });
  const qualityInView = useInView(qualityRef, {
    once: true,
    margin: "-100px 0px",
  });
  const materialsInView = useInView(materialsRef, {
    once: true,
    margin: "-100px 0px",
  });
  const enhancedServices = dryDockingData.services.map((service, index) => {
    const { image, ...serviceWithoutImage } = service;
    return {
      ...serviceWithoutImage,
      images: Array.isArray(image) ? image : [image],
      ctaText: "Learn More About",
    };
  });

  const handleServiceClick = (service: any, index: number) => {
    console.log(`Clicked on service: ${service.title}`);
  };

  const cardReveal = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <div>
      <div
        className="relative h-96 flex items-center justify-center text-white"
        style={{
          backgroundImage: `url('${dryDockingData.heroImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-4xl font-bold">Dry Docking Services</h1>
          <p className="mt-2 text-lg">
            Complete vessel overhauls and dry docking for military and merchant
            vessels
          </p>
        </div>
      </div>
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-8">
            Dry Dock Facilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-gray-700 leading-relaxed mb-6">
                {dryDockingData.overview}
              </p>
              <ul className="space-y-2">
                {dryDockingData.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* <div>
              <Image
                src={dryDockingData.overviewImage || "/placeholder.svg"}
                alt="Dry Dock Facilities"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div> */}
          </div>
        </div>
      </section>
      <section className="py-12 px-4">
        <div className="mb-20" ref={servicesRef}>
          <motion.h2
            className="text-3xl font-bold mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Our Dry Docking Services
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dryDockingData.services.map((service, index) => (
              <motion.div
                key={index}
                className="bg-background rounded-lg overflow-hidden shadow-md border border-border h-full flex flex-col"
                variants={cardReveal}
                initial="hidden"
                animate={servicesInView ? "visible" : "hidden"}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  y: -10,
                  boxShadow:
                    "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                }}
              >
                <div className="p-6 flex-grow">
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-4">
                    {service.capabilities.map((capability, idx) => (
                      <li key={idx} className="flex items-start">
                        <ArrowRight className="h-4 w-4 text-primary mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm">{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center mb-8">
            Our Dry Dock Facilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {dryDockingData.facilities.map((facility, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col"
              >
                <ImageSlider
                  images={
                    Array.isArray(facility.image)
                      ? facility.image
                      : [facility.image || "/placeholder.svg"]
                  }
                  facilityName={facility.name}
                />
                <div className="p-4 flex-grow">
                  <h3 className="text-xl font-semibold mb-3">
                    {facility.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{facility.description}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Specifications:</h4>
                      <ul className="text-sm space-y-1 text-accent">
                        {facility.specifications.map((spec, idx) => (
                          <li key={idx} text-accent>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-semibold text-center mb-8">
            Dry Docking Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-gray-700 leading-relaxed mb-6">
                {dryDockingData.process.description}
              </p>
              <ol className="space-y-4">
                {dryDockingData.process.steps.map((step, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-medium">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <Button asChild>
                  <Link href="/contact">Request Dry Docking Quote</Link>
                </Button>
              </div>
            </div>
            {/* <div>
              <Image
                src={dryDockingData.processImage || "/placeholder.svg"}
                alt="Dry Docking Process"
                width={600}
                height={400}
                className="w-full h-auto rounded-lg shadow-md"
              />
            </div> */}
          </div>
        </div>
      </section>
      <section className="py-12 bg-primary text-white">
        <div className="container mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-6">
            Emergency Dry Docking Services
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            {dryDockingData.emergencyServices}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/contact">Contact Emergency Team</Link>
            </Button>
            <Button
              variant="outline"
              className="border-white hover:bg-white/10"
              size="lg"
              asChild
            >
              <a href={`tel:${dryDockingData.emergencyPhone}`}>
                {dryDockingData.emergencyPhone}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
