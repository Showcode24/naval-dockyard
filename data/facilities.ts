//Facilities
import {
  Cog,
  ConeIcon as Crane,
  Droplets,
  Hammer,
  Ruler,
  Zap,
} from "lucide-react";

export const facilitiesData = {
  overview:
    "Naval Dockyard operates one of the most advanced ship repair and maintenance facilities on the West Coast. Our 75-acre waterfront complex includes multiple dry docks, fabrication workshops, and specialized repair facilities equipped with state-of-the-art technology.",

  highlights: [
    "75-acre waterfront facility with deep-water access.",
    "Multiple dry docks capable of handling vessels up to 180 meters.",
    "24/7 operations with emergency repair capabilities.",
    "Advanced fabrication and machining facilities.",
    "Environmentally compliant waste management systems.",
    "Secure facilities for military vessel servicing.",
  ],

  facilities: [
    {
      title: "Main Graving Dock",
      description:
        "Our primary dry docking facility, designed to accommodate large vessels up to 180 meters in length. Ideal for naval destroyers, merchant tankers, and container ships, this dock ensures operational efficiency and safety.",
      image: "/images/img/dry-docking-2.webp",
      features: [
        "Computer-controlled pumping system for accurate docking.",
        "Advanced hull cleaning and surface preparation equipment.",
        "Full overhead crane coverage for heavy component handling.",
        "Integrated environmental containment and filtration systems.",
      ],
      specs: [
        "Length: 180m",
        "Width: 24m",
        "Depth: 12m",
        "Load Capacity: 10,000 tons",
      ],
    },
    {
      title: "Twin Dock",
      description:
        "A facility mirroring the capabilities of the Main Graving Dock, offering additional capacity for simultaneous vessel servicing. Ideal for managing maintenance demands efficiently.",
      image: "/images/img/twin-dock.JPG",
      features: [
        "Parallel configuration for simultaneous operations.",
        "Independent pumping and safety control systems.",
        "Equipped for medium to large vessel maintenance.",
        "Supports rapid turnaround with dedicated access lanes.",
      ],
      specs: [
        "Length: 180m",
        "Width: 24m",
        "Depth: 12m",
        "Load Capacity: 10,000 tons",
      ],
    },

    {
      title: "Mechanical & Fabrication Workshop",
      description:
        "A combined state-of-the-art mechanical and fabrication facility, offering high-precision work with steel, aluminum, and other alloys. It is equipped with modern machines and skilled professionals capable of fabricating complex components and delivering high-end engineering services.",
      image: "/images/facilities/heavy-engineering.JPG",
      features: [
        "Turning, Milling, Shaping, and Boring (vertical & horizontal).",
        "Precision grinding for cylindrical surfaces.",
        "16m & 6m Lathe machines.",
        "Computer-controlled shaping machines.",
        "Heavy engineering bays and certified electrical/mechanical sections.",
        "Automobile and electroplating divisions.",
        "Integrated foundry and galvanizing units.",
      ],
      specs: [
        "Workshop Area: 15,000 sq.m",
        "Overhead Crane Capacity: 25 tons",
        "Maximum Plate Thickness: 100mm",
        "Welding Certifications: All major classifications",
      ],
    },
    {
      title: "Electrical Electronics Workshop",
      description:
        "This workshop provides high-quality services including electric motor rewinding, electrical installations, and repairs of communication and navigation equipment. Staffed with skilled technicians, it handles diagnostics and precision repairs efficiently.",
      image: "/images/img/electrical-repair.jpg",
      features: [
        "Electric motor rewinding over 400kW.",
        "Electrical installation and diagnostics.",
        "Repair of radar, echo sounders, EMLogs, and radios.",
        "General electronics and precision equipment servicing.",
      ],
      specs: [
        "Rewinding Capacity: >400kW",
        "Supported Systems: Communication, Navigation, Diagnostics",
        "Service Type: Installation, Repair, Diagnosis",
      ],
    },
    {
      title: "Foundry",
      description:
        "A dedicated facility for casting non-ferrous materials using electric furnaces and supporting equipment. Capable of molding, heat treatment, and laboratory metal testing.",
      image: "/images/facilities/foundry.JPG",
      features: [
        "Electric furnaces for melting and casting.",
        "Sand blasting and pneumatic sand charger.",
        "Vibrator point (Silicate filter) and laboratory for metal testing.",
        "Firefighting and automatic hydraulic systems.",
        "Casting of spare parts and 24-hour cast pot equipment.",
      ],
      specs: [
        "Casting Capability: Non-ferrous metals",
        "Support: Sand filters, storage, control panels, lab",
      ],
    },
    {
      title: "Carpentry Workshop",
      description:
        "Well-equipped carpentry facility for joinery and refurbishing of wooden decks, deckheads, offices, and vessel interiors. Staffed with craftsmen and architects for customized projects.",
      image: "/images/facilities/carpentry-facility.JPG",
      features: [
        "Sawmill with overhead crane.",
        "Spindle moulder, surface & wood plainers.",
        "Band saw, pivot driller, lathe machines.",
        "Central dust extraction & spraying units.",
        "500KVA standby generator.",
      ],
      specs: [
        "Core Services: Deck/cabin refurbishment, furniture",
        "Machine Support: 15+ woodworking tools and chambers",
      ],
    },
    {
      title: "Ship’s Design Centre",
      description:
        "A modern ship design centre using advanced CAD tools such as Autoship and AutoCAD 3D, with high-performance systems and expert designers.",
      image: "/images/facilities/shid-design-facility.JPG",
      features: [
        "Autoship and AutoCAD 3D software.",
        "High-speed Pavilion desktop computers.",
        "Supports full modern vessel and structure design.",
      ],
      specs: [
        "System RAM: 12GB",
        "Software: CAD & ship design tools",
      ],
    },
    {
      title: "Steel Construction Workshop",
      description:
        "This workshop supports major steel fabrication and welding operations with advanced equipment for cutting, shaping, and pressing.",
      image: "/images/facilities/steel-fabrication-facility.JPG",
      features: [
        "Plasma automated cutting machine.",
        "300-ton hydraulic press and 50mm plate rolling machine.",
        "Arc, Argon, MIG/MAG, and TIG welding machines.",
        "Pipe shaping, shaft straightening, and circular rod cutting.",
      ],
      specs: [
        "Steel Rod Cutting: Up to 300mm diameter",
        "Welding: All major types supported",
      ],
    },
    {
      title: "Support Services",
      description:
        "The Yard is supported by a network of essential services that ensure seamless operation across all facilities.",
      image: "/images/facilities/fire-station.JPG",
      features: [
        "Apprentice school and medical center with dialysis unit.",
        "Fire station and comprehensive safety coverage.",
        "Material handling: overhead/mobile cranes, forklifts.",
        "Power supply via 33/11KVA substation and 3×1000KVA generators.",
        "Oxygen distribution plant.",
      ],
      specs: [
        "Power: 3×1000KVA standby generators",
        "Lifting: Cranes, forklifts, low-loader",
        "Medical: Full center with dialysis",
      ],
    },
  ],

  equipment: [
    {
      title: "Heavy Duty Equipment",
      description:
        "Fleet of mobile and fixed cranes for handling heavy components throughout the facility.",
      capabilities:
        "Lifting capacity up to 300 tons, precision placement within 5mm.",
      icon: Crane,
    },
    {
      title: "CNC Machining Center",
      description:
        "Advanced computer-controlled machining equipment for precision component manufacturing and repair.",
      capabilities:
        "5-axis machining, tolerances to 0.01mm, materials including steel, aluminum, bronze, and composites.",
      icon: Cog,
    },
    {
      title: "Hydraulic Systems",
      description:
        "Specialized equipment for testing, repair, and calibration of hydraulic systems used in marine applications.",
      capabilities:
        "Pressure testing up to 10,000 psi, flow rates up to 500 GPM, contamination analysis to ISO standards.",
      icon: Droplets,
    },
    {
      title: "Welding & Cutting",
      description:
        "State-of-the-art welding and cutting equipment for all types of marine metals and thicknesses.",
      capabilities:
        "All welding processes including SMAW, GMAW, GTAW, FCAW, and submerged arc; certified to international standards.",
      icon: Hammer,
    },
    {
      title: "Electrical Systems",
      description:
        "Comprehensive electrical testing and repair facilities for marine power generation and distribution systems.",
      capabilities:
        "Testing and repair of generators up to 15MW, switchgear, automation systems, and navigation equipment.",
      icon: Zap,
    },
    {
      title: "Dimensional Inspection",
      description:
        "Advanced metrology equipment for precise measurement and alignment verification.",
      capabilities:
        "Laser tracking with accuracy to 0.025mm, 3D scanning for reverse engineering, shaft alignment to 0.001mm.",
      icon: Ruler,
    },
  ],
};
