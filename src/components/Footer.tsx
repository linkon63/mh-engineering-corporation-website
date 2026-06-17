"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} container`}>
        <div className={styles.grid}>
          {/* Company Brief */}
          <div className={styles.columnBrief}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/images/brand/logo.jpeg"
                alt="MH Engineering Logo"
                width={36}
                height={36}
                className={styles.logoImage}
                style={{ borderRadius: "50%" }}
              />
              <span className={styles.logoText}>MH Engineering</span>
            </Link>
            <p className={styles.briefText}>
              Pioneering infrastructure, industrial development, and precision mechanical solutions. We build the future with structural integrity.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                LN
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                TW
              </a>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                FB
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                IG
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.column}>
            <h3 className={styles.heading}>Quick Links</h3>
            <ul className={styles.linksList}>
              <li>
                <Link href="/" className={styles.link}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={styles.link}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.link}>
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className={styles.link}>
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className={styles.column}>
            <h3 className={styles.heading}>Services</h3>
            <ul className={styles.linksList}>
              <li>
                <a href="#" className={styles.link}>
                  Civil Infrastructure
                </a>
              </li>
              <li>
                <a href="#" className={styles.link}>
                  Structural Engineering
                </a>
              </li>
              <li>
                <a href="#" className={styles.link}>
                  Mechanical Engineering
                </a>
              </li>
              <li>
                <a href="#" className={styles.link}>
                  Electrical & Power
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className={styles.columnNewsletter}>
            <h3 className={styles.heading}>Newsletter</h3>
            <p className={styles.newsletterText}>
              Subscribe to receive updates on our latest projects and industrial innovations.
            </p>
            <form
              className={styles.newsletterForm}
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your email address"
                className={styles.input}
                required
                aria-label="Email address for newsletter"
              />
              <button type="submit" className={styles.submitBtn}>
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {currentYear} MH Engineering Corporation. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>
              Privacy Policy
            </a>
            <a href="#" className={styles.bottomLink}>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
