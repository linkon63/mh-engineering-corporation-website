import React from "react";
import styles from "./About.module.css";

export default function About() {
  const values = [
    {
      title: "Structural Precision",
      desc: "We utilize advanced structural simulators and finite element analysis to ensure all deliverables surpass stress-load requirements.",
      icon: "📐",
    },
    {
      title: "Eco-Resilience",
      desc: "Dedicated to reducing concrete carbon footprints and designing energy-efficient HVAC and electrical systems.",
      icon: "🌿",
    },
    {
      title: "Absolute Safety",
      desc: "Our zero-incident target dictates strict compliance with global ISO, OSHA, and regional regulatory safety matrices.",
      icon: "🦺",
    },
  ];

  const milestones = [
    {
      year: "1996",
      title: "Corporate Inception",
      desc: "Founded as a specialized structural metal fabrication foundry in Metropolis, serving regional builders.",
    },
    {
      year: "2005",
      title: "Industrial Systems Expansion",
      desc: "Launched our mechanical division, delivering custom automated machinery and production line layouts.",
    },
    {
      year: "2012",
      title: "Infrastructure & Geotechnics",
      desc: "Established the civil division, securing the municipal contract for the Grand Canal suspension span.",
    },
    {
      year: "2020",
      title: "Smart Grids & Sustainability",
      desc: "Integrated electrical engineering departments to build carbon-neutral grids and solar-thermal hubs.",
    },
    {
      year: "Present",
      title: "Global Operations",
      desc: "Partnering with global conglomerates to engineer and deploy mega-scale infrastructure across 15+ countries.",
    },
  ];

  return (
    <div className={styles.aboutPage}>
      {/* Intro Header */}
      <section className={styles.introSection}>
        <div className={`${styles.introContainer} container`}>
          <div className={styles.introContent}>
            <span className={styles.subTitle}>OUR STORY</span>
            <h1 className={styles.title}>Engineered for Generations</h1>
            <div className={styles.divider}></div>
            <p className={styles.paragraph}>
              Over the past three decades, MH Engineering Corporation has transformed from a regional structural steel fabrication workshop into a premier global engineering consortium.
            </p>
            <p className={styles.paragraph}>
              Our growth is anchored in a simple, unwavering philosophy: compile the brightest engineering minds, deploy state-of-the-art simulation software, and execute with ironclad physical safety.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className={styles.visionSection}>
        <div className="container">
          <div className={styles.visionGrid}>
            <div className={styles.visionBox}>
              <h2 className={styles.boxTitle}>Our Mission</h2>
              <p className={styles.boxText}>
                To design, analyze, and build robust industrial infrastructure and mechanical frameworks that empower communities, drive commercial efficiency, and respect environmental sustainability.
              </p>
            </div>
            <div className={styles.visionBox}>
              <h2 className={styles.boxTitle}>Our Vision</h2>
              <p className={styles.boxText}>
                To be the undisputed global benchmark for structural precision, heavy mechanical integration, and automated infrastructure by executing complex designs that survive for centuries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className={styles.valuesSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>CORE PILLARS</span>
            <h2 className={styles.sectionTitle}>What Governs Our Designs</h2>
            <div className={styles.titleDivider}></div>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((val, i) => (
              <div key={i} className={styles.valueCard}>
                <div className={styles.valueIcon}>{val.icon}</div>
                <h3 className={styles.valueTitle}>{val.title}</h3>
                <p className={styles.valueText}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className={styles.leaderSection}>
        <div className="container">
          <div className={styles.leaderContainer}>
            <div className={styles.leaderCard}>
              <div className={styles.leaderContent}>
                <span className={styles.sectionSubtitle}>LEADERSHIP PROFILE</span>
                <h2 className={styles.sectionTitle}>Managing Director Statement</h2>
                <div className={styles.titleDivider}></div>
                <p className={styles.leaderQuote}>
                  &ldquo;Engineering is not merely about combining steel and concrete; it is the discipline of creating permanent, secure assets that serve humanity safely, efficiently, and sustainably.&rdquo;
                </p>
                <div className={styles.leaderMeta}>
                  <h3 className={styles.leaderName}>Engr. Md. Mehedi Hasan</h3>
                  <p className={styles.leaderTitle}>Managing Director, MH Engineering Corporation</p>
                  <ul className={styles.leaderCredentials}>
                    <li>MIEB (Member of the Institution of Engineers, Bangladesh)</li>
                    <li>B.Sc. in Civil Engineering</li>
                    <li>M.Sc. in Environmental Engineering (Jagannath University - JnU)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Milestones Section */}
      <section className={styles.timelineSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>HISTORICAL TIMELINE</span>
            <h2 className={styles.sectionTitle}>Our Journey Through Time</h2>
            <div className={styles.titleDivider}></div>
          </div>
          <div className={styles.timeline}>
            <div className={styles.timelineLine}></div>
            {milestones.map((ms, i) => (
              <div key={i} className={`${styles.timelineNode} ${i % 2 === 0 ? styles.nodeLeft : styles.nodeRight}`}>
                <div className={styles.nodePoint}></div>
                <div className={styles.nodeCard}>
                  <span className={styles.nodeYear}>{ms.year}</span>
                  <h3 className={styles.nodeTitle}>{ms.title}</h3>
                  <p className={styles.nodeText}>{ms.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
