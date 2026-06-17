"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

const categories = [
  "All",
  "Blower & Diffuser",
  "RO & UF Membrane",
  "Flow Meter",
  "Industrial Pump",
  "Industrial Motor",
  "Water Treatment Chemicals & Media",
  "Accessories",
];

const translations = {
  en: {
    title: "Industrial Product Catalog",
    subtitle: "WORLD-CLASS ENGINEERING EQUIPMENT",
    desc: "MH Engineering Corporation imports and supplies premium grade industrial equipment, pumps, aeration blowers, membranes, flow meters, and treatment media.",
    searchPlaceholder: "Search products by name or specification...",
    noResults: "No products found matching your criteria.",
    specsLabel: "Specifications:",
    detailsBtn: "View Product Specifications &rarr;",
    categoriesLabel: "Filter by Category:",
  },
  bn: {
    title: "ইন্ডাস্ট্রিয়াল প্রোডাক্ট ক্যাটালগ",
    subtitle: "বিশ্বমানের ইঞ্জিনিয়ারিং ইকুইপমেন্ট",
    desc: "এমএইচ ইঞ্জিনিয়ারিং কর্পোরেশন বিশ্বমানের ইন্ডাস্ট্রিয়াল পাম্প, ব্লোয়ার, আরও মেমব্রেন, ফ্লো মিটার এবং ট্রিটমেন্ট কেমিক্যাল আমদানি ও সরবরাহ করে।",
    searchPlaceholder: "নাম বা স্পেসিফিকেশন দিয়ে প্রোডাক্ট খুঁজুন...",
    noResults: "আপনার অনুসন্ধানের সাথে মিলতি কোনো প্রোডাক্ট পাওয়া যায়নি।",
    specsLabel: "বৈশিষ্ট্যসমূহ:",
    detailsBtn: "বিস্তারিত স্পেসিফিকেশন ও ইনকোয়ারি &rarr;",
    categoriesLabel: "ক্যাটাগরি অনুযায়ী ফিল্টার করুন:",
  },
};

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [lang, setLang] = useState<"en" | "bn">("en");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Sync language toggling
  useEffect(() => {
    const checkLang = () => {
      const saved = localStorage.getItem("mh-lang") || "en";
      setLang(saved as "en" | "bn");
    };
    checkLang();
    window.addEventListener("languageChange", checkLang);
    return () => window.removeEventListener("languageChange", checkLang);
  }, []);

  // Sync search and category from query params
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const searchParam = searchParams.get("search");

    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory("All");
    }

    if (searchParam) {
      setSearchQuery(searchParam);
    } else {
      setSearchQuery("");
    }
  }, [searchParams]);

  const handleCategorySelect = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    router.push(`/products?${params.toString()}`);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);

    const params = new URLSearchParams(searchParams.toString());
    if (val.trim() === "") {
      params.delete("search");
    } else {
      params.set("search", val);
    }
    router.push(`/products?${params.toString()}`);
  };

  // Filter logic
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.features.some((feat) =>
        feat.toLowerCase().includes(searchQuery.toLowerCase())
      );

    return matchesCategory && matchesSearch;
  });

  const t = translations[lang];

  return (
    <div className="bg-white w-full">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-primary to-primary-hover text-white py-16 text-center">
        <div className="container">
          <span className="inline-block text-[13px] font-bold tracking-widest text-secondary uppercase mb-2">
            {t.subtitle}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t.title}
          </h1>
          <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-[800px] mx-auto">
            {t.desc}
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container">
          <div className="flex flex-col gap-6">
            {/* Search Input */}
            <div className="relative max-w-[600px] w-full">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg text-gray-400">🔍</span>
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full py-3.5 pl-12 pr-5 border border-gray-200 rounded-full text-sm text-gray-800 outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
              />
            </div>

            {/* Category tabs */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold text-primary uppercase tracking-wider">{t.categoriesLabel}</span>
              <div className="flex flex-wrap gap-2.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`bg-transparent border border-gray-200 px-5 py-2 rounded-full text-sm font-semibold text-gray-500 hover:bg-slate-50 hover:text-primary transition-all cursor-pointer ${
                      selectedCategory === cat ? "bg-primary text-white border-primary hover:bg-primary-hover hover:text-white" : ""
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-24 bg-slate-50 min-h-[400px]">
        <div className="container">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-200/80">
              <span className="text-5xl block mb-5">📦</span>
              <p className="text-base text-gray-500 font-bold">{t.noResults}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                >
                  <div className="relative h-[240px] w-full bg-white border-b border-gray-200/60">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-wider z-10">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <h2 className="text-lg font-bold text-primary mb-3 leading-snug">{product.name}</h2>
                    <p className="text-sm text-gray-500 leading-relaxed mb-5">{product.description}</p>
                    
                    <span className="text-xs font-bold text-primary uppercase tracking-wider mb-2">{t.specsLabel}</span>
                    <ul className="list-none flex flex-col gap-1.5 mb-8 flex-grow">
                      {product.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} className="text-xs text-gray-500 leading-relaxed relative pl-4">
                          <span className="absolute left-0 text-secondary font-bold">•</span> {feat}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/products/${product.id}`}
                      className="text-[13px] font-bold text-secondary hover:underline hover:translate-x-1 transition-all mt-auto self-start"
                    >
                      <span dangerouslySetInnerHTML={{ __html: t.detailsBtn }} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="py-32 text-center text-primary font-bold">Loading product catalog...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
