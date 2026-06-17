export interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

export interface Service {
  id: string;
  name: string;
  shortDesc: string;
  description: string;
  features: string[];
  benefits: string[];
  image: string;
  testimonials: Testimonial[];
}

export const services: Service[] = [
  {
    id: "wtp",
    name: "Water Treatment Plant (WTP)",
    shortDesc: "High-capacity purification systems designed to treat groundwater and surface water for industrial and municipal consumption.",
    description: "Our industrial Water Treatment Plants (WTP) utilize advanced filtration, media beds, and chemical dosing systems to remove suspended solids, color, turbidity, and chemical impurities from raw water. Customized for manufacturing grids, textile mills, and municipal drinking water grids.",
    features: [
      "Multi-media filtration (sand, gravel, anthracite) for high particulate removal",
      "Automatic control valves for backwashing and rinsing cycles",
      "Chemical dosing skids (coagulant, chlorine, pH adjusters)",
      "High-durability FRP or carbon steel epoxy-coated pressure vessels"
    ],
    benefits: [
      "Consistent supply of pure, process-compliant water",
      "Protects boiler and cooling tower systems from scaling and corrosion",
      "Low operating costs with automatic self-cleaning cycles",
      "Compliant with WHO and Bangladesh DOE standards"
    ],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      {
        quote: "MH Engineering delivered a WTP system that resolved our iron and turbidity issues overnight. The system has been running for 3 years without a single breakdown.",
        author: "Mr. Rafiqul Islam",
        company: "Apex Textile Group"
      }
    ]
  },
  {
    id: "etp",
    name: "Effluent Treatment Plant (ETP)",
    shortDesc: "Comprehensive biological and chemical systems to neutralize and purify toxic industrial wastewater before discharge.",
    description: "Our Effluent Treatment Plants (ETP) combine physical, chemical, and biological processing (including aerobic and anaerobic digestion) to neutralise dye, wash, and process effluents. Essential for textile, pharmaceutical, and chemical factories seeking regulatory compliance.",
    features: [
      "Activated sludge process (ASP) with fine-bubble membrane diffusers",
      "Secondary clarifier systems with automated sludge recycling skids",
      "Chemical coagulation, flocculation, and pH correction chambers",
      "Continuous online pH, COD, and BOD monitoring dashboards"
    ],
    benefits: [
      "100% compliance with Bangladesh Department of Environment (DoE) standards",
      "Avoid municipal penalties and ensure smooth environmental clearance audits",
      "Reduces chemical oxygen demand (COD) and biochemical oxygen demand (BOD) by up to 98%",
      "Modular skids allow easy expansion for expanding production lines"
    ],
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      {
        quote: "Our DoE compliance check has been seamless since MH Engineering built our biological ETP. Their technical knowledge is unparalleled.",
        author: "Engr. Latifur Rahman",
        company: "Horizon Pharma Ltd."
      }
    ]
  },
  {
    id: "stp",
    name: "Sewage Treatment Plant (STP)",
    shortDesc: "Advanced sanitation plants treating domestic sewage for high-rise buildings, resorts, and commercial complexes.",
    description: "Our Sewage Treatment Plants (STP) employ state-of-the-art Membrane Bioreactor (MBR) and Moving Bed Biofilm Reactor (MBBR) technologies to purify domestic wastewater from housing complexes, shopping centers, and commercial hubs into clean water suitable for gardening and toilet flushing.",
    features: [
      "MBBR media sheets providing massive surface area for biological digestions",
      "MBR membrane modules producing ultra-clear filtrate without secondary clarifiers",
      "Odor control scrubbers and soundproof blower acoustic enclosures",
      "Compact footprint, suitable for basement and underground placement"
    ],
    benefits: [
      "Saves up to 45% of fresh water through toilet and cooling loop reuse",
      "Completely odor-free and noise-compliant operations",
      "Low sludge production reduces waste management expenses",
      "Automated PLC operation requires minimal staff supervision"
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      {
        quote: "The underground MBR STP built by MH Engineering in our residential project has been quiet and completely odor-free. The recycled water keeps our gardens lush.",
        author: "M. A. Rahman",
        company: "Skyline Developers"
      }
    ]
  },
  {
    id: "ro",
    name: "Reverse Osmosis (RO)",
    shortDesc: "High-pressure membrane desalination systems providing ultra-pure water for pharmaceutical, beverage, and boiler feeds.",
    description: "Our high-pressure Reverse Osmosis (RO) systems use semi-permeable membranes to remove up to 99.5% of dissolved salts, silica, heavy metals, and organic pathogens. They are the ideal choice for high-purity industrial feeds, food processing, and bottling plants.",
    features: [
      "Dow Filmtec or Hydranautics high-rejection brackish/seawater membranes",
      "Grundfos stainless steel vertical multistage high-pressure pumps",
      "Automatic clean-in-place (CIP) membrane washing manifolds",
      "Real-time digital TDS, flow rate, and pressure monitoring"
    ],
    benefits: [
      "Ultra-pure water quality compliant with United States Pharmacopeia (USP) standards",
      "Prevents boiler scaling, saving thousands in thermal energy bills",
      "Optimized recovery rates minimize wastewater generation",
      "Heavy duty stainless steel skid prevents rust in humid chemical environments"
    ],
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      {
        quote: "Our pharmaceutical bottling line runs with absolute safety thanks to the double-pass RO system designed by Engr. Mehedi Hasan.",
        author: "Dr. Farhana Ahmed",
        company: "Geno-Bio Laboratories"
      }
    ]
  },
  {
    id: "dm",
    name: "Demineralization Plant (DM)",
    shortDesc: "Dual-bed cation and anion exchange plants providing high-purity deionized water for thermal power plants.",
    description: "Our Demineralization (DM) plants use co-current or counter-current ion exchange columns to strip mineral ions from feed water. They produce deionized water with electrical conductivity below 1 micro-Siemens/cm, which is essential for super-critical high-pressure boilers.",
    features: [
      "Dual columns containing premium strong-acid cation and strong-base anion resins",
      "Acid/alkali chemical regeneration skids with ejectors and storage tanks",
      "Mixed bed polishers for high-end polishing and silica removal",
      "Corrosion-proof rubber-lined internal vessels and PVC piping networks"
    ],
    benefits: [
      "Produces ultra-low conductivity water suitable for turbine steam feeds",
      "Highly efficient chemical consumption due to counter-flow regeneration design",
      "Protects expensive power turbines from silica scale carryover",
      "Simple, robust mechanical selector valves for easy regeneration cycling"
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      {
        quote: "The counter-flow DM plant built for our 20MW captive thermal power station has delivered steady sub-1 µS/cm water, optimizing turbine uptime.",
        author: "Engr. Kamal Uddin",
        company: "PowerGrid Bangladesh Partner"
      }
    ]
  },
  {
    id: "irp",
    name: "Iron Removal Plant (IRP)",
    shortDesc: "Pressure filtration plants utilizing catalytic oxidation media to eliminate heavy iron and manganese deposits.",
    description: "Excessive iron in groundwater causes discoloration, piping deposits, and system fouling. Our Iron Removal Plants (IRP) use air aeration manifolds followed by catalytic manganese greensand or Birm media beds to oxidize and filter iron, delivering crystal clear water.",
    features: [
      "Integrated chemical oxidation or venture air-injector manifolds",
      "Catalytic media beds (Manganese Greensand, Birm, or Ferrolite)",
      "High backwash flow rates for rapid deposit removal",
      "Automatic control valves to execute cycles during off-hours"
    ],
    benefits: [
      "Eliminates reddish stains on fabric washing lines and bathroom tiles",
      "Reduces iron concentrations from 15 ppm down to below 0.3 ppm",
      "No chemical consumption required for Birm-based plants",
      "Protects reverse osmosis membranes from iron fouling"
    ],
    image: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      {
        quote: "Our residential block has had red water for years. MH Engineering's IRP cleared it completely. Highly recommended for housing societies.",
        author: "Selim Jahangir",
        company: "Green City Apartments Committee"
      }
    ]
  },
  {
    id: "desalination",
    name: "Desalination Plant",
    shortDesc: "High-pressure seawater reverse osmosis plants converting marine salinity into pure potable water.",
    description: "In coastal areas with saline groundwater, our Seawater Reverse Osmosis (SWRO) desalination plants provide a vital source of fresh water. Designed with premium corrosion-resistant materials to handle up to 45,000 ppm salinity for coastal resorts, ships, and industries.",
    features: [
      "Energy Recovery Devices (ERD) to recycle up to 40% of pumping power",
      "Duplex or Super Duplex stainless steel high-pressure pumps and piping",
      "Multi-stage chemical pre-treatment (antiscalant, chlorine, SBS)",
      "Automated feed salinity monitoring with emergency bypass loops"
    ],
    benefits: [
      "Reliable source of fresh water in high-salinity coastal areas",
      "Highly durable construction built to survive saline marine air",
      "Low energy consumption per cubic meter of water due to modern ERDs",
      "Produces WHO-standard drinking water directly from the ocean"
    ],
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      {
        quote: "Our beach resort is entirely self-sufficient in fresh water thanks to the SWRO plant designed and built by Mehedi and his team.",
        author: "Zahid Hasan",
        company: "Ocean Breeze Luxury Resort"
      }
    ]
  },
  {
    id: "water-softener",
    name: "Water Softener",
    shortDesc: "Strong-acid cation exchange softeners removing calcium and magnesium hardness to protect heating systems.",
    description: "Hard water deposits scale in pipes, boilers, and textile washing lines, leading to major heat transfer failures. Our Water Softeners use high-capacity ion exchange resin to exchange calcium and magnesium ions for sodium ions, delivering soft, scale-free water.",
    features: [
      "Food-grade high-capacity strong acid cation exchange resin",
      "Compact brine salt regeneration tank with automated grid screens",
      "Multiport top-mounted control valve for backwash, regeneration, and rinse",
      "Corrosion-proof structural FRP pressure vessels"
    ],
    benefits: [
      "Zero scaling in boilers, laundry plants, and heating circuits",
      "Saves up to 30% in soap and surfactant consumption in dye washes",
      "Prolongs the lifespan of heating elements and pipe grids",
      "Requires only standard industrial salt for low-cost resin regeneration"
    ],
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      {
        quote: "Hardness in raw water was ruining our laundry machines. The softening plant designed by MH Engineering has solved this and saved us on detergents.",
        author: "Mrs. Nilofer Yasmin",
        company: "White Rose Industrial Laundry"
      }
    ]
  },
  {
    id: "om",
    name: "Operation & Maintenance (O&M)",
    shortDesc: "Professional plant operating contracts, chemical supply, and routine servicing of industrial water treatment grids.",
    description: "A water plant is only as reliable as its daily operation. We provide complete outsourcing contracts (O&M) where our trained operators manage your ETP/WTP plants, conduct laboratory testing, supply chemicals, and execute preventive maintenance schedules.",
    features: [
      "24/7 onsite staffing with qualified water treatment engineers",
      "Daily chemical parameter testing (pH, TDS, COD, dissolved oxygen)",
      "Proactive supply of high-grade polymers, resins, and antiscalants",
      "Detailed weekly logs, compliance reports, and authority audit audits"
    ],
    benefits: [
      "Guarantees that your plant runs at peak performance and stays compliant",
      "Protects equipment from operator error and improper chemical dosing",
      "Includes supply of spares and immediate support for pipeline repairs",
      "Lets you focus entirely on your manufacturing business while we manage the water"
    ],
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
    testimonials: [
      {
        quote: "By outsourcing our ETP operations to MH Engineering, we've reduced our operational headaches and consistently pass environmental checks.",
        author: "Mr. Imran Chowdhury",
        company: "Denim & Co Wash Ltd."
      }
    ]
  }
];
