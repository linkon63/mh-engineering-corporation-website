export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  image: string;
}

export const products: Product[] = [
  {
    id: "roots-blower-trundean",
    name: "Trundean Rotary Lobe Blower (TH Series)",
    category: "Blower & Diffuser",
    description: "High-performance three-lobe rotary blower engineered for low vibration, reduced noise, and maximum airflow efficiency. Widely used for continuous aeration in ETP/STP bioreactors and industrial processes.",
    features: [
      "Three-lobe rotor design for stable, pulsation-free discharge",
      "Integrated dual silencers for quiet decibel operations",
      "Special oil seal structure to prevent system air pollution",
      "Precision helical gears for high transmission and thermal stability"
    ],
    image: "/images/products/product1.jpeg"
  },
  {
    id: "roots-blower-heavy",
    name: "Heavy-Duty Industrial Roots Blower (Bare Shaft)",
    category: "Blower & Diffuser",
    description: "Industrial-grade bare shaft roots compressor designed for large-scale aeration projects. Features high-strength casting and dual lubrication compartments for heavy duty B2B operations.",
    features: [
      "Heavy duty cast iron housing built for thermal resilience",
      "Flexible motor coupling options to meet speed requirements",
      "Bi-directional rotation flexibility with high pressure ratings",
      "Low maintenance with oversized roller bearings"
    ],
    image: "/images/products/product2.jpeg"
  },
  {
    id: "ro-plant-1000lph",
    name: "Industrial Reverse Osmosis (RO) Water Plant (1000 LPH)",
    category: "RO & UF Membrane",
    description: "A complete skid-mounted Reverse Osmosis purification plant designed to eliminate dissolved solids, silica, heavy metals, and bacterial pathogens. Delivers 1000 liters per hour of pure process water.",
    features: [
      "Dual FRP vessels for automatic sand and active carbon pre-filtration",
      "High-pressure vertical multistage pump made of SUS304 steel",
      "Advanced reverse osmosis membranes with 99.2% salt rejection rate",
      "Electrical control panel with conductivity monitoring and flow meters"
    ],
    image: "/images/products/product3.jpeg"
  },
  {
    id: "flow-meter-electro",
    name: "Electromagnetic Flow Meter (Flanged)",
    category: "Flow Meter",
    description: "High-accuracy inline electromagnetic flow meter for volumetric flow measurement of conductive liquids. Ideal for monitoring inlet/outlet volumes in wastewater treatment plants.",
    features: [
      "No moving parts inside the pipe, ensuring zero pressure drop",
      "Dual LCD display tracking instantaneous rate and totalized flow",
      "Corrosion-resistant liner (PTFE) and Hastelloy electrodes",
      "RS485 Modbus and 4-20mA current loop signal outputs"
    ],
    image: "/images/products/product4.jpeg"
  },
  {
    id: "filter-press-hydraulic",
    name: "Hydraulic Chamber Plate Filter Press",
    category: "Accessories",
    description: "Semi-automatic hydraulic chamber plate filter press designed for rapid solid-liquid separation and sludge dewatering. Produces highly compressed dry filter cakes to reduce disposal costs.",
    features: [
      "High-strength reinforced polypropylene filter plates for high press loads",
      "Automatic hydraulic closing cylinder with manual plate shifting",
      "Sturdy carbon steel structural frame coated with epoxy paint",
      "Durable filter cloth weave for maximum filtrate clarity"
    ],
    image: "/images/products/product5.jpeg"
  }
];
