import type React from "react";
import {
  Anchor,
  Cog,
  Droplets,
  Hammer,
  Ruler,
  Shield,
  Ship,
  Wrench,
  Zap,
} from "lucide-react";

// Hero section data
export const heroData = {
  headline: "Naval Dockyard Limited: Excellence in Maritime Engineering",
  subheadline:
    "Providing world-class ship repair, maintenance and engineering services to the Nigerian Navy and merchant maritime sector across West Africa.",
  primaryCTA: "Request Our Services",
  secondaryCTA: "Explore Our Capabilities",
};

// Statistics section data
export interface StatItem {
  value: number;
  label: string;
  description: string;
  icon: React.ElementType;
  link: string;
}

export const statsData: StatItem[] = [
  {
    value: 27,
    label: "Ships Serviced Annually",
    description: "Naval and merchant vessels maintained each year",
    icon: Ship,
    link: "/portfolio/military",
  },
  {
    value: 6,
    label: "Active Naval Projects",
    description: "Current military vessel projects in progress",
    icon: Shield,
    link: "/portfolio/military",
  },
  {
    value: 10,
    label: "Merchant Vessels Completed",
    description: "Merchant vessels successfully serviced",
    icon: Anchor,
    link: "/portfolio/commercial",
  },
];

// Service summary for homepage
export interface ServiceSummary {
  title: string;
  description: string;
  extendedDescription: string;
  image: string;
  icon: React.ElementType;
  features: string[];
}

export const serviceSummaryData: ServiceSummary[] = [
  {
    title: "Ship Repair & Maintenance",
    description: "Comprehensive repair services for naval and merchant vessels",
    extendedDescription:
      "Our ship repair and maintenance services cover everything from hull repairs to complex propulsion system servicing for both military and merchant vessels.",
    image: "/images/dry-docking/HallRepair.JPG",
    icon: Wrench,
    features: [
      "Hull, deck & superstructure repairs",
      "Propulsion system servicing",
      "Electrical & electronic systems upgrades",
      "Preventative maintenance programs",
    ],
  },
  {
    title: "Dry Docking",
    description: "Complete dry docking services",
    extendedDescription:
      "With advanced dry dock facilities, we provide docking services for vessels of various sizes in compliance with the International Association of Classification Societies and International Maritime Organization regulations.",
    image: "/images/img/dry-docking.webp",
    icon: Droplets,
    features: [
      "Docking & undocking services",
      "Blasting & painting",
      "Hull protection & anti-fouling coating",
    ],
  },
  {
    title: "Fabrication & Engineering",
    description: "Metal fabrication and engineering solutions",
    extendedDescription:
      "Our fabrication and engineering team can create custom solutions for any vessel requirements, utilizing locally sourced materials where possible.",
    image: "/images/img/fabrication.webp",
    icon: Hammer,
    features: [
      "Metal fabrication",
      "Welding & structural engineering",
      "Pipe fitting",
      "Precision Fabrication",
    ],
  },
  {
    title: "Ship Design & Construction",
    description: "Expert Ship Design & Construction and design services",
    extendedDescription:
      "Our naval architects provide consultation for new builds, modifications and vessel performance analysis tailored to West African maritime conditions.",
    image: "/images/ship-design/ship-design-6.webp",
    icon: Ruler,
    features: [
      "Consultation for new builds & modifications",
      "3D modeling & simulation",
      "Performance analysis",
      "Regulatory compliance support",
    ],
  },
  // {
  //   title: "Offshore & Oil & Gas Support",
  //   description: "Specialized services for Nigeria's offshore industry",
  //   extendedDescription:
  //     "We provide comprehensive maintenance and repair services for offshore platforms and related infrastructure supporting Nigeria's vital oil and gas industry.",
  //   image: "/images/services/offshore.jpg",
  //   icon: Cog,
  //   features: [
  //     "Maintenance & repair for offshore platforms",
  //     "Pipeline & subsea infrastructure support",
  //     "Equipment installations",
  //     "Safety system upgrades",
  //   ],
  // },
  {
    title: "Electroplating",
    description:
      "High-quality metal electroplating services for marine applications",
    extendedDescription:
      "Our advanced electroplating services provide superior corrosion resistance and aesthetic finishes for marine components operating in harsh saltwater environments.",
    image: "/images/electroplating/electroplating-05.webp",
    icon: Zap,
    features: [
      "Brass, Copper, nickel & chrome plating",
      "Precious metal plating (gold, silver)",
      "Corrosion-resistant coatings",
      "Customized specifications for marine environments",
    ],
  },
  {
    title: "Galvanizing",
    description: "Hot-dip galvanizing for superior corrosion protection",
    extendedDescription:
      "We offer industrial-scale hot-dip galvanizing services that provide long-lasting protection against corrosion of steel components used in marine and offshore applications.",
    image: "/images/electroplating/electroplating-03.webp",
    icon: Shield,
    features: [
      "Hot-dip galvanizing for steel structures",
      "Batch processing for small components",
      "Quality testing & certification",
      "Extended lifespan for marine metal components",
    ],
  },
];

// Testimonial data
export interface Testimonial {
  name: string;
  position: string;
  quote: string;
}

