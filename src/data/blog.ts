export interface BlogComment {
  author: string;
  content: string;
  date: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  commentsCount: number;
  image: string;
  comments: BlogComment[];
  relatedSlugs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "biological-vs-chemical-etp",
    title: "Biological vs. Chemical ETP: Which is Right for Your Textile Factory?",
    excerpt: "An in-depth engineering comparison of biological activated sludge processes versus chemical coagulation for textile dye effluent treatment in Bangladesh.",
    content: `<p>Selecting the correct Effluent Treatment Plant (ETP) system is one of the most critical decisions for textile dye and washing factory owners. With the Bangladesh Department of Environment (DoE) strictly enforcing discharge standards, choosing between a biological treatment plant and a chemical treatment plant determines both your legal compliance and your long-term operating costs.</p>
    
    <h3>1. Chemical ETP: Fast Action, High Cost</h3>
    <p>Chemical Effluent Treatment Plants rely on coagulants (like alum or ferrous sulfate) and flocculants (polymers) to aggregate dye pigments, suspended solids, and chemical waste into solid sludge, which is then separated via settling or flotation.</p>
    <ul>
      <li><strong>Advantages:</strong> Low initial capital investment; small space requirement; simple initial setup.</li>
      <li><strong>Disadvantages:</strong> Produces a massive volume of toxic chemical sludge; extremely high daily costs for chemical inputs; struggles to reduce chemical oxygen demand (COD) for complex organic dyes.</li>
    </ul>

    <h3>2. Biological ETP: Nature's Digestion</h3>
    <p>Biological ETPs utilize mixed microbial populations (aerobic bacteria) in aeration tanks to digest organic waste, dyes, and chemical residuals. Fine-bubble diffusers introduce oxygen to keep the microbes active, turning waste into harmless gas, water, and biodegradable sludge.</p>
    <ul>
      <li><strong>Advantages:</strong> Up to 85% lower daily chemical expenses; minimal sludge volume; easily achieves BOD < 30 ppm and COD < 150 ppm (compliant with DoE guidelines).</li>
      <li><strong>Disadvantages:</strong> Higher initial installation cost; larger land footprint; requires careful daily monitoring of pH, dissolved oxygen, and microbial health.</li>
    </ul>

    <h3>3. The Verdict: Biological wins on ROI</h3>
    <p>While a chemical ETP is cheaper to build, the continuous cost of purchasing chemicals and paying for sludge disposal makes it a financial burden within 24 months. For modern B2B textile factories in Gazipur and Narayanganj, biological activated sludge (or MBBR/MBR technology) delivers superior return on investment and guarantees hassle-free compliance audits.</p>`,
    category: "Wastewater Treatment",
    author: "Engr. Md. Mehedi Hasan",
    date: "June 10, 2026",
    commentsCount: 2,
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    comments: [
      {
        author: "Chowdhury Kamal",
        content: "Very informative article. We are currently planning to upgrade our old chemical ETP in Savar to a biological system. What is the estimated ROI timeline?",
        date: "June 12, 2026"
      },
      {
        author: "Engr. Nabil",
        content: "Excellent writeup! Biological systems indeed offer much better control over BOD. Keep up the good work.",
        date: "June 14, 2026"
      }
    ],
    relatedSlugs: ["why-mbr-technology-is-the-future-of-stp", "membrane-scaling-prevention-ro"]
  },
  {
    slug: "why-mbr-technology-is-the-future-of-stp",
    title: "Why MBR Technology is the Future of Sewage Treatment in Commercial High-rises",
    excerpt: "Explore how Membrane Bioreactor (MBR) filtration is replacing traditional sewage clarification, saving basement space and enabling 100% wastewater reuse.",
    content: `<p>In rapidly urbanizing cities like Dhaka, commercial office buildings, shopping complexes, and luxury high-rise apartments produce thousands of gallons of sewage daily. Setting up a Sewage Treatment Plant (STP) is no longer just a civic responsibility—it's a critical spatial and financial planning challenge. Traditional STPs require large open settling clarifiers, which are impossible to fit in basement garages. This is where Membrane Bioreactor (MBR) technology shines.</p>
    
    <h3>What is MBR (Membrane Bioreactor)?</h3>
    <p>MBR combines the standard biological activated sludge process with high-precision microfiltration or ultrafiltration membrane modules. Instead of settling sludge in a clarifier tank, the sewage is drawn through hollow-fiber or flat-sheet membranes, leaving all suspended solids, bacteria, and biomass behind.</p>

    <h3>Key Benefits for High-Rises:</h3>
    <ul>
      <li><strong>60% Smaller Footprint:</strong> By eliminating secondary clarifier tanks and multi-media filters, MBR plants fit into tight commercial basements or underground structures.</li>
      <li><strong>Superior Water Quality:</strong> The treated filtrate is crystal clear, virus-free, and has zero turbidity. It is instantly ready for toilet flushing, landscaping, and industrial cooling loops.</li>
      <li><strong>Odorless Operation:</strong> Completely closed reactors with integrated air blowers prevent the release of foul sulfur gases, keeping parking garages odor-free.</li>
    </ul>

    <h3>Implementation Costs</h3>
    <p>Though MBR membranes represent a higher upfront hardware expense, they eliminate the need for tertiary sand/carbon filters and chlorination basins. The massive savings from recycling toilet water means the technology pays for itself within 18 months, making MBR the golden standard for smart buildings.</p>`,
    category: "Sanitation Systems",
    author: "Engr. Md. Mehedi Hasan",
    date: "May 22, 2026",
    commentsCount: 1,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
    comments: [
      {
        author: "Sharif Ahmed",
        content: "Can we install a 50 KLD MBR STP in a building with only a single level basement? What is the height clearance needed?",
        date: "May 25, 2026"
      }
    ],
    relatedSlugs: ["biological-vs-chemical-etp", "membrane-scaling-prevention-ro"]
  },
  {
    slug: "membrane-scaling-prevention-ro",
    title: "Membrane Scaling in Industrial RO Plants: Prevention & Antiscalant Dosing Guide",
    excerpt: "Learn the primary chemical reasons for silica and calcium scaling on RO membranes and how to calibrate your chemical dosing skids correctly.",
    content: `<p>Reverse Osmosis (RO) plants are the workhorses of high-purity water supply, feeding high-pressure boilers and pharmaceutical formulations. However, the performance of an RO system is constantly threatened by membrane scaling—the crystallization of dissolved salts like calcium carbonate, calcium sulfate, and silica on the membrane's surface.</p>
    
    <h3>Symptoms of RO Membrane Scaling:</h3>
    <ul>
      <li>Gradual reduction in product flow rate (permeate volume).</li>
      <li>Increase in the feed pump pressure needed to maintain output.</li>
      <li>Increase in permeate TDS (salt passage).</li>
    </ul>

    <h3>Dosing Antiscalants: The Barrier</h3>
    <p>Antiscalants are specialized chemical polymers added to the feed water before it hits the high-pressure RO skid. They work by distorting salt crystal lattices, stopping scale crystals from forming and adhering to the membrane grid.</p>

    <h3>Dosing Calibration Guide:</h3>
    <p>Improper antiscalant dosing is a common failure point. Under-dosing causes scaling, while over-dosing can foul the membrane with organic polymers. Ensure you monitor raw water hardness, silica levels, and flow rates, and calibrate your SEKO dosing pumps to maintain between 2 to 5 ppm active antiscalant feed.</p>`,
    category: "Membrane Technologies",
    author: "Technical Team",
    date: "April 15, 2026",
    commentsCount: 0,
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&q=80&w=800",
    comments: [],
    relatedSlugs: ["biological-vs-chemical-etp", "why-mbr-technology-is-the-future-of-stp"]
  }
];
