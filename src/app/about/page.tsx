"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface PillarValue {
  title: string;
  desc: string;
  icon: string;
}

interface Milestone {
  year: string;
  title: string;
  desc: string;
}

export default function About() {
  const { t } = useLanguage();

  const values = t("about.values") || [];
  const milestones = t("about.milestones") || [];

  return (
    <div className="bg-white text-gray-800 font-manrope min-h-screen">
      {/* Intro Header */}
      <section className="bg-gradient-to-r from-primary to-primary-hover text-white py-20 md:py-28 text-center relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <span className="inline-block text-[13px] font-bold tracking-widest text-secondary uppercase mb-3">
            {t("about.subtitle")}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6">
            {t("about.title")}
          </h1>
          <div className="w-20 h-[3px] bg-secondary mx-auto mb-8 rounded"></div>
          <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-[750px] mx-auto mb-4">
            {t("about.p1")}
          </p>
          <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-[750px] mx-auto">
            {t("about.p2")}
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-slate-50 border-y border-gray-200/55">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-white p-8 md:p-12 rounded-2xl border border-gray-200/80 hover:shadow-xl transition-all duration-300 hover:border-primary/20 flex flex-col gap-4">
              <h2 className="text-2xl font-extrabold text-primary">
                {t("about.mission")}
              </h2>
              <p className="text-sm md:text-base text-gray-500 leading-relaxed">
                {t("about.missionText")}
              </p>
            </div>
            <div className="bg-white p-8 md:p-12 rounded-2xl border border-gray-200/80 hover:shadow-xl transition-all duration-300 hover:border-primary/20 flex flex-col gap-4">
              <h2 className="text-2xl font-extrabold text-primary">
                {t("about.vision")}
              </h2>
              <p className="text-sm md:text-base text-gray-500 leading-relaxed">
                {t("about.visionText")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest block mb-2">
              {t("about.pillarsSubtitle")}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
              {t("about.pillarsTitle")}
            </h2>
            <div className="w-16 h-[3px] bg-secondary mx-auto mt-4 rounded"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val: PillarValue, i: number) => (
              <div key={i} className="p-8 bg-slate-50 rounded-2xl border border-gray-200/50 hover:bg-white hover:border-primary/20 hover:shadow-xl transition-all duration-300 group">
                <div className="text-4xl mb-6 bg-white w-14 h-14 rounded-xl flex items-center justify-center shadow-md border border-gray-100 group-hover:scale-110 transition-transform">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-primary mb-3">{val.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 bg-slate-50 border-t border-gray-200/50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 md:p-16 rounded-3xl border border-gray-200/80 shadow-xl shadow-primary/5 flex flex-col gap-8">
              <div className="w-full">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest block mb-2">
                  {t("about.mdSubtitle")}
                </span>
                <h2 className="text-3xl font-extrabold text-primary tracking-tight">
                  {t("about.mdTitle")}
                </h2>
                <div className="w-16 h-[3px] bg-secondary mt-4 rounded"></div>
                <p className="text-lg md:text-xl italic font-medium text-primary/80 border-l-4 border-secondary pl-6 py-2 my-8 leading-relaxed">
                  {t("about.mdQuote")}
                </p>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h3 className="text-xl font-extrabold text-primary">{t("about.mdName")}</h3>
                  <p className="text-sm font-bold text-secondary mb-4">{t("about.mdDesignation")}</p>
                  <ul className="list-none pl-0 flex flex-col gap-2.5 text-xs text-gray-500">
                    {(t("about.mdCredentials") || []).map((cred: string, index: number) => (
                      <li key={index} className="relative pl-4">
                        <span className="absolute left-0 text-secondary font-bold">•</span>
                        {cred}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Milestones Section */}
      <section className="py-24 bg-white border-t border-gray-200/50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest block mb-2">
              {t("about.timelineSubtitle")}
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-primary tracking-tight">
              {t("about.timelineTitle")}
            </h2>
            <div className="w-16 h-[3px] bg-secondary mx-auto mt-4 rounded"></div>
          </div>
          <div className="relative max-w-4xl mx-auto py-10 flex flex-col">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gray-200 -translate-x-1/2"></div>
            {milestones.map((ms: Milestone, i: number) => (
              <div
                key={i}
                className={`relative flex flex-col md:flex-row gap-8 mb-16 last:mb-0 w-full ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="absolute left-4 md:left-1/2 top-5 w-4 h-4 rounded-full bg-secondary border-4 border-white -translate-x-1/2 shadow z-10"></div>
                <div className="ml-10 md:ml-0 md:w-[calc(50%-2rem)] bg-slate-50 border border-gray-200/60 p-6 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300">
                  <span className="inline-block text-xs font-bold text-secondary mb-2 bg-secondary/10 px-3 py-1 rounded-md">
                    {ms.year}
                  </span>
                  <h3 className="text-base font-extrabold text-primary mb-2">{ms.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{ms.desc}</p>
                </div>
                <div className="hidden md:block md:w-[calc(50%-2rem)]"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