export const testimonialData: Testimonial[] = [
  {
    name: "Lukman Conge",
    position: "Coorperate Security Services Manager, Nigeria NLG limited",
    quote:
      "We are quite impressed with the level of work that has been carried out at the yard. The personnel are quite competent and the partnership with the larger society is enormous. Thank you to the Rear Admiral Orderedu and his officers for the opportunity",
  },
  {
    name: "Engr. Felicia Agubata PhD FNSE",
    position: "Vice President, NSE",
    quote:
      "On behalf of the President of NSE (The foremost Engineering Institution in Africa, The Nigerian Society of Engineers / Engr. Margaret Aina Oguntala, FNSE), I am so proud of the ground breaking innovations and achievements of the Naval Dockyard Ltd. The facility and your output is outstanding and need to be showcased by Nigerians and the world. You are a foremost ship builder in the world. Kudos to the Naval Dockyard and the Nigerian Navy",
  },
  {
    name: "Dr. Tone Alagba",
    position: "Managing Director",
    quote:
      "I am very impressed with the manpower, the equipment of the Nigerian Navy Dockyard Limited, ESP the classes of ship design / ship building / maintenance and repair business savvy disposition.",
  },
  {
    name: "Olabode Makanpola",
    position: "CEO, Caverton",
    quote:
      "It's been an honour and priviledge to have been welcomed by the ASND and men of the Nigerian Naval Dockyard and we at Caverton look forward to a long and prosporous partnershi as we take the Nigerian Maritime Industry and Blue Economy to greater heights. Thank you",
  },
];

// Clients data
export interface Client {
  name: string;
  logo: string;
  highlighted: boolean;
}

export const clientsData: Client[] = [
  {
    name: "Nigerian Navy",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/e/e7/Badge_of_the_Nigerian_Navy.svg",
    highlighted: true,
  },
  {
    name: "NIMASA",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/c/c0/Wp7.NIM.LOGO.jpg",
    highlighted: false,
  },
  {
    name: "Republic of Benin Navy",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/The_Westfield_Group_logo.svg/640px-The_Westfield_Group_logo.svg.png",
    highlighted: false,
  },
  {
    name: "Westfield",
    logo:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Coat_of_arms_of_Benin.svg/1200px-Coat_of_arms_of_Benin.svg.png",
    highlighted: false,
  },
  {
    name: "Admirality Maritime Services Limited",
    logo: "https://amsl.ng/assets/images/logo.png",
    highlighted: false,
  },
  {
    name: "DormanLong Engineering Limited",
    logo:
      "/images/img/dorman-long.png",
    highlighted: false,
  },
  {
    name: "Portplus limited",
    logo: "https://portplusltd.com/wp-content/themes/portplus/images/logo.png",
    highlighted: false,
  },
  {
    name: "Century Group",
    logo:
      "https://ceslintlgroup.com/wp-content/uploads/2024/05/cropped-CG-Large_200.png",
    highlighted: false,
  },
  {
    name: "Shipowners Association of Nigeria",
    logo:
      "https://lh5.googleusercontent.com/proxy/bCmv6N_gpd0F-nRm_H3l_5D_dtb5pK7ywepGM-3pUDs0BYhSXZZN5s-_0Pwkcgc8T8-rFe07-6SOU1NEuQpt",
    highlighted: false,
  },
  {
    name: "GOG Marine",
    logo:
      "https://www.gogmarine.com/wp-content/uploads/2019/10/gogfulllogo.png",
    highlighted: false,
  },
  {
    name: "cartapillar",
    logo: "https://cdn.worldvectorlogo.com/logos/caterpillar-2.svg",
    highlighted: false,
  },
    {
    name: "furuno-hellas",
    logo: "/images/img/furono-hellas.png",
    highlighted: false,
  },
];

// Call To Action data
export const ctaData = {
  headline: "Ready to Ensure Your Vessel's Peak Performance?",
  description:
    "From routine maintenance to complete overhauls, our expert team is ready to keep your fleet operating at its best.",
  primaryButtonText: "Request a Quote",
  primaryButtonLink: "/contact",
  secondaryButtonText: "Learn More",
  secondaryButtonLink: "/services",
};

export const heroSlidesData = [
  {
    headline: "Excellence in Naval Engineering & Ship Repair",
    subheadline:
      "Providing comprehensive maintenance, repair and overhaul services for naval and merchant vessels with precision and reliability.",
    primaryCTA: "Request a Quote",
    primaryCTALink: "/contact",
    secondaryCTA: "Explore Services",
    secondaryCTALink: "/services",
    image: "/images/img/main_hero.JPG",
  },
  {
    headline: "State-of-the-Art Dry Docking Facilities",
    subheadline:
      "Our modern facilities can accommodate vessels of all types, ensuring efficient and timely maintenance and repairs.",
    // primaryCTA: "Schedule Inspection",
    // primaryCTALink: "/schedule",
    secondaryCTA: "View Facilities",
    secondaryCTALink: "/about/facilities",
    image: "/images/img/twin-dock.JPG",
  },
  {
    headline: "Expert Engineering & Technical Teams",
    subheadline:
      "Our highly skilled engineers and technicians bring decades of experience to every project, ensuring the highest quality standards.",
    primaryCTA: "Meet Our Team",
    primaryCTALink: "/about/leadership",
    secondaryCTA: "Our Expertise",
    secondaryCTALink: "/services",
    image: "/images/img/team2-hero.jpg",
  },
];
