"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";

const translations = {
  en: {
    title: "Engineering Solutions & Plants",
    subtitle: "OUR DOMAIN SPECIALTIES",
    description: "MH Engineering Corporation designs, builds, and maintains turnkey industrial water purification and environmental treatment systems throughout Bangladesh. Our solutions are certified for compliance, durability, and operating cost efficiency.",
    featuresTitle: "Key Technical Features",
    viewDetails: "View Technical Specifications →",
    consultationTitle: "Need a Customized Engineering Layout?",
    consultationText: "Our environmental engineers provide comprehensive laboratory tests, feasibility reports, and custom blueprints for your factory.",
    consultationBtn: "Book Free Site Consultation",
  },
  bn: {
    title: "ইঞ্জিনিয়ারিং সলিউশন ও প্ল্যান্টসমূহ",
    subtitle: "আমাদের দক্ষতার ক্ষেত্রসমূহ",
    description: "এমএইচ ইঞ্জিনিয়ারিং কর্পোরেশন বাংলাদেশে টার্নকি ওয়াটার পিউরিফিকেশন ও পরিবেশগত ট্রিটমেন্ট সিস্টেম ডিজাইন, নির্মাণ ও রক্ষণাবেক্ষণ করে। আমাদের প্রতিটি সলিউশন পরিবেশ অধিদপ্তরের অনুমোদন এবং পরিচালন খরচ সাশ্রয়ের নিশ্চয়তা দেয়।",
    featuresTitle: "মূল কারিগরি বৈশিষ্ট্যসমূহ",
    viewDetails: "বিস্তারিত স্পেসিফিকেশন দেখুন →",
    consultationTitle: "কাস্টমাইজড ইঞ্জিনিয়ারিং লেআউট প্রয়োজন?",
    consultationText: "আমাদের এনভায়রনমেন্টাল ইঞ্জিনিয়াররা আপনার ফ্যাক্টরির জন্য ল্যাব টেস্ট, ফিজিবিলিটি রিপোর্ট এবং স্কেমেটিক ব্লুপ্রিন্ট প্রদান করেন।",
    consultationBtn: "ফ্রি সাইট কনসালটেশন বুক করুন",
  },
};

export default function ServicesPage() {
  const [lang, setLang] = useState<"en" | "bn">("en");

  useEffect(() => {
    const checkLang = () => {
      const saved = localStorage.getItem("mh-lang") || "en";
      setLang(saved as "en" | "bn");
    };
    checkLang();
    window.addEventListener("languageChange", checkLang);
    return () => window.removeEventListener("languageChange", checkLang);
  }, []);

  const t = translations[lang];

  return (
    <div className="bg-white w-full">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-primary to-primary-hover text-white py-16 text-center">
        <div className="container">
          <span className="inline-block text-[13px] font-bold tracking-widest text-secondary uppercase mb-2">
            {t.subtitle}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t.title}
          </h1>
          <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-[800px] mx-auto">
            {t.description}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-slate-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc) => (
              <div
                key={svc.id}
                className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1.5 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="relative h-[220px] w-full">
                  <Image
                    src={svc.image}
                    alt={svc.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute -bottom-5 right-5 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-2xl z-10 border border-gray-200">
                    {svc.id === "wtp" && "💧"}
                    {svc.id === "etp" && "🌿"}
                    {svc.id === "stp" && "🏢"}
                    {svc.id === "ro" && "🌀"}
                    {svc.id === "dm" && "🧪"}
                    {svc.id === "irp" && "⚙️"}
                    {svc.id === "desalination" && "🌊"}
                    {svc.id === "water-softener" && "🍀"}
                    {svc.id === "om" && "🛠️"}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-lg font-bold text-primary mb-3 leading-snug">{svc.name}</h2>
                  <p className="text-sm text-gray-500 leading-relaxed mb-6">{svc.shortDesc}</p>

                  <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">
                    {t.featuresTitle}:
                  </div>
                  <ul className="list-none flex flex-col gap-1.5 mb-8 flex-grow">
                    {svc.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="text-xs text-gray-500 leading-relaxed relative pl-4">
                        <span className="absolute left-0 text-secondary font-bold">•</span> {feat}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/services/${svc.id}`}
                    className="text-[13px] font-bold text-secondary hover:underline hover:translate-x-1 transition-all mt-auto self-start"
                  >
                    {t.viewDetails}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Section */}
      <section className="py-24 bg-white">
        <div className="container flex justify-center">
          <div className="w-full max-w-[900px] bg-primary p-12 md:p-16 rounded-2xl text-center text-white shadow-xl shadow-primary/5">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4 text-white">{t.consultationTitle}</h2>
            <p className="text-sm md:text-base text-white/80 mb-8 max-w-[650px] mx-auto">
              {t.consultationText}
            </p>
            <Link
              href="/contact"
              className="bg-secondary hover:bg-secondary-hover text-white font-bold px-7 py-3 rounded-full hover:shadow-lg hover:shadow-secondary/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              {t.consultationBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

