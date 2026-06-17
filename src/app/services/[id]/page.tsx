"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";

const translations = {
  en: {
    specsTitle: "Technical Specifications & Features",
    benefitsTitle: "Operational & Compliance Benefits",
    testimonialsTitle: "What Our Clients Say",
    formTitle: "Request Technical Design & Quotation",
    formSubtitle: "Provide your water analysis or plant capacity requirements to receive a customized schematic blueprint.",
    nameLabel: "Full Name",
    emailLabel: "Business Email",
    phoneLabel: "Phone Number",
    companyLabel: "Company / Factory Name",
    capacityLabel: "Estimated Plant Capacity (e.g. 50 m3/hr)",
    messageLabel: "Describe your project parameters (water source, target parameters, space constraints)",
    submitBtn: "Request Technical Design",
    successMsg: "Thank you! Our engineering team will review your specifications and contact you within 24 hours.",
    notFound: "Solution Not Found",
    backBtn: "Back to Solutions",
  },
  bn: {
    specsTitle: "কারিগরি স্পেসিফিকেশন ও বৈশিষ্ট্য",
    benefitsTitle: "পরিচালন এবং কমপ্লায়েন্স সুবিধাসমূহ",
    testimonialsTitle: "গ্রাহকদের মতামত",
    formTitle: "কারিগরি ডিজাইন এবং কোটেশনের জন্য অনুরোধ",
    formSubtitle: "আপনার ওয়াটার এনালাইসিস রিপোর্ট অথবা প্ল্যান্টের ধারণক্ষমতা উল্লেখ করে কাস্টম ব্লুপ্রিন্ট সংগ্রহ করুন।",
    nameLabel: "পূর্ণ নাম",
    emailLabel: "ব্যবসায়িক ইমেইল",
    phoneLabel: "ফোন নম্বর",
    companyLabel: "কোম্পানি / ফ্যাক্টরির নাম",
    capacityLabel: "আনুমানিক প্ল্যান্ট ধারণক্ষমতা (যেমন: ৫০ m3/ঘণ্টা)",
    messageLabel: "আপনার প্রজেক্টের বিবরণ লিখুন (পানির উৎস, লক্ষ্যমাত্রা, স্থান সংকুলান)",
    submitBtn: "ডিজাইন এবং কোটেশনের অনুরোধ পাঠান",
    successMsg: "ধন্যবাদ! আমাদের টেকনিক্যাল টিম আপনার তথ্য পর্যালোচনা করে ২৪ ঘণ্টার মধ্যে যোগাযোগ করবে।",
    notFound: "সালিকশন পাওয়া যায়নি",
    backBtn: "সব সলিউশন দেখুন",
  },
};

