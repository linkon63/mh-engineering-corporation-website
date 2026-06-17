export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  image: string;
  email?: string;
  phone?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "mehedi-hasan",
    name: "Engr. Md. Mehedi Hasan",
    role: "Managing Director",
    credentials: "B.Sc in Civil Engineering, M.Sc in Environmental Engineering, Jagannath University (JnU), Member of the Institution of Engineers, Bangladesh (MIEB)",
    bio: "Engr. Md. Mehedi Hasan leads the strategic vision and engineering operations of MH Engineering Corporation. With extensive expertise in both civil structural systems and environmental treatment methodologies, he oversees client consulting, structural approvals, and environmental compliance projects throughout Bangladesh.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
    email: "mehedi@mhengineering.com",
    phone: "+880-1728031322"
  },
  {
    id: "tanvir-ahmed",
    name: "Engr. Tanvir Ahmed",
    role: "Technical Director (WTP & ETP Systems)",
    credentials: "B.Sc in Mechanical Engineering, Bangladesh University of Engineering and Technology (BUET)",
    bio: "Over 12 years of hands-on experience designing and commissioning industrial Water Treatment Plants (WTP) and Effluent Treatment Plants (ETP). Tanvir specializes in fluid mechanics, piping networks, automated dosing system architecture, and membrane filtration systems (RO/UF).",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600",
    email: "tanvir@mhengineering.com",
    phone: "+880-1518336958"
  },
  {
    id: "sarah-rahman",
    name: "Engr. Sarah Rahman",
    role: "Lead Environmental Chemist",
    credentials: "M.Sc in Applied Chemistry & Chemical Technology, Dhaka University (DU)",
    bio: "Sarah oversees water chemistry analysis, laboratory trials, biological activated sludge modeling, and proprietary chemical formulations. Her optimization protocols ensure ETP systems maintain strict Department of Environment (DoE) standards.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
    email: "sarah@mhengineering.com"
  },
  {
    id: "rafiqul-islam",
    name: "Md. Rafiqul Islam",
    role: "Head of Operations & Corporate Sales",
    credentials: "MBA, IBA (Dhaka University), B.Sc in Civil Engineering",
    bio: "Rafiqul coordinates commercial proposals, logistics, and B2B project timelines. He bridges the gap between engineering specifications and financial models, assuring timely supply chain fulfillment of imported pumps, vessels, and media.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600",
    email: "rafiq@mhengineering.com",
    phone: "+880-1810369651"
  },
  {
    id: "kamrul-hasan",
    name: "Engr. Kamrul Hasan",
    role: "Senior Automation & Commissioning Engineer",
    credentials: "B.Sc in Electrical & Electronic Engineering, Rajshahi University of Engineering and Technology (RUET)",
    bio: "Kamrul is our lead field programmer for PLC/SCADA controls, automated electromagnetic flow meter integrations, electrical control desks, and emergency safety shutdown interlocks for multi-stage water treatment plants.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
    email: "kamrul@mhengineering.com"
  }
];
