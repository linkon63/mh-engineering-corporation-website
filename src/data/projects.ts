export interface Project {
  id: string;
  name: string;
  category: string;
  status: "Ongoing" | "Completed";
  client: string;
  location: string;
  year: string;
  description: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: "proj-nexus-bridge",
    name: "The Nexus Bridge Project",
    category: "Civil Infrastructure",
    status: "Completed",
    client: "Bangladesh Road Transport Authority (BRTA)",
    location: "Metropolis Delta, Bangladesh",
    year: "2025",
    description: "A 4.2km cable-stayed suspension bridge designed for extreme wind resistance and active seismic damping. Constructed using high-performance concrete grids and corrosion-proof steel anchors.",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "proj-solaris-hub",
    name: "Solaris Clean Energy Hub",
    category: "Power Grid & Electrical",
    status: "Completed",
    client: "Solaris Power Corporation Ltd.",
    location: "Valley Crest, Bangladesh",
    year: "2024",
    description: "Design and deployment of a 400MW automated solar-thermal power station with integrated battery storage structures, supporting local grid distribution channels.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "proj-titan-plant",
    name: "Titan Industrial Plant Overhaul",
    category: "Mechanical & Automation",
    status: "Completed",
    client: "Titan Machinings Group",
    location: "Port Obsidian, Chittagong, Bangladesh",
    year: "2025",
    description: "Mechanical systems overhaul and robotized assembly line integration for a heavy metal machining plant, improving cycle times by 35%.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "proj-etp-apex",
    name: "ApexBiological Effluent Treatment Plant",
    category: "ETP Solutions",
    status: "Ongoing",
    client: "Apex Textile Mills Ltd.",
    location: "Gazipur, Dhaka, Bangladesh",
    year: "2026 (In Progress)",
    description: "Engineering design and execution of a 200 m3/hr biological activated-sludge ETP. Includes dual secondary clarifiers, automatic dosing cabinets, and online monitoring units.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "proj-wtp-horizon",
    name: "Horizon Pharmaceutical Pure Water Plant",
    category: "WTP & RO Solutions",
    status: "Ongoing",
    client: "Horizon Pharmaceuticals Ltd.",
    location: "Savar, Dhaka, Bangladesh",
    year: "2026 (In Progress)",
    description: "Deployment of a double-pass Reverse Osmosis water treatment plant (10,000 LPH) with sand-media pretreatment and mixed-bed demineralizers to provide pure USP process water.",
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "proj-stp-navana",
    name: "Navana Commercial Complex MBR Sewage Plant",
    category: "STP Solutions",
    status: "Completed",
    client: "Navana Real Estate Ltd.",
    location: "Gulshan, Dhaka, Bangladesh",
    year: "2025",
    description: "A compact 120 KLD Membrane Bioreactor (MBR) Sewage Treatment Plant. Renders domestic grey/black water into class-A recycle water suitable for gardening and HVAC loops.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800"
  }
];
