"use client";

import React, { useState, useEffect } from "react";

export default function WhatsAppWidget() {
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

  const mdNumber = "8801728031322";
  const message = encodeURIComponent(
    lang === "en"
      ? "Hello MH Engineering Corporation, I would like to inquire about your engineering solutions."
      : "হ্যালো এমএইচ ইঞ্জিনিয়ারিং কর্পোরেশন, আমি আপনাদের ইঞ্জিনিয়ারিং সলিউশন সম্পর্কে জানতে চাচ্ছি।"
  );

  const whatsappUrl = `https://wa.me/${mdNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 bg-[#25d366] text-white rounded-full px-5 py-3.5 flex items-center gap-2 shadow-xl shadow-[#25d366]/30 hover:shadow-2xl hover:shadow-[#25d366]/50 hover:-translate-y-1 hover:scale-105 transition-all duration-300 z-50 cursor-pointer font-manrope text-sm font-bold"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="text-lg">💬</span>
      <span className="whitespace-nowrap">
        {lang === "en" ? "Chat on WhatsApp" : "হোয়াটসঅ্যাপে চ্যাট করুন"}
      </span>
    </a>
  );
}

