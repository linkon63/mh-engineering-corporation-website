"use client";

import React, { useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    service: "Civil Infrastructure",
    message: "",
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        org: "",
        service: "Civil Infrastructure",
        message: "",
      });
    }, 1500);
  };

  return (
    <div className={styles.contactPage}>
      {/* Intro Header */}
      <section className={styles.headerSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>GET IN TOUCH</span>
            <h1 className={styles.sectionTitle}>Consult With Our Engineers</h1>
            <div className={styles.titleDivider}></div>
            <p className={styles.headerDesc}>
              Have an upcoming project requiring complex structural analysis or industrial mechanical installations? Contact our lead coordinators.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form & Details Layout */}
      <section className={styles.formSection}>
        <div className={`${styles.container} container`}>
          <div className={styles.grid}>
            {/* Form Column */}
            <div className={styles.formColumn}>
              {isSubmitted ? (
                <div className={styles.successCard}>
                  <div className={styles.successIcon}>✓</div>
                  <h2 className={styles.successTitle}>Consultation Initiated</h2>
                  <p className={styles.successText}>
                    Thank you. Your engineering inquiry has been registered. One of our lead technical directors will contact you within 24 business hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className={styles.resetBtn}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form className={styles.contactForm} onSubmit={handleSubmit}>
                  <h2 className={styles.formHeading}>Project Intake Form</h2>
                  
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.label}>Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className={styles.input}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.label}>Work Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. jdoe@company.com"
                      className={styles.input}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="org" className={styles.label}>Organization / Company</label>
                    <input
                      type="text"
                      id="org"
                      name="org"
                      value={formData.org}
                      onChange={handleChange}
                      placeholder="e.g. Acme Corp"
                      className={styles.input}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="service" className={styles.label}>Core Service Required</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={styles.select}
                    >
                      <option value="Civil Infrastructure">Civil Infrastructure</option>
                      <option value="Structural Design">Structural Design & Analysis</option>
                      <option value="Mechanical Systems">Mechanical & Industrial Systems</option>
                      <option value="Grid Power">Electrical & Grid Power</option>
                      <option value="Other">Other / Multi-discipline</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="message" className={styles.label}>Project Scope & Description</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please outline the structural specifications, estimated timeline, or system needs..."
                      className={styles.textarea}
                      rows={5}
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className={styles.submitBtn}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting Request..." : "Request Technical Consultation"}
                  </button>
                </form>
              )}
            </div>

            {/* Corporate Info Column */}
            <div className={styles.infoColumn}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoCardHeading}>Corporate Contacts</h3>
                <div className={styles.infoLines}>
                  <div className={styles.infoLine}>
                    <span className={styles.infoLabel}>Operating Office:</span>
                    <span className={styles.infoValue}>
                      House: 258, Road: South Pirerbag,<br />
                      60 Feet, Amtola Bazar, Mirpur-2, Dhaka
                    </span>
                  </div>
                  <div className={styles.infoLine}>
                    <span className={styles.infoLabel}>Registered Office:</span>
                    <span className={styles.infoValue}>
                      House: 213/3, Road: West Agargaon,<br />
                      Sher-E-Bangla Nagar, Dhaka-1207
                    </span>
                  </div>
                  <div className={styles.infoLine}>
                    <span className={styles.infoLabel}>Hotlines:</span>
                    <span className={styles.infoValue}>
                      +8801728031322 (MD / Sales)<br />
                      +8801810369651 (Operations)<br />
                      +8801769913768 (General)
                    </span>
                  </div>
                  <div className={styles.infoLine}>
                    <span className={styles.infoLabel}>Emails:</span>
                    <span className={styles.infoValue}>
                      info@mhengineering.com<br />
                      mhengineering.bdl@gmail.com
                    </span>
                  </div>
                </div>
              </div>

              {/* Graphic Blueprint element */}
              <div className={styles.miniMapMock}>
                <div className={styles.mapGrid}>
                  <svg viewBox="0 0 300 150" fill="none" className={styles.gridSvg} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <rect width="300" height="150" fill="rgba(17, 24, 39, 0.5)" rx="6" stroke="rgba(243, 244, 246, 0.05)" />
                    <line x1="0" y1="37" x2="300" y2="37" stroke="rgba(243, 244, 246, 0.03)" />
                    <line x1="0" y1="75" x2="300" y2="75" stroke="rgba(243, 244, 246, 0.03)" />
                    <line x1="0" y1="112" x2="300" y2="112" stroke="rgba(243, 244, 246, 0.03)" />
                    <line x1="75" y1="0" x2="75" y2="150" stroke="rgba(243, 244, 246, 0.03)" />
                    <line x1="150" y1="0" x2="150" y2="150" stroke="rgba(243, 244, 246, 0.03)" />
                    <line x1="225" y1="0" x2="225" y2="150" stroke="rgba(243, 244, 246, 0.03)" />
                    
                    {/* Concentric waves */}
                    <circle cx="150" cy="75" r="40" stroke="rgba(249, 115, 22, 0.15)" strokeWidth="1.5" />
                    <circle cx="150" cy="75" r="20" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.5" />
                    
                    {/* Location Pin */}
                    <path d="M150 63 C144 63, 140 67, 140 73 C140 81, 150 91, 150 91 C150 91, 160 81, 160 73 C160 67, 156 63, 150 63 Z" fill="hsl(var(--primary))" />
                    <circle cx="150" cy="73" r="3" fill="#ffffff" />
                  </svg>
                  <span className={styles.mapLabel}>HQ Coordinate Visualizer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
