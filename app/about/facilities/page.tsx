"use client";

import type React from "react";

import { useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { facilitiesData } from "@/data/facilities";
import { CheckCircle2, ChevronRight, ArrowRight, Wrench } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { HeroSection } from "@/components/sections/hero-section";
import { OverviewSection } from "@/components/sections/overview-section";
import { ServicesSection } from "@/components/sections/services-section";

export default function FacilitiesPage() {
  const heroRef = useRef(null);
  const facilitiesRef = useRef(null);
  const equipmentRef = useRef(null);
  const mapRef = useRef(null);
  const [activeFacility, setActiveFacility] = useState<number | null>(null);
  const [expandedFacility, setExpandedFacility] = useState<number | null>(null);

  const isFacilitiesInView = useInView(facilitiesRef, {
    once: true,
    amount: 0.2,
  });
  const isEquipmentInView = useInView(equipmentRef, {
    once: true,
    amount: 0.2,
  });
  const isMapInView = useInView(mapRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  // Mouse parallax effect for hero section
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // Calculate normalized mouse position (-1 to 1)
    const normalizedX = (clientX / windowWidth) * 2 - 1;
    const normalizedY = (clientY / windowHeight) * 2 - 1;

    setMousePosition({ x: normalizedX, y: normalizedY });
  };

  // Create hero slides data for facilities
  const heroSlides = [
    {
      image: "/images/facilities/facilities-01.webp",
      title: "Our Facilities",
      
    },
    {
      image: "/images/facilities/facilities-02.webp",
      title: "World-Class Infrastructure",
      subtitle: "State-of-the-art dockyard facilities",
    },
        {
      image: "/images/facilities/heavy-engineering.JPG",
      title: "World-Class Infrastructure",
      subtitle: "State-of-the-art dockyard facilities",
    },
    //     {
    //   image: "/images/facilities/foundry.JPG",
    //   title: "World-Class Infrastructure",
    //   subtitle: "Advanced maritime engineering capabilities",
    // },
        {
      image: "/images/facilities/carpentry-facility.JPG",
      title: "World-Class Infrastructure",
      subtitle: "State-of-the-art dockyard facilities",
    },
        {
      image: "/images/facilities/shid-design-facility.JPG",
      title: "World-Class Infrastructure",
      subtitle: "State-of-the-art dockyard facilities",
    },
        {
      image: "/images/facilities/steel-fabrication-facility.JPG",
      title: "World-Class Infrastructure",
      subtitle: "State-of-the-art dockyard facilities",
    },
  ];

  // Transform equipment data for ServicesSection
  const equipmentServices =
    facilitiesData.equipment?.map((item) => ({
      title: item.title,
      description: item.description,
      icon: item.icon,
      capabilities: [item.capabilities], // Wrap in array as expected by ServicesSection
      features: [`Capabilities: ${item.capabilities}`], // Add features array
    })) || [];

  return (
    <div onMouseMove={handleMouseMove}>
      {/* Hero Section */}
      <HeroSection
        title={{
          main: "Our",
          highlight: "Facilities",
        }}
        description=""
        slides={heroSlides}
        autoplayInterval={6000}
      />

      {/* Overview Section */}
      <OverviewSection
        title="World-Class Infrastructure"
        description={facilitiesData.overview}
        features={facilitiesData.highlights || []}
        image=""
        imageAlt="x"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-20" ref={facilitiesRef}>
            

            {/* Expanded facility view */}
            <AnimatePresence>
              {expandedFacility !== null &&
                facilitiesData.facilities?.[expandedFacility] && (
                  <motion.div
                    className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setExpandedFacility(null)}
                  >
                    <motion.div
                      className="bg-background rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                      initial={{ scale: 0.9, y: 20 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.9, y: 20 }}
                      transition={{
                        type: "spring",
                        damping: 25,
                        stiffness: 300,
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="relative">
                        <div className="h-64 md:h-80 relative">
                          <Image
                            src={
                              facilitiesData.facilities[expandedFacility]
                                ?.image || "/placeholder.svg"
                            }
                            alt={
                              facilitiesData.facilities[expandedFacility]
                                ?.title || "Facility"
                            }
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                          <motion.button
                            className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full"
                            whileHover={{
                              scale: 1.1,
                              backgroundColor: "rgba(0,0,0,0.7)",
                            }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setExpandedFacility(null)}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <line x1="18" y1="6" x2="6" y2="18"></line>
                              <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                          </motion.button>
                        </div>
                        <div className="p-6 md:p-8">
                          <h3 className="text-3xl font-bold mb-4">
                            {facilitiesData.facilities[expandedFacility]?.title}
                          </h3>
                          <p className="text-muted-foreground mb-6">
                            {
                              facilitiesData.facilities[expandedFacility]
                                ?.description
                            }
                          </p>

                          <div className="mb-6">
                            <h4 className="text-xl font-semibold mb-3">
                              Key Features
                            </h4>
                            <ul className="space-y-3">
                              {facilitiesData.facilities[
                                expandedFacility
                              ]?.features?.map((feature, idx) => (
                                <motion.li
                                  key={idx}
                                  className="flex items-start"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{
                                    duration: 0.3,
                                    delay: idx * 0.1,
                                  }}
                                >
                                  <CheckCircle2 className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                                  <span>{feature}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-xl font-semibold mb-3">
                              Specifications
                            </h4>
                            <div className="flex flex-wrap gap-2 mb-6">
                              {facilitiesData.facilities[
                                expandedFacility
                              ]?.specs?.map((spec, idx) => (
                                <span
                                  key={idx}
                                  className="bg-muted px-3 py-1 rounded-full text-sm"
                                >
                                  {spec}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
            </AnimatePresence>

            <ServicesSection
              title="Our Facilities"
              description="State-of-the-art facilities designed for comprehensive maritime operations"
              services={
                facilitiesData.facilities?.map((facility) => ({
                  title: facility.title,
                  description: facility.description,
                  icon: Wrench, // You can customize this icon or add an icon field to your facilities data
                  capabilities: facility.features || [],
                  features: facility.specs || [],
                })) || []
              }
              defaultIcon={Wrench}
            />
          </div>

          {/* Equipment & Technology Section using ServicesSection */}
          <ServicesSection
            title="Equipment & Technology"
            description="Advanced maritime equipment and cutting-edge technology for superior performance"
            services={equipmentServices}
            defaultIcon={Wrench}
          />

          {/* Schedule a Tour Section - KEPT AS IS */}
          <motion.div
            className="bg-muted p-8 rounded-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">
                Schedule a Facility Tour
              </h2>
              <p className="text-muted-foreground mb-6">
                Interested in seeing our facilities in person? We offer guided
                tours for potential clients and partners. Contact us to arrange
                a visit.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative inline-block"
              >
                <Button
                  asChild
                  className="transition-all duration-300 hover:shadow-lg relative overflow-hidden"
                >
                  <Link href="/contact">
                    <span className="relative z-10">Request a Tour</span>
                    <motion.div
                      className="absolute inset-0 bg-primary/20 -z-10"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{
                        scale: 10,
                        opacity: 1,
                      }}
                      transition={{ duration: 0.5 }}
                      style={{ borderRadius: "50%", transformOrigin: "center" }}
                    />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map Section - KEPT AS IS */}
      <motion.section
        className="py-16 bg-secondary text-white mx-auto rounded-2xl container mb-10 overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, amount: 0.3 }}
        ref={mapRef}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-black">
            Facility Location
          </h2>
          <motion.p
            className="text-lg mb-12 max-w-2xl mx-auto text-black"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Strategically located with excellent access to major shipping routes
          </motion.p>
          <motion.div
            className="rounded-lg overflow-hidden shadow-lg h-[400px] relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Pulsing location marker */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "loop",
              }}
            >
              <div className="relative">
                <div className="w-6 h-6 bg-primary rounded-full"></div>
                <motion.div
                  className="absolute inset-0 bg-primary rounded-full"
                  animate={{
                    scale: [1, 2.5],
                    opacity: [0.8, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    repeatType: "loop",
                  }}
                />
              </div>
            </motion.div>

            <iframe
              src="https://www.google.com/maps?q=Naval+Dockyard+Limited+Lagos+Nigeria&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
