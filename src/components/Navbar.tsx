"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { FiSearch, FiChevronDown, FiGlobe } from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaMapMarkerAlt,
  FaEnvelope,
  FaWhatsapp,
  FaPhoneAlt
} from "react-icons/fa";

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const pathname = usePathname();
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearch(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setMobileDropdown(null);
    }
  };

  const handleLangToggle = () => {
    const nextLang = lang === "en" ? "bn" : "en";
    setLang(nextLang);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setShowSearch(false);
      setIsOpen(false);
    }
  };

  const toggleMobileDropdown = (menu: string) => {
    setMobileDropdown(mobileDropdown === menu ? null : menu);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      
      {/* 1. Top Navbar Header Bar */}
      <div className="bg-primary text-white border-b border-white/5 py-2 text-xs font-medium z-50">
        <div className="w-full px-4 md:px-8 lg:px-12 flex justify-between items-center">
          
          {/* Top Bar Left: Map Location & Email */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 group cursor-pointer" title="South Pirerbag, Mirpur-2, Dhaka">
              <FaMapMarkerAlt className="text-secondary text-sm group-hover:scale-115 transition-transform" />
              <span className="text-white/85 hover:text-white transition-colors truncate max-w-[180px] sm:max-w-none">
                Mirpur-2, Dhaka, Bangladesh
              </span>
            </div>
            <a href="mailto:info@mhengineering.com" className="flex items-center gap-2 group">
              <FaEnvelope className="text-secondary text-sm group-hover:scale-115 transition-transform" />
              <span className="text-white/85 hover:text-white transition-colors">
                info@mhengineering.com
              </span>
            </a>
          </div>

          {/* Top Bar Right: Social Icons & Language Switcher */}
          <div className="flex items-center gap-5">
            {/* Social Rows */}
            <div className="flex items-center gap-3 border-r border-white/15 pr-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors text-xs"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors text-xs"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors text-xs"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors text-xs"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>

            {/* Language Switch */}
            <button
              className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full text-[10px] font-extrabold cursor-pointer flex items-center gap-1 transition-all text-white border border-white/10"
              onClick={handleLangToggle}
              aria-label="Toggle language"
            >
              <FiGlobe size={11} /> <span>{lang === "en" ? "ENGLISH" : "বাংলা"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Navbar Bar */}
      <div
        className={`bg-white border-b border-gray-200/80 transition-all duration-300 relative ${
          scrolled ? "py-3 shadow-md" : "py-5"
        }`}
      >
        <div className="w-full px-4 md:px-8 lg:px-12 flex justify-between items-center">
          
          {/* Logo with Brand Text (Big Logo) */}
          <Link href="/" className="flex items-center gap-4 group z-50" onClick={() => setIsOpen(false)}>
            <div className="rounded-xl overflow-hidden w-14 h-14 border border-gray-200/80 flex items-center justify-center shadow-md bg-white transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/brand/logo.jpeg"
                alt="MH Engineering Logo"
                width={56}
                height={56}
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-manrope text-xl font-black tracking-tight text-primary leading-none">
                MH ENGINEERING
              </span>
              <span className="font-manrope text-[11px] font-extrabold tracking-widest text-secondary leading-none mt-1">
                CORPORATION
              </span>
              <span className="hidden sm:inline-block text-[9px] text-gray-400 font-bold tracking-normal mt-1 leading-none uppercase">
                Water & Wastewater Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Link List */}
          <nav className="hidden lg:flex items-center gap-7">
            <Link
              href="/"
              className={`text-[14px] font-extrabold transition-colors py-2 ${
                pathname === "/" ? "text-primary border-b-2 border-secondary" : "text-gray-700 hover:text-primary"
              }`}
            >
              {t("navbar.home")}
            </Link>

            {/* GRAND MEGAMENU (Ecommerce Style) */}
            <div className="relative group/megamenu py-2">
              <button
                className={`text-[14px] font-extrabold transition-colors flex items-center gap-1 cursor-pointer py-2 ${
                  pathname.startsWith("/services") || pathname.startsWith("/products")
                    ? "text-primary border-b-2 border-secondary"
                    : "text-gray-700 hover:text-primary"
                }`}
              >
                Solutions & Catalog <FiChevronDown className="transition-transform duration-200 group-hover/megamenu:rotate-180" />
              </button>
              
              {/* Full-width Megamenu Container */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-white border-t border-gray-200 shadow-2xl w-[900px] xl:w-[1000px] opacity-0 invisible group-hover/megamenu:opacity-100 group-hover/megamenu:visible group-hover/megamenu:translate-y-0 transition-all duration-300 z-50 rounded-2xl overflow-hidden p-8">
                <div className="grid grid-cols-4 gap-8">
                  
                  {/* Column 1: Featured Image Block */}
                  <div className="relative rounded-2xl overflow-hidden bg-primary/95 text-white p-6 flex flex-col justify-between h-[280px]">
                    <div className="absolute inset-0 opacity-20">
                      <Image
                        src="/images/products/product3.jpeg"
                        alt="Featured ETP"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="z-10">
                      <span className="bg-secondary text-white text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                        Compliance
                      </span>
                      <h4 className="text-base font-extrabold mt-4 leading-tight text-white">
                        DoE Standard Environmental Audits
                      </h4>
                      <p className="text-[11px] text-white/75 mt-2 leading-relaxed">
                        Feasibility testing and laboratory plant designs for export-oriented factories.
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="bg-white text-primary text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-secondary hover:text-white transition-all text-center block z-10"
                    >
                      Book Site Consult
                    </Link>
                  </div>

                  {/* Column 2: Water Treatment Plants */}
                  <div className="flex flex-col gap-3">
                    <h5 className="text-xs font-bold text-primary border-b border-gray-100 pb-2 uppercase tracking-wider">
                      Water Plants (WTP)
                    </h5>
                    <div className="flex flex-col gap-1.5">
                      <Link href="/services/wtp" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Water Treatment Plants
                      </Link>
                      <Link href="/services/ro" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Reverse Osmosis (RO)
                      </Link>
                      <Link href="/services/dm" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Demineralization (DM)
                      </Link>
                      <Link href="/services/water-softener" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Industrial Water Softener
                      </Link>
                      <Link href="/services/desalination" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Seawater Desalination
                      </Link>
                    </div>
                  </div>

                  {/* Column 3: Wastewater Treatment */}
                  <div className="flex flex-col gap-3">
                    <h5 className="text-xs font-bold text-primary border-b border-gray-100 pb-2 uppercase tracking-wider">
                      Wastewater (ETP/STP)
                    </h5>
                    <div className="flex flex-col gap-1.5">
                      <Link href="/services/etp" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Effluent Treatment (ETP)
                      </Link>
                      <Link href="/services/stp" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Sewage Treatment (STP)
                      </Link>
                      <Link href="/services/om" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Operations & Maintenance
                      </Link>
                      <Link href="/services/irp" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Iron Removal Plants (IRP)
                      </Link>
                    </div>
                  </div>

                  {/* Column 4: Product Catalog categories */}
                  <div className="flex flex-col gap-3">
                    <h5 className="text-xs font-bold text-primary border-b border-gray-100 pb-2 uppercase tracking-wider">
                      Equipment Catalog
                    </h5>
                    <div className="flex flex-col gap-1.5">
                      <Link href="/products?category=Blower%20%26%20Diffuser" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Aeration Blowers & Diffusers
                      </Link>
                      <Link href="/products?category=RO%20%26%20UF%20Membrane" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Membranes & Vessels
                      </Link>
                      <Link href="/products?category=Flow%20Meter" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Flow Meters & SCADA
                      </Link>
                      <Link href="/products?category=Industrial%20Pump" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Centrifugal Pumps
                      </Link>
                      <Link href="/products?category=Accessories" className="text-[13px] text-gray-500 hover:text-secondary hover:font-bold transition-all">
                        Sludge Dewatering Presses
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <Link
              href="/about"
              className={`text-[14px] font-extrabold transition-colors py-2 ${
                pathname.startsWith("/about") && !pathname.endsWith("/team") ? "text-primary border-b-2 border-secondary" : "text-gray-700 hover:text-primary"
              }`}
            >
              {t("navbar.aboutUs")}
            </Link>

            <Link
              href="/about/team"
              className={`text-[14px] font-extrabold transition-colors py-2 ${
                pathname === "/about/team" ? "text-primary border-b-2 border-secondary" : "text-gray-700 hover:text-primary"
              }`}
            >
              {t("navbar.ourTeam")}
            </Link>

            <Link
              href="/projects"
              className={`text-[14px] font-extrabold transition-colors py-2 ${
                pathname === "/projects" ? "text-primary border-b-2 border-secondary" : "text-gray-700 hover:text-primary"
              }`}
            >
              {t("navbar.projects")}
            </Link>

            <Link
              href="/blog"
              className={`text-[14px] font-extrabold transition-colors py-2 ${
                pathname.startsWith("/blog") ? "text-primary border-b-2 border-secondary" : "text-gray-700 hover:text-primary"
              }`}
            >
              {t("navbar.blog")}
            </Link>

            <Link
              href="/contact"
              className={`text-[14px] font-extrabold transition-colors py-2 ${
                pathname === "/contact" ? "text-primary border-b-2 border-secondary" : "text-gray-700 hover:text-primary"
              }`}
            >
              {t("navbar.contact")}
            </Link>
          </nav>

          {/* Right Utilities (WhatsApp & Search) */}
          <div className="flex items-center gap-4">
            
            {/* Search Widget */}
            <div className="relative" ref={searchRef}>
              <button
                className="bg-transparent border-none text-base cursor-pointer p-2.5 rounded-full hover:bg-slate-100 flex items-center justify-center transition-colors text-gray-700"
                onClick={() => setShowSearch(!showSearch)}
                aria-label="Toggle search bar"
              >
                <FiSearch size={18} />
              </button>
              {showSearch && (
                <form
                  className="absolute top-full right-0 mt-3 bg-white border border-gray-200 rounded-lg p-2.5 shadow-xl flex gap-2 z-50 w-[300px]"
                  onSubmit={handleSearchSubmit}
                >
                  <input
                    type="text"
                    placeholder={t("navbar.searchPlaceholder")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-grow px-3 py-1.5 border border-gray-200 rounded-md text-[13px] outline-none focus:border-primary bg-slate-50"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="bg-primary text-white border-none px-3.5 py-1.5 rounded-md text-[13px] font-semibold cursor-pointer hover:bg-primary-hover transition-colors"
                  >
                    {t("navbar.searchBtn")}
                  </button>
                </form>
              )}
            </div>

            {/* Direct WhatsApp Callout Button */}
            <a
              href="https://wa.me/8801728031322"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white hover:bg-[#20ba5a] hover:text-white transition-all font-extrabold text-xs shadow shadow-[#25D366]/10 group"
            >
              <FaWhatsapp className="text-base group-hover:animate-bounce" />
              <span>+880 1728-031322</span>
            </a>

            {/* Mobile Hamburger Trigger */}
            <button
              className="flex lg:hidden flex-col justify-between w-6 h-[17px] bg-transparent border-none cursor-pointer p-0 z-50"
              onClick={toggleMenu}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isOpen}
            >
              <span className={`w-full h-[2px] bg-gray-800 transition-all duration-300 origin-center ${isOpen ? "transform translateY-[7.5px] rotate-[45deg]" : ""}`}></span>
              <span className={`w-full h-[2px] bg-gray-800 transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}></span>
              <span className={`w-full h-[2px] bg-gray-800 transition-all duration-300 origin-center ${isOpen ? "transform translateY-[-7.5px] rotate-[-45deg]" : ""}`}></span>
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`fixed top-0 bottom-0 w-full h-screen bg-white pt-[140px] px-6 pb-8 block overflow-y-auto transition-[right] duration-300 z-40 lg:hidden ${
            isOpen ? "right-0" : "right-[-100%]"
          }`}
        >
          <div className="flex flex-col gap-4">
            
            {/* Search inside Mobile Menu */}
            <form className="flex border border-gray-200 rounded-full overflow-hidden bg-slate-50" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder={t("navbar.searchPlaceholder")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-grow border-none bg-transparent py-2.5 px-4 text-sm outline-none font-manrope"
              />
              <button type="submit" className="bg-transparent border-none px-4 cursor-pointer text-sm">
                🔍
              </button>
            </form>

            <Link href="/" className={`text-base font-bold text-gray-800 py-2.5 border-b border-gray-100 block ${pathname === "/" ? "text-primary" : ""}`} onClick={toggleMenu}>
              {t("navbar.home")}
            </Link>

            {/* Mobile Solutions */}
            <div className="border-b border-gray-100 pb-2">
              <button
                className="w-full text-left bg-transparent border-none text-base font-bold text-gray-800 py-2.5 flex justify-between items-center cursor-pointer font-manrope"
                onClick={() => toggleMobileDropdown("services")}
              >
                <span>{t("navbar.services")}</span>
                <span className="text-[10px]">{mobileDropdown === "services" ? "▲" : "▼"}</span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 flex flex-col pl-4 ${mobileDropdown === "services" ? "max-h-[500px] mt-1 gap-1" : "max-h-0"}`}>
                <Link href="/services/wtp" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Water Treatment (WTP)</Link>
                <Link href="/services/etp" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Effluent Treatment (ETP)</Link>
                <Link href="/services/stp" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Sewage Treatment (STP)</Link>
                <Link href="/services/ro" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Reverse Osmosis (RO)</Link>
                <Link href="/services/dm" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Demineralization (DM)</Link>
                <Link href="/services/water-softener" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Water Softener</Link>
                <Link href="/services/irp" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Iron Removal Plants</Link>
                <Link href="/services/om" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Operations & Maintenance</Link>
                <Link href="/services" className="text-sm font-bold text-secondary py-1.5" onClick={toggleMenu}>All Solutions Overview →</Link>
              </div>
            </div>

            {/* Mobile Products */}
            <div className="border-b border-gray-100 pb-2">
              <button
                className="w-full text-left bg-transparent border-none text-base font-bold text-gray-800 py-2.5 flex justify-between items-center cursor-pointer font-manrope"
                onClick={() => toggleMobileDropdown("products")}
              >
                <span>{t("navbar.products")}</span>
                <span className="text-[10px]">{mobileDropdown === "products" ? "▲" : "▼"}</span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 flex flex-col pl-4 ${mobileDropdown === "products" ? "max-h-[500px] mt-1 gap-1" : "max-h-0"}`}>
                <Link href="/products?category=Blower%20%26%20Diffuser" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Aeration Blowers</Link>
                <Link href="/products?category=RO%20%26%20UF%20Membrane" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Membranes & Vessels</Link>
                <Link href="/products?category=Flow%20Meter" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Flow Meters</Link>
                <Link href="/products?category=Industrial%20Pump" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Industrial Pumps</Link>
                <Link href="/products?category=Accessories" className="text-sm font-medium text-gray-500 py-1.5" onClick={toggleMenu}>Filter Presses</Link>
                <Link href="/products" className="text-sm font-bold text-secondary py-1.5" onClick={toggleMenu}>All Products Catalog →</Link>
              </div>
            </div>

            <Link href="/about" className={`text-base font-bold text-gray-800 py-2.5 border-b border-gray-100 block ${pathname.startsWith("/about") && !pathname.endsWith("/team") ? "text-primary" : ""}`} onClick={toggleMenu}>
              {t("navbar.aboutUs")}
            </Link>

            <Link href="/about/team" className={`text-base font-bold text-gray-800 py-2.5 border-b border-gray-100 block ${pathname === "/about/team" ? "text-primary" : ""}`} onClick={toggleMenu}>
              {t("navbar.ourTeam")}
            </Link>

            <Link href="/projects" className={`text-base font-bold text-gray-800 py-2.5 border-b border-gray-100 block ${pathname === "/projects" ? "text-primary" : ""}`} onClick={toggleMenu}>
              {t("navbar.projects")}
            </Link>

            <Link href="/blog" className={`text-base font-bold text-gray-800 py-2.5 border-b border-gray-100 block ${pathname.startsWith("/blog") ? "text-primary" : ""}`} onClick={toggleMenu}>
              {t("navbar.blog")}
            </Link>

            <Link href="/contact" className={`text-base font-bold text-gray-800 py-2.5 border-b border-gray-100 block ${pathname === "/contact" ? "text-primary" : ""}`} onClick={toggleMenu}>
              {t("navbar.contact")}
            </Link>

            {/* Language Toggle in Mobile */}
            <button
              className="w-full text-left bg-slate-50 border border-gray-200/80 px-4 py-3 rounded-xl text-sm font-bold text-gray-700 cursor-pointer flex items-center justify-between"
              onClick={handleLangToggle}
            >
              <span>🌐 Language / ভাষা</span>
              <strong className="text-primary">{lang === "en" ? "English" : "বাংলা"}</strong>
            </button>

            {/* Call Direct Mobile Trigger */}
            <a
              href="tel:+8801728031322"
              className="bg-primary text-white text-sm font-bold py-3.5 rounded-xl text-center block mt-3 flex items-center justify-center gap-2 shadow"
            >
              <FaPhoneAlt /> Call Technical Director
            </a>
          </div>
        </div>

      </div>
    </header>
  );
}