export default function ServiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    capacity: "",
    message: "",
  });

  useEffect(() => {
    const checkLang = () => {
      const saved = localStorage.getItem("mh-lang") || "en";
      setLang(saved as "en" | "bn");
    };
    checkLang();
    window.addEventListener("languageChange", checkLang);
    return () => window.removeEventListener("languageChange", checkLang);
  }, []);

  const serviceId = params?.id as string;
  const service = services.find((s) => s.id === serviceId);

  if (!service) {
    const tNotFound = translations[lang];
    return (
      <div className="py-40 text-center bg-slate-50">
        <div className="container">
          <h1 className="text-2xl font-extrabold text-primary mb-8">{tNotFound.notFound}</h1>
          <Link href="/services" className="text-sm font-bold text-secondary underline">
            ← {tNotFound.backBtn}
          </Link>
        </div>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      capacity: "",
      message: "",
    });
  };

  const t = translations[lang];

  return (
    <div className="bg-white w-full">
      {/* Hero Header */}
      <section className="bg-primary text-white py-16 overflow-hidden border-b-4 border-secondary">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col items-start">
              <Link href="/services" className="inline-block text-[13px] font-bold text-secondary mb-6 uppercase tracking-wider hover:text-secondary-hover transition-colors">
                ← {t.backBtn}
              </Link>
              <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight text-white">{service.name}</h1>
              <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-[600px]">{service.shortDesc}</p>
            </div>
            <div className="relative h-[240px] md:h-[300px] w-full rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
              <Image
                src={service.image}
                alt={service.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Core Content */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-[1.8fr_1.2fr] gap-16 items-start">
            {/* Specs & Benefits */}
            <div className="flex flex-col">
              <h2 className="text-xl md:text-2xl font-extrabold text-primary mb-6 border-b border-gray-250 pb-2">{t.specsTitle}</h2>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-8">{service.description}</p>
              
              <ul className="list-none flex flex-col gap-3.5 mb-12 bg-slate-50 p-8 rounded-2xl border border-gray-200/80">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="text-sm text-gray-700 leading-relaxed flex gap-3">
                    <span className="text-secondary font-bold">✓</span> {feature}
                  </li>
                ))}
              </ul>

              <h2 className="text-xl md:text-2xl font-extrabold text-primary mb-6 border-b border-gray-250 pb-2">{t.benefitsTitle}</h2>
              <ul className="list-none flex flex-col gap-4.5 mb-12">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="text-sm text-gray-700 leading-relaxed flex items-start gap-3">
                    <span className="text-lg leading-none">🌿</span> {benefit}
                  </li>
                ))}
              </ul>

              {/* Testimonials */}
              {service.testimonials && service.testimonials.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-xl md:text-2xl font-extrabold text-primary mb-6 border-b border-gray-250 pb-2">{t.testimonialsTitle}</h2>
                  {service.testimonials.map((test, idx) => (
                    <div key={idx} className="bg-slate-50 border-l-4 border-primary p-8 rounded-r-2xl relative mb-6">
                      <span className="absolute top-2 left-4 text-7xl text-primary/5 font-serif leading-none">“</span>
                      <p className="text-sm md:text-base text-gray-700 font-medium italic mb-4 relative z-10">{test.quote}</p>
                      <div className="text-xs text-gray-500">
                        <strong>{test.author}</strong> — <span>{test.company}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sticky Inquiry Form Sidebar */}
            <div className="lg:sticky lg:top-24 w-full">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-xl shadow-primary/5">
                <h3 className="text-lg font-bold text-primary mb-2 leading-snug">{t.formTitle}</h3>
                <p className="text-[13px] text-gray-400 leading-relaxed mb-8">{t.formSubtitle}</p>

                {formSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center text-emerald-800">
                    <span className="inline-flex items-center justify-center w-12 h-12 bg-emerald-600 text-white text-xl rounded-full mb-4 font-bold">✓</span>
                    <p className="text-sm leading-relaxed font-semibold">{t.successMsg}</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-[11px] font-bold text-primary uppercase tracking-wider">
                        {t.nameLabel} *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm text-gray-800 outline-none focus:border-primary focus:bg-white transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="company" className="text-[11px] font-bold text-primary uppercase tracking-wider">
                        {t.companyLabel} *
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm text-gray-800 outline-none focus:border-primary focus:bg-white transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-[11px] font-bold text-primary uppercase tracking-wider">
                          {t.emailLabel} *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm text-gray-800 outline-none focus:border-primary focus:bg-white transition-all"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="phone" className="text-[11px] font-bold text-primary uppercase tracking-wider">
                          {t.phoneLabel} *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm text-gray-800 outline-none focus:border-primary focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="capacity" className="text-[11px] font-bold text-primary uppercase tracking-wider">
                        {t.capacityLabel}
                      </label>
                      <input
                        type="text"
                        id="capacity"
                        name="capacity"
                        value={formData.capacity}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm text-gray-800 outline-none focus:border-primary focus:bg-white transition-all"
                        placeholder="e.g. 100 m3/hr"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-[11px] font-bold text-primary uppercase tracking-wider">
                        {t.messageLabel}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg text-sm text-gray-800 outline-none focus:border-primary focus:bg-white transition-all"
                        rows={4}
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-secondary hover:bg-secondary-hover text-white border-none py-3 rounded-full text-[13px] font-bold cursor-pointer transition-all duration-300 text-center mt-2 shadow-lg shadow-secondary/15"
                    >
                      {t.submitBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

