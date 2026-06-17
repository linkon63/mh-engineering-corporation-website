"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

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
    <div className="bg-white text-gray-800 font-manrope min-h-screen py-16 px-4 md:px-8">
      {/* Intro Header */}
      <section className="bg-gradient-to-r from-primary to-primary-hover text-white py-16 text-center rounded-3xl max-w-6xl mx-auto px-6 mb-16 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <span className="inline-block text-[13px] font-bold tracking-widest text-secondary uppercase mb-3">
            {t("contact.subtitle")}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            {t("contact.title")}
          </h1>
          <div className="w-16 h-[3px] bg-secondary mx-auto mb-6 rounded"></div>
          <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-[700px] mx-auto">
            {t("contact.desc")}
          </p>
        </div>
      </section>

      {/* Main Form & Details Layout */}
      <section className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Column */}
          <div className="lg:col-span-7 bg-white border border-gray-200/80 p-8 md:p-10 rounded-3xl shadow-xl shadow-primary/5">
            {isSubmitted ? (
              <div className="text-center py-12 flex flex-col items-center gap-5">
                <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg shadow-emerald-600/25">
                  ✓
                </div>
                <h2 className="text-2xl font-extrabold text-primary">
                  {t("contact.successTitle")}
                </h2>
                <p className="text-sm text-gray-500 leading-relaxed max-w-[400px]">
                  {t("contact.successText")}
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-gray-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  {t("contact.resetBtn")}
                </button>
              </div>
            ) : (
              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <h2 className="text-xl font-extrabold text-primary border-b border-gray-100 pb-4">
                  {t("contact.formHeading")}
                </h2>
                
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("contact.nameLabel")}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("contact.namePlaceholder")}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("contact.emailLabel")}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t("contact.emailPlaceholder")}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="org" className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("contact.companyLabel")}
                  </label>
                  <input
                    type="text"
                    id="org"
                    name="org"
                    value={formData.org}
                    onChange={handleChange}
                    placeholder={t("contact.companyPlaceholder")}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("contact.serviceLabel")}
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope cursor-pointer"
                  >
                    <option value="Civil Infrastructure">{t("contact.servicesOptions.civil")}</option>
                    <option value="Structural Design">{t("contact.servicesOptions.structural")}</option>
                    <option value="Mechanical Systems">{t("contact.servicesOptions.mechanical")}</option>
                    <option value="Grid Power">{t("contact.servicesOptions.electrical")}</option>
                    <option value="Other">{t("contact.servicesOptions.other")}</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("contact.messageLabel")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t("contact.messagePlaceholder")}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope resize-none"
                    rows={5}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-secondary hover:bg-secondary-hover text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-secondary/10 hover:shadow-secondary/20 cursor-pointer text-center disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t("contact.submitting") : t("contact.submitBtn")}
                </button>
              </form>
            )}
          </div>

          {/* Corporate Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="bg-slate-50 border border-gray-200/50 p-8 rounded-3xl flex flex-col gap-6">
              <h2 className="text-xl font-extrabold text-primary border-b border-gray-200/60 pb-4">
                {t("contact.infoHeading")}
              </h2>
              
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1 pb-4 border-b border-gray-200/40 last:border-0 last:pb-0">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("contact.opOfficeLabel")}
                  </span>
                  <span className="text-sm text-gray-500 leading-relaxed font-semibold whitespace-pre-line">
                    {t("contact.opOfficeVal")}
                  </span>
                </div>
                
                <div className="flex flex-col gap-1 pb-4 border-b border-gray-200/40 last:border-0 last:pb-0">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("contact.regOfficeLabel")}
                  </span>
                  <span className="text-sm text-gray-500 leading-relaxed font-semibold whitespace-pre-line">
                    {t("contact.regOfficeVal")}
                  </span>
                </div>

                <div className="flex flex-col gap-1 pb-4 border-b border-gray-200/40 last:border-0 last:pb-0">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("contact.hotlinesLabel")}
                  </span>
                  <span className="text-sm text-gray-500 leading-relaxed font-semibold">
                    +8801728031322 (MD / Sales)<br />
                    +8801810369651 (Operations)<br />
                    +8801769913768 (General)
                  </span>
                </div>

                <div className="flex flex-col gap-1 pb-4 border-b border-gray-200/40 last:border-0 last:pb-0">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("contact.emailsLabel")}
                  </span>
                  <span className="text-sm text-gray-500 leading-relaxed font-semibold">
                    info@mhengineering.com<br />
                    mhengineering.bdl@gmail.com
                  </span>
                </div>
              </div>
            </div>

            {/* Graphic Blueprint element */}
            <div className="bg-primary/95 text-white p-6 rounded-3xl border border-white/5 relative overflow-hidden h-[180px] flex flex-col justify-end">
              <div className="absolute inset-0 opacity-20">
                <svg viewBox="0 0 300 150" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect width="300" height="150" fill="none" />
                  <line x1="0" y1="37" x2="300" y2="37" stroke="rgba(243, 244, 246, 0.2)" />
                  <line x1="0" y1="75" x2="300" y2="75" stroke="rgba(243, 244, 246, 0.2)" />
                  <line x1="0" y1="112" x2="300" y2="112" stroke="rgba(243, 244, 246, 0.2)" />
                  <line x1="75" y1="0" x2="75" y2="150" stroke="rgba(243, 244, 246, 0.2)" />
                  <line x1="150" y1="0" x2="150" y2="150" stroke="rgba(243, 244, 246, 0.2)" />
                  <line x1="225" y1="0" x2="225" y2="150" stroke="rgba(243, 244, 246, 0.2)" />
                  
                  <circle cx="150" cy="75" r="40" stroke="rgba(255, 80, 97, 0.3)" strokeWidth="1.5" />
                  <circle cx="150" cy="75" r="20" stroke="rgba(255, 80, 97, 0.5)" strokeWidth="1.5" />
                  
                  <path d="M150 63 C144 63, 140 67, 140 73 C140 81, 150 91, 150 91 C150 91, 160 81, 160 73 C160 67, 156 63, 150 63 Z" fill="hsl(354, 100%, 66%)" />
                  <circle cx="150" cy="73" r="3" fill="#ffffff" />
                </svg>
              </div>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block mb-1 z-10">HQ COORDINATES</span>
              <p className="text-xs text-white/80 leading-relaxed max-w-[240px] z-10 font-bold">
                Dhaka Metropolitan Engineering Desk
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
