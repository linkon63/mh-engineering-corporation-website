import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.css";
import { products } from "@/data/products";

export default function Home() {
  const stats = [
    { value: "500+", label: "Projects Delivered" },
    { value: "15+", label: "Countries Active" },
    { value: "250+", label: "Expert Engineers" },
    { value: "100%", label: "Safety Record" },
  ];

  const services = [
    {
      title: "Civil Infrastructure",
      description: "Developing modern highway networks, bridges, and massive geotechnical foundations built to withstand the test of time.",
      icon: "🏗️",
    },
    {
      title: "Structural Engineering",
      description: "Delivering state-of-the-art structural design, high-rise framing analysis, and seismically resilient engineering layouts.",
      icon: "📐",
    },
    {
      title: "Mechanical & Industrial Systems",
      description: "Providing automated production systems, HVAC frameworks, heavy equipment design, and fluid power installations.",
      icon: "⚙️",
    },
    {
      title: "Electrical & Grid Power",
      description: "Designing substations, high-voltage distribution networks, and integrated smart-grid control panels.",
      icon: "⚡",
    },
  ];

  const projects = [
    {
      title: "The Nexus Bridge Project",
      category: "Civil Infrastructure",
      location: "Metropolis Delta",
      year: "2025",
      desc: "A 4.2km cable-stayed suspension bridge designed for extreme wind resistance and active seismic damping.",
    },
    {
      title: "Solaris Clean Energy Hub",
      category: "Power & Powergrid",
      location: "Valley Crest",
      year: "2024",
      desc: "Design and deployment of a 400MW automated solar-thermal power station with integrated battery storage structures.",
    },
    {
      title: "Titan Industrial Plant",
      category: "Mechanical & Automation",
      location: "Port Obsidian",
      year: "2025",
      desc: "Mechanical systems overhaul and robotized assembly line integration for a heavy metal machining plant.",
    },
  ];

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={`${styles.heroContainer} container`}>
          <div className={styles.heroContent}>
            <span className={styles.heroSub}>PIONEERING FUTURE INFRASTRUCTURE</span>
            <h1 className={styles.heroTitle}>
              Shaping the Future of <span className={styles.titleGradient}>Industrial Engineering</span>
            </h1>
            <p className={styles.heroText}>
              MH Engineering Corporation delivers world-class civil infrastructure, structural design, mechanical engineering, and construction services globally with precision and safety.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/contact" className={styles.btnPrimary}>
                Partner with Us
              </Link>
              <Link href="/about" className={styles.btnSecondary}>
                Learn More
              </Link>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.visualGrid}>
              <svg viewBox="0 0 400 400" className={styles.blueprintSvg} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                {/* Horizontal & Vertical grid lines */}
                <path d="M 0 50 L 400 50 M 0 100 L 400 100 M 0 150 L 400 150 M 0 200 L 400 200 M 0 250 L 400 250 M 0 300 L 400 300 M 0 350 L 400 350" stroke="rgba(243, 244, 246, 0.05)" strokeWidth="1" />
                <path d="M 50 0 L 50 400 M 100 0 L 100 400 M 150 0 L 150 400 M 200 0 L 200 400 M 250 0 L 250 400 M 300 0 L 300 400 M 350 0 L 350 400" stroke="rgba(243, 244, 246, 0.05)" strokeWidth="1" />
                
                {/* Accent design circles */}
                <circle cx="200" cy="200" r="120" stroke="rgba(249, 115, 22, 0.2)" strokeWidth="2" strokeDasharray="5 5" />
                <circle cx="200" cy="200" r="80" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1.5" />
                
                {/* Diagonal design lines */}
                <line x1="0" y1="0" x2="400" y2="400" stroke="rgba(249, 115, 22, 0.15)" strokeWidth="1.5" />
                <line x1="400" y1="0" x2="0" y2="400" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1.5" />
                
                {/* Industrial building representation */}
                <rect x="130" y="160" width="140" height="110" rx="4" stroke="hsl(var(--primary))" strokeWidth="2" fill="rgba(249, 115, 22, 0.05)" />
                <line x1="130" y1="200" x2="270" y2="200" stroke="hsl(var(--primary))" strokeWidth="1" />
                <line x1="200" y1="160" x2="200" y2="270" stroke="hsl(var(--primary))" strokeWidth="1" />
                
                {/* Dots indicating nodes */}
                <circle cx="130" cy="160" r="4" fill="hsl(var(--secondary))" />
                <circle cx="270" cy="160" r="4" fill="hsl(var(--secondary))" />
                <circle cx="130" cy="270" r="4" fill="hsl(var(--secondary))" />
                <circle cx="270" cy="270" r="4" fill="hsl(var(--secondary))" />
                <circle cx="200" cy="200" r="5" fill="hsl(var(--primary))" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((stat, i) => (
              <div key={i} className={styles.statCard}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className={styles.servicesSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>OUR EXPERTISE</span>
            <h2 className={styles.sectionTitle}>Precision Engineering Solutions</h2>
            <div className={styles.titleDivider}></div>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((svc, i) => (
              <div key={i} className={styles.serviceCard}>
                <div className={styles.serviceCardHeader}>
                  <div className={styles.serviceIcon}>{svc.icon}</div>
                  <span className={styles.serviceArrow}>↗</span>
                </div>
                <h3 className={styles.serviceTitle}>{svc.title}</h3>
                <p className={styles.serviceText}>{svc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Catalog Section */}
      <section className={styles.productsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>PRODUCT CATALOG</span>
            <h2 className={styles.sectionTitle}>Industrial Machinery & Equipment</h2>
            <div className={styles.titleDivider}></div>
          </div>
          <div className={styles.productsGrid}>
            {products.map((product) => (
              <div key={product.id} className={styles.productCard}>
                <div className={styles.productImageContainer}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={styles.productImage}
                  />
                  <div className={styles.productCategoryTag}>{product.category}</div>
                </div>
                <div className={styles.productContent}>
                  <h3 className={styles.productName}>{product.name}</h3>
                  <p className={styles.productDescription}>{product.description}</p>
                  <div className={styles.productFeaturesHeader}>Key Specifications:</div>
                  <ul className={styles.productFeaturesList}>
                    {product.features.map((feature, idx) => (
                      <li key={idx} className={styles.productFeatureItem}>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className={styles.productCta}>
                    Request Specification Sheet &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className={styles.projectsSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>PORTFOLIO HIGHLIGHTS</span>
            <h2 className={styles.sectionTitle}>Milestones in Structural Construction</h2>
            <div className={styles.titleDivider}></div>
          </div>
          <div className={styles.projectsGrid}>
            {projects.map((proj, i) => (
              <div key={i} className={styles.projectCard}>
                <div className={styles.projectBanner}>
                  <div className={styles.projectTag}>{proj.category}</div>
                  <span className={styles.projectYear}>{proj.year}</span>
                </div>
                <div className={styles.projectInfo}>
                  <span className={styles.projectLoc}>{proj.location}</span>
                  <h3 className={styles.projectTitle}>{proj.title}</h3>
                  <p className={styles.projectText}>{proj.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.projectsCta}>
            <Link href="/about" className={styles.btnSecondary}>
              View Corporate History
            </Link>
          </div>
        </div>
      </section>

      {/* Corporate Call To Action */}
      <section className={styles.ctaSection}>
        <div className={`${styles.ctaContainer} container`}>
          <div className={styles.ctaCardWrapper}>
            <h2 className={styles.ctaCardTitle}>Ready to engineering the next landmark project?</h2>
            <p className={styles.ctaCardText}>
              Consult with our structural architects and engineers to convert technical sketches into massive operational reality.
            </p>
            <Link href="/contact" className={styles.btnPrimaryLarge}>
              Contact Our Engineers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
