//military projects data
export const militaryProjectsData = {
  overview:
    "Naval Dockyard Limited (NDL) plays a critical role in supporting the Nigerian Navy and regional partners through indigenous warship construction, fleet maintenance, and modernization. NDL's expertise spans from building Seaward Defence Boats (SDBs) to refurbishing foreign naval vessels, thereby enhancing maritime security and regional cooperation.",

  securityNote:
    "All military and naval projects adhere strictly to security protocols, including clearance requirements, secure workspaces, and confidential documentation. Naval Dockyard staff are regularly vetted and trained to maintain operational and information security throughout project lifecycles.",

  projects: [
    {
      id: "mil-001",
      title: "Construction of NNS OJI– Indigenous Warship",
      description:
        "Commissioned in 2021, NNS OJI(P-275) is a 43-meter Seaward Defence Boat built entirely by Nigerian Navy engineers at NDL. It features a 30mm remote-operated naval gun, three 12.7mm machine guns, and can be fitted with a 40mm grenade launcher.",
      image: "https://tribuneonlineng.com/wp-content/uploads/2023/05/av.jpg",
      category: "construction",
      tags: ["Indigenous Warship", "Seaward Defence Boat", "Naval Engineering"],
      client: "Nigerian Navy",
      duration: "18 months",
      year: 2021,
    },
    {
      id: "mil-002",
      title: "Refurbishment of Republic of Benin Navy Warships",
      description:
        "NDL signed an agreement in 2024 to refurbish six naval vessels for the Benin Republic Navy to enhance maritime security in the GULF OF GUINEA. The ships include BNS PENDJARI, OUEME, ALIBORI, ZOU, MATELOT BRICE KPOMASSE, and COUFFO.",
      image: "/images/commercial/benin-navy-ship/benin-ship-20.JPG",
      category: "refurbishment",
      tags: ["Regional Cooperation", "Fleet Maintenance", "Maritime Security"],
      client: "Benin Republic Navy",
      duration: "10 months",
      year: 2024,
    },
    {
      id: "mil-003",
      title: "Construction of NNS KARADUWA (P-102)",
      description:
        "Completed in 2016, NNS KARADUWA is a 38-meter SDB with enhanced speed and firepower. This second-generation vessel highlighted Nigeria's growing naval manufacturing capacity.",
      image: "https://pbs.twimg.com/media/EXv2KaPWAAE01YP.jpg",
      category: "construction",
      tags: ["Naval Architecture", "Second-Gen SDB", "Defense"],
      client: "Nigerian Navy",
      duration: "16 months",
      year: 2016,
    },
    // {
    //   id: "mil-004",
    //   title: "Support to Federal Ministry of Agriculture",
    //   description:
    //     "NDL constructed six Glass Reinforced Plastic (GRP) boats for the Federal Ministry of Agriculture to improve inland waterway and coastal agricultural logistics.",
    //   image:
    //     "https://nationalwire.com.ng/wp-content/uploads/2023/08/IMG-20230817-WA0069.jpg",
    //   category: "construction",
    //   tags: ["GRP Boats", "Inter-agency Support", "Agricultural Logistics"],
    //   client: "Federal Ministry of Agriculture",
    //   duration: "3 months",
    //   year: 2023,
    // },
    {
      id: "mil-005",
      title: "Repair of NIMASA Patrol Vessels",
      description:
        "NDL provided repair and upgrade services for three NIMASA patrol vessels, ensuring continued effectiveness in maritime regulation and safety.",
      image:
        "https://onepageafrica.com/wp-content/uploads/2020/02/IMG-20200226-WA0001.jpg",
      category: "maintenance",
      tags: ["Patrol Boats", "NIMASA", "Maritime Safety"],
      client: "NIMASA",
      duration: "4 months",
      year: 2023,
    },
    {
      id: "mil-006",
      title: "Construction of Coastal LPG Gas Barge",
      description:
        "In partnership with Dateline Energy, NDL began construction of a 4,000-metric-ton LPG coastal gas barge to support Nigeria's domestic gas transportation infrastructure.",
      image:
        "https://i0.wp.com/newtelegraphng.com/wp-content/uploads/2020/08/navy.jpg?fit=520%2C346&ssl=1",
      category: "construction",
      tags: ["Energy Sector", "Gas Logistics", "Coastal Transport"],
      client: "Dateline Energy Services",
      duration: "Under Construction",
      year: 2023,
    },
    {
      id: "mil-007",
      title: "Construction of NNS ANDONI – Nigeria's First Indigenous Warship",
      description:
        "NNS ANDONI (P-100), launched in 2012, was the first warship designed and constructed locally at NDL. This pioneering 31-meter SDB laid the foundation for future indigenous shipbuilding efforts.",
      image:
        "https://beegeagle.wordpress.com/wp-content/uploads/2013/02/lagos-20120414-00187.jpg?w=300",
      category: "construction",
      tags: ["Pioneer Vessel", "Indigenous Build", "Naval Innovation"],
      client: "Nigerian Navy",
      duration: "24 months",
      year: 2012,
    },
    {
      id: "mil-008",
      title: "Construction of SDB IV & V",
      description:
        "In 2023, the Nigerian Navy began construction of SDB IV and SDB V at NDL as part of its push for self-reliant maritime defense capabilities. These vessels will continue the evolution of SDBs with improved combat readiness and surveillance tech.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG0XfP__XLa03JDNzqKTtvRw3oA8IR9JisIQ&s",
      category: "construction",
      tags: ["Modern Warships", "Defense Tech", "Surveillance"],
      client: "Nigerian Navy",
      duration: "Ongoing",
      year: 2023,
    },
    // {
    //   id: "mil-009",
    //   title: "Upgrades to Naval Dockyard Facilities",
    //   description:
    //     "To support its expanding role, NDL has continually upgraded its dockyard facilities, including CNC workshops, secured ship sheds, and modular build zones, aligning with global shipbuilding standards.",
    //   image:
    //     "https://www.dormanlongeng.com/wp-content/uploads/2024/06/0048-scaled.jpg",
    //   category: "infrastructure",
    //   tags: ["Facility Upgrade", "Shipyard Modernization", "Naval Support"],
    //   client: "Naval Dockyard Limited",
    //   duration: "Multi-year",
    //   year: 2022,
    // },
  ],

  featuredCase: {
    title: "Commissioning of NNS OJI– Third-Generation Indigenous Warship",
    description:
      "The commissioning of NNS OJI marked a major milestone in Nigeria's maritime self-sufficiency. Built entirely by Naval Dockyard engineers, it boasts advanced firepower, navigation, and durability. The project exemplifies NDL's expertise and dedication to homegrown naval excellence. The ship is deployed for patrol operations in Nigerian maritime space and other naval engagements.",
    image:
      "https://defence.gov.ng/wp-content/uploads/2021/12/Commissioning-of-Ships-5.jpeg",
    category: "Indigenous Warship Construction",
    highlights: [
      "100% locally built by Nigerian Navy engineers at NDL",
      "Commissioned by President Muhammadu Buhari GCFR in December 2021",
      "Equipped with advanced weaponry including 30mm remote naval gun",
      "Demonstrates Nigeria's capacity for self-reliant defense",
      "Third in the series after NNS ANDONI and NNS KARADUWA",
      "Elevated NDL's status as a regional naval hub",
    ],
  },
};
