import ServicePage from "@/components/service-page"
import { electroplatingData } from "@/data/services/electroplating"

export default function ElectroplatingPage() {
  // Transform the data to match the ServicePageData interface
  const pageData = {
    heroImage: electroplatingData.heroImage,
    heroTitle: "Electroplating Services",
    heroSubtitle: "Advanced solutions for marine applications",
    overview: electroplatingData.overview,
    keyFeatures: electroplatingData.keyFeatures,
    overviewImage: electroplatingData.overviewImage,
    services: electroplatingData.services,
    process: electroplatingData.process,
    qualityAssurance: electroplatingData.qualityAssurance,
    qualityImage: electroplatingData.qualityImage,
    emergencyServices: electroplatingData.emergencyServices,
    emergencyPhone: electroplatingData.emergencyPhone,
  }

  return (
    <ServicePage
      data={pageData}
      serviceSectionTitle="Our Electroplating Services"
      processSectionTitle="Our Electroplating Process"
    />
  )
}


