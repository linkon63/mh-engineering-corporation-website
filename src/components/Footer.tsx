"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaLinkedinIn, FaFacebookF, FaTwitter, FaInstagram, FaPhoneAlt, FaPaperPlane } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const [phone, setPhone] = useState("");
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim()) {
      setCallbackSubmitted(true);
      setPhone("");
      setTimeout(() => setCallbackSubmitted(false), 5000);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubmitted(true);
      setNewsletterEmail("");
      setTimeout(() => setNewsletterSubmitted(false), 5000);
    }
  };

  return (
    <footer className="bg-primary text-white border-t-4 border-secondary py-16 mt-auto">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Company Brief & Socials */}
          <div className="flex flex-col items-start gap-5">
            <Link href="/" className="flex items-center gap-3 z-10 text-white">
              <Image
                src="/images/brand/logo.jpeg"
                alt="MH Engineering Logo"
                width={40}
                height={40}
                className="rounded-full border border-white/10 shadow-md object-cover"
              />
              <span className="font-manrope font-extrabold text-xl tracking-tight text-white">
                MH Engineering
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-[280px]">
              {t("footer.briefText")}
            </p>
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                {t("footer.followUs")}
              </span>
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:bg-secondary hover:text-white flex items-center justify-center hover:-translate-y-0.5 transition-all text-sm"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:bg-secondary hover:text-white flex items-center justify-center hover:-translate-y-0.5 transition-all text-sm"
                  aria-label="Facebook"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:bg-secondary hover:text-white flex items-center justify-center hover:-translate-y-0.5 transition-all text-sm"
                  aria-label="Twitter"
                >
                  <FaTwitter />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:bg-secondary hover:text-white flex items-center justify-center hover:-translate-y-0.5 transition-all text-sm"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-base font-extrabold tracking-tight relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-secondary after:rounded">
              {t("footer.quickLinks")}
            </h3>
            <ul className="list-none flex flex-col gap-2.5">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  {t("navbar.home")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  {t("navbar.aboutUs")}
                </Link>
              </li>
              <li>
                <Link href="/about/team" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  {t("navbar.ourTeam")}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  {t("navbar.projects")}
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  {t("navbar.blog")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  {t("navbar.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions / Specialties */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white text-base font-extrabold tracking-tight relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-secondary after:rounded">
              {t("footer.solutions")}
            </h3>
            <ul className="list-none flex flex-col gap-2.5">
              <li>
                <Link href="/services/wtp" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  Water Treatment (WTP)
                </Link>
              </li>
              <li>
                <Link href="/services/etp" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  Effluent Treatment (ETP)
                </Link>
              </li>
              <li>
                <Link href="/services/stp" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  Sewage Treatment (STP)
                </Link>
              </li>
              <li>
                <Link href="/services/ro" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  Reverse Osmosis (RO)
                </Link>
              </li>
              <li>
                <Link href="/services/om" className="text-gray-400 hover:text-white text-sm transition-colors hover:pl-1.5 transition-all duration-200 block">
                  Operations & Maintenance (O&M)
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Up & Newsletter */}
          <div className="flex flex-col gap-6">
            
            {/* Follow Up (Request a Call Back) */}
            <div className="flex flex-col gap-3">
              <h3 className="text-white text-base font-extrabold tracking-tight relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[2px] after:bg-secondary after:rounded">
                {t("footer.requestCallback")}
              </h3>
              {callbackSubmitted ? (
                <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs px-3.5 py-2.5 rounded-xl">
                  {t("footer.callbackSuccessMsg")}
                </div>
              ) : (
                <form className="flex gap-2" onSubmit={handleCallbackSubmit}>
                  <div className="relative flex-grow">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                      <FaPhoneAlt />
                    </span>
                    <input
                      type="tel"
                      placeholder={t("footer.callbackPlaceholder")}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 focus:border-secondary rounded-xl text-xs text-white outline-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-secondary hover:bg-secondary-hover text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                  >
                    {t("footer.callbackSubmitBtn")}
                  </button>
                </form>
              )}
            </div>

            {/* Newsletter */}
            <div className="flex flex-col gap-3">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider">
                {t("footer.newsletter")}
              </h4>
              <p className="text-gray-400 text-xs leading-relaxed">
                {t("footer.newsletterDesc")}
              </p>
              {newsletterSubmitted ? (
                <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs px-3.5 py-2.5 rounded-xl">
                  Subscribed successfully! Thank you.
                </div>
              ) : (
                <form className="flex gap-2" onSubmit={handleNewsletterSubmit}>
                  <div className="relative flex-grow">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                      <FaPaperPlane />
                    </span>
                    <input
                      type="email"
                      placeholder="Your email address"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white/5 border border-white/10 focus:border-secondary rounded-xl text-xs text-white outline-none"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                  >
                    {t("footer.subscribe")}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-white/10 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p className="text-gray-500">
            &copy; {currentYear} {t("footer.copyright")}
          </p>
          <div className="flex gap-4">
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}



