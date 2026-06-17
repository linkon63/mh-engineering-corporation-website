"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// Hero Slider Data
const heroSlides = {
  en: [
    {
      subtitle: "ADVANCED WATER TREATMENT",
      title: "Industrial Water Treatment Plants (WTP)",
      desc: "Custom-built multimedia filtration, sand-media purification, and chemical dosing networks designed to feed your industrial process loops.",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1600",
      link: "/services/wtp",
      videoUrl: "https://www.youtube.com/embed/5m35eP1LwO0",
    },
    {
      subtitle: "ENVIRONMENTAL PROTECTION",
      title: "Biological Effluent Treatment Plants (ETP)",
      desc: "Ensure 100% Department of Environment (DoE) compliance with our high-efficiency activated sludge, MBBR, and chemical-biological ETP designs.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600",
      link: "/services/etp",
      videoUrl: "https://www.youtube.com/embed/5m35eP1LwO0",
    },
    {
      subtitle: "SMART COMMERCIAL SANITATION",
      title: "Sewage Treatment Plants (STP)",
      desc: "Compact, odorless, and whisper-quiet MBR sewage systems that recycle domestic wastewater into Grade-A green-building flush water.",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1600",
      link: "/services/stp",
      videoUrl: "https://www.youtube.com/embed/5m35eP1LwO0",
    },
  ],
  bn: [
    {
      subtitle: "উন্নত পানি পরিশোধন",
      title: "ইন্ডাস্ট্রিয়াল ওয়াটার ট্রিটমেন্ট প্ল্যান্ট (WTP)",
      desc: "আপনার শিল্প কারখানার প্রোডাকশন লাইনের জন্য কাস্টম-বিল্ট মাল্টিমিডিয়া ফিল্টার এবং প্রিসিশন ডলুশন ডোজার সলিউশন।",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1600",
      link: "/services/wtp",
      videoUrl: "https://www.youtube.com/embed/5m35eP1LwO0",
    },
    {
      subtitle: "পরিবেশ সংরক্ষণ",
      title: "বায়োলজিক্যাল এফ্লুয়েন্ট ট্রিটমেন্ট প্ল্যান্ট (ETP)",
      desc: "আমাদের উচ্চ কার্যক্ষমতাসম্পন্ন এক্টিভেটেড স্লাজ, MBBR এবং কেমিক্যাল-বায়োলজিক্যাল ETP ডিজাইন দ্বারা ১০০% পরিবেশ অধিদপ্তর (DoE) কমপ্লায়েন্স নিশ্চিত করুন।",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600",
      link: "/services/etp",
      videoUrl: "https://www.youtube.com/embed/5m35eP1LwO0",
    },
    {
      subtitle: "স্মার্ট স্যানিটেশন ব্যবস্থা",
      title: "সুয়ারেজ ট্রিটমেন্ট প্ল্যান্ট (STP)",
      desc: "কম্প্যাক্ট, গন্ধহীন এবং শান্ত MBR সুয়ারেজ সিস্টেম যা গার্হস্থ্য বর্জ্য পানিকে গ্রেড-এ ফ্লাশ ওয়াটারে রূপান্তর করে।",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1600",
      link: "/services/stp",
      videoUrl: "https://www.youtube.com/embed/5m35eP1LwO0",
    },
  ],
};

const homeTranslations = {
  en: {
    heroCtaMain: "Learn More",
    heroCtaSec: "▶ Watch Video",
    whySubtitle: "WHY CHOOSE MH ENGINEERING",
    whyTitle: "B2B Water Treatment Engineering Leaders",
    whyPoints: [
      {
        title: "DoE Regulatory Guarantee",
        desc: "We design ETP/STP systems that strictly achieve Bangladesh Department of Environment parameters (BOD < 30 ppm, COD < 150 ppm).",
        icon: "📜",
      },
      {
        title: "SCADA & PLC Automation",
        desc: "Integrated electrical desks, touchscreens, automatic backwash valves, and inline flow meters minimize operator errors.",
        icon: "⚙️",
      },
      {
        title: "Turnkey Project Delivery",
        desc: "From initial laboratory beaker tests and civil drawings to installing heavy pumps, media filling, and operator handovers.",
        icon: "🏗️",
      },
      {
        title: "24/7 Operations Support",
        desc: "Customizable annual Operation & Maintenance contracts. Fully managed onsite staffing, polymer supplies, and troubleshooting.",
        icon: "🛠️",
      },
      {
        title: "Energy-Efficient Designs",
        desc: "We integrate premium variable frequency drives (VFD) and energy-optimized pumps that slash monthly factory electricity bills by 30%.",
        icon: "⚡",
      },
    ],
    servicesSubtitle: "OUR CORE SOLUTIONS",
    servicesTitle: "9 Custom Water Engineering Plants",
    servicesCta: "Learn Technical Specs →",
    viewAllServices: "View All 9 Solutions",
    productsSubtitle: "INDUSTRIAL EQUIPMENT CATALOG",
    productsTitle: "High-Performance Machinery & Spares",
    productsCta: "View Specifications & Inquiry →",
    viewAllProducts: "View Full Products Catalog",
    faqSubtitle: "COMMON INQUIRIES",
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        q: "What is the typical completion timeline for an industrial ETP or WTP?",
        a: "Depending on the plant capacity (e.g. 50 m3/hr to 200 m3/hr) and biological technologies (Activated Sludge, MBBR, or MBR), project execution spans between 8 to 16 weeks. This includes architectural drawings, civil base designs, equipment shipment, media setup, and wet commissioning.",
      },
      {
        q: "How do you guarantee official Department of Environment (DoE) approvals?",
        a: "Our chemical and biological plants are designed to operate well below maximum limits (COD < 150 mg/L, BOD5 < 30 mg/L). We assist you in drafting environmental impact assessments, preparative paperwork, and conduct live lab trials during official audits.",
      },
      {
        q: "Do you supply imported spare parts and water treatment chemicals?",
        a: "Yes, we maintain a complete supply chain of high-grade imported products: SEKO dosing pumps, Trundean roots blowers, FRP pressure vessels, active filtration media (sand, anthracite, carbon), and ion-exchange resins.",
      },
      {
        q: "Can you retrofit/upgrade our existing failing ETP plant?",
        a: "Absolutely. We specialize in converting old, underperforming chemical ETPs into modern biological ETPs or MBR systems, increasing organic removal efficiency and reducing chemical costs by up to 80%.",
      },
    ],
    ctaTitle: "Fulfill Your Environmental Audits with Certainty",
    ctaDesc: "Contact our Managing Director's office to arrange a site feasibility audit and receive a customized ETP, WTP, or STP schematic design.",
    ctaBtn: "Connect with Our Technical Team",
  },
  bn: {
    heroCtaMain: "বিস্তারিত জানুন",
    heroCtaSec: "▶ ভিডিও দেখুন",
    whySubtitle: "কেন এমএইচ ইঞ্জিনিয়ারিং বেছে নিবেন",
    whyTitle: "পানি শোধন ও ইঞ্জিনিয়ারিং ক্ষেত্রে নেতৃস্থানীয়",
    whyPoints: [
      {
        title: "পরিবেশ অধিদপ্তরের কমপ্লায়েন্স",
        desc: "আমাদের নির্মিত প্রতিটি ETP/STP পরিবেশ অধিদপ্তরের মানদণ্ড (BOD < ৩০ ppm, COD < ১৫০ ppm) নিশ্চিত করতে সক্ষম।",
        icon: "📜",
      },
      {
        title: "SCADA ও PLC অটোমেশন",
        desc: "ইন্টিগ্রেটেড টাচস্ক্রিন কন্ট্রোল, অটো ব্যাকওয়াশ ভালভ এবং ইলেক্ট্রোম্যাগনেটিক ফ্লো মিটার দ্বারা মানুষের ভুল কমানো হয়।",
        icon: "⚙️",
      },
      {
        title: "টার্নকি প্রজেক্ট ডেলিভারি",
        desc: "ল্যাব টেস্ট ও সিভিল ড্রয়িং থেকে শুরু করে হাই-প্রেশার পাম্প ইনস্টলেশন, ফিল্টারিং মিডিয়া এবং ট্রেনিং পর্যন্ত সবকিছু।",
        icon: "🏗️",
      },
      {
        title: "২৪/৭ অপারেশনস ও সাপোর্ট",
        desc: "বার্ষিক অপারেশন এবং রক্ষণাবেক্ষণ চুক্তি, সাইটে দক্ষ অপারেটর নিয়োগ ও কেমিক্যাল সরবরাহের সুবিধা।",
        icon: "🛠️",
      },
      {
        title: "এনার্জি-সাশ্রয়ী ডিজাইন",
        desc: "আমরা উন্নত ভিএফডি (VFD) এবং শক্তি-সাশ্রয়ী ইন্ডাস্ট্রিয়াল পাম্প ব্যবহার করি যা ফ্যাক্টরির বিদ্যুৎ বিল ৩০% পর্যন্ত হ্রাস করে।",
        icon: "⚡",
      },
    ],
    servicesSubtitle: "আমাদের মূল সেবাসমূহ",
    servicesTitle: "৯টি কাস্টম ওয়াটার ইঞ্জিনিয়ারিং প্ল্যান্ট",
    servicesCta: "বিস্তারিত কারিগরি তথ্য →",
    viewAllServices: "সব ৯টি সমাধান দেখুন",
    productsSubtitle: "ইন্ডাস্ট্রিয়াল ইকুইপমেন্ট ক্যাটালগ",
    productsTitle: "উচ্চ ক্ষমতাসম্পন্ন যন্ত্রপাতি ও স্পেয়ার্স",
    productsCta: "স্পেসিফিকেশন ও ইনকোয়ারি →",
    viewAllProducts: "সম্পূর্ণ প্রোডাক্ট ক্যাটালগ দেখুন",
    faqSubtitle: "সাধারণ জিজ্ঞাসাসমূহ",
    faqTitle: "প্রায়শই জিজ্ঞাসিত প্রশ্নাবলী",
    faqs: [
      {
        q: "একটি ETP বা WTP প্রজেক্ট সম্পূর্ণ হতে কত সময় লাগে?",
        a: "প্ল্যান্টের ধারণক্ষমতা (যেমন: ৫০ থেকে ২০০ m3/ঘণ্টা) এবং প্রযুক্তির ওপর ভিত্তি করে ৮ থেকে ১৬ সপ্তাহ সময় লাগে। এর মধ্যে সিভিল ড্রয়িং, যন্ত্রপাতি সরবরাহ, মিডিয়া ফিলিং ও কমিশনিং অন্তর্ভুক্ত।",
      },
      {
        q: "পরিবেশ অধিদপ্তর (DoE) ক্লিয়ারেন্স পাওয়ার ক্ষেত্রে কীভাবে সাহায্য করেন?",
        a: "আমাদের ডিজাইন করা প্ল্যান্টগুলোতে COD এবং BOD মান সর্বোচ্চ অনুমোদিত সীমার অনেক নিচে থাকে। এছাড়াও পরিবেশগত ছাড়পত্র এবং অডিটের সময় প্রয়োজনীয় কাগজপত্র প্রস্তুত করতে আমরা সাহায্য করি।",
      },
      {
        q: "আপনারা কি আমদানিকৃত পার্টস ও ওয়াটার কেমিক্যাল সরবরাহ করেন?",
        a: "হ্যাঁ, আমরা বিশ্বমানের সেকো ডোজিং পাম্প, ট্রুন্ডিন রুটস ব্লোয়ার, এফআরপি ভেসেল, ফিল্টারিং মিডিয়া এবং আয়ন-এক্সচেঞ্জ রেজিন সরাসরি আমদানি ও সরবরাহ করি।",
      },
      {
        q: "আমাদের পুরাতন বা অচল ETP আপগ্রেড করা কি সম্ভব?",
        a: "হ্যাঁ, আমরা পুরাতন রাসায়নিক ETP-কে আধুনিক ও সাশ্রয়ী বায়োলজিক্যাল বা MBR সিস্টেমে রূপান্তর করি, যা আপনার কেমিক্যাল খরচ ৮০% পর্যন্ত হ্রাস করবে।",
      },
    ],
    ctaTitle: "আপনার ফ্যাক্টরির পরিবেশগত কমপ্লায়েন্স নিশ্চিত করুন",
    ctaDesc: "আমাদের ম্যানেজিং ডিরেক্টরের সাথে যোগাযোগ করে আপনার প্রজেক্টের ফিজিবিলিটি স্টাডি এবং কাস্টমাইজড স্কেমেটিক ডিজাইন বুঝে নিন।",
    ctaBtn: "আমাদের টেকনিক্যাল টিমের সাথে আলাপ করুন",
  },
};

const whyDetailsEn = [
  {
    title: "DoE Regulatory Guarantee",
    details: "Exporting garments and textile goods requires strict environmental audit reports. We design biological ETPs that reliably keep your effluents within standard limits: Biochemical Oxygen Demand (BOD) below 30 ppm, Chemical Oxygen Demand (COD) below 150 ppm, and Total Suspended Solids (TSS) below 50 ppm. We offer a full compliance guarantee and support you throughout laboratory checks and official DoE site audits."
  },
  {
    title: "SCADA & PLC Automation",
    details: "Operator error is the number one cause of water treatment plant failures. We build automated control systems with PLC microcontrollers and custom touchscreen interfaces. Features include automatic backwash schedules, automatic chemical dosing pumps, online dissolved oxygen meters, and inline flow rate sensors. It keeps your plant running optimally with minimal human intervention."
  },
  {
    title: "Turnkey Project Delivery",
    details: "From site analysis to structural design and final testing, we handle everything under one roof. Our civil engineers draft structural grids, our supply chain imports heavy-duty parts, and our field technicians install blowers, diffusers, sand media, and control panels. You receive a fully commissioned, certified plant ready for daily operation."
  },
  {
    title: "24/7 Operations Support",
    details: "We don't just build the plant and leave. We offer comprehensive Operation & Maintenance (O&M) packages where we supply dedicated onsite operators, chemical polymers, and active monitoring schedules. If any mechanical part encounters a failure, our emergency engineering team is available 24/7 to perform repairs."
  },
  {
    title: "Energy-Efficient Designs",
    details: "ETPs and STPs are notoriously power-hungry due to high-power aeration blowers and feed pumps. We design plants with variable frequency drives (VFDs) that adjust motor speeds dynamically based on load. Combined with low-resistance pipe configurations, we help reduce your monthly industrial electricity consumption by 30%."
  }
];

const whyDetailsBn = [
  {
    title: "পরিবেশ অধিদপ্তরের কমপ্লায়েন্স",
    details: "রপ্তানিমুখী পোশাক এবং টেক্সটাইল কারখানার জন্য কঠোর পরিবেশগত অডিট রিপোর্ট প্রয়োজন। আমরা এমন বায়োলজিক্যাল ETP ডিজাইন করি যা আপনার বর্জ্যকে স্ট্যান্ডার্ড সীমার মধ্যে রাখে: BOD < ৩০ ppm, COD < ১৫০ ppm এবং TSS < ৫০ ppm। আমরা সম্পূর্ণ কমপ্লায়েন্স গ্যারান্টি প্রদান করি এবং পরিবেশ অধিদপ্তরের অডিট ও ল্যাব টেস্টের সময় প্রয়োজনীয় কাগজপত্র ও পরীক্ষা নিরীক্ষায় প্রত্যক্ষ সহায়তা করি।"
  },
  {
    title: "SCADA ও PLC অটোমেশন",
    details: "অপেরেটরের ভুলই পানি শোধন কারখানার কার্যকারিতা নষ্ট হওয়ার প্রধান কারণ। আমরা পিএলসি (PLC) মাইক্রোকন্ট্রোলার এবং কাস্টম টাচস্ক্রিন ইন্টারফেস দ্বারা সম্পূর্ণ স্বয়ংক্রিয় নিয়ন্ত্রণ ব্যবস্থা তৈরি করি। এর মধ্যে অটোমেটিক ব্যাকওয়াশ, অটোমেটিক কেমিক্যাল ডোজিং এবং ফ্লো রেট সেন্সর অন্তর্ভুক্ত রয়েছে, যা মানুষের ভুল ও খরচ হ্রাস করে।"
  },
  {
    title: "টার্নকি প্রজেক্ট ডেলিভারি",
    details: "ফিজিবিলিটি এনালাইসিস থেকে শুরু করে স্ট্রাকচারাল ডিজাইন এবং চূড়ান্ত টেস্টিং পর্যন্ত সবকিছু আমরা এক ছাদের নিচে সমাধান করি। আমাদের সিভিল ইঞ্জিনিয়াররা স্ট্রাকচার ডিজাইন করেন, আমরা বিশ্বমানের পার্টস আমদানি করি এবং টেকনিশিয়ানরা ব্লোয়ার, ডিফিউজার, ভেসেল ও কন্ট্রোল প্যানেল ইনস্টল করেন। আপনি পান সম্পূর্ণ সচল একটি প্ল্যান্ট।"
  },
  {
    title: "২৪/৭ অপারেশনস ও সাপোর্ট",
    details: "আমরা কেবল প্ল্যান্ট তৈরি করেই থেমে যাই না। আমরা ব্যাপক বার্ষিক রক্ষণাবেক্ষণ (O&M) সেবা প্রদান করি যার মধ্যে ডেডিকেটেড অপারেটর নিয়োগ, কেমিক্যাল সরবরাহ এবং মনিটরিং অন্তর্ভুক্ত। যেকোনো যান্ত্রিক জটিলতায় আমাদের ইমার্জেন্সি টিম ২৪/৭ প্রস্তুত থাকে।"
  },
  {
    title: "এনার্জি-সাশ্রয়ী ডিজাইন",
    details: "ভারী এয়ারেশন ব্লোয়ার এবং ফিড পাম্পের কারণে ETP ও STP গুলোতে প্রচুর বিদ্যুৎ খরচ হয়। আমরা ভেরিয়েবল ফ্রিকোয়েন্সি ড্রাইভ (VFD) সংবলিত এনার্জি-অপ্টিমাইজড প্ল্যান্ট ডিজাইন করি যা মোটরের গতি স্বয়ংক্রিয়ভাবে নিয়ন্ত্রণ করে। এর ফলে ফ্যাক্টরির মাসিক বিদ্যুৎ বিল ৩০% পর্যন্ত হ্রাস পায়।"
  }
];

// Stats Target Values
const statsTargets = [
  { target: 62, suffix: "+", labelKey: "Happy Clients", labelBn: "সন্তুষ্ট গ্রাহক" },
  { target: 12, suffix: "+", labelKey: "WTP & ETP Completed", labelBn: "সম্পন্ন WTP ও ETP" },
  { target: 9, suffix: "", labelKey: "Engineering Solutions", labelBn: "ইঞ্জিনিয়ারিং সলিউশন" },
  { target: 100, suffix: "%", labelKey: "DoE Pass Rate", labelBn: "পরিবেশ অধিদপ্তর পাস রেট" },
];

export default function Home() {
  const [lang, setLang] = useState<"en" | "bn">("en");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeWhyModal, setActiveWhyModal] = useState<number | null>(null);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  const [statsValues, setStatsValues] = useState<number[]>([0, 0, 0, 0]);

  // Synchronize language toggles
  useEffect(() => {
    const checkLang = () => {
      const saved = localStorage.getItem("mh-lang") || "en";
      setLang(saved as "en" | "bn");
    };
    checkLang();
    window.addEventListener("languageChange", checkLang);
    return () => window.removeEventListener("languageChange", checkLang);
  }, []);

  // Stats count up animation on load
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const intervalTime = 30; // 30ms
    const totalSteps = duration / intervalTime;
    let step = 0;

    const timers = statsTargets.map((stat) => {
      const increment = stat.target / totalSteps;
      return { increment, current: 0 };
    });

    const counting = setInterval(() => {
      step++;
      const nextValues = timers.map((t, idx) => {
        const val = Math.min(Math.ceil(t.increment * step), statsTargets[idx].target);
        return val;
      });
      setStatsValues(nextValues);

      if (step >= totalSteps) {
        clearInterval(counting);
      }
    }, intervalTime);

    return () => clearInterval(counting);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const t = homeTranslations[lang];
  const slides = heroSlides[lang];

  return (
    <div className="flex flex-col gap-0 w-full font-manrope bg-white text-gray-800">
      
      {/* Styles Injection for Loop Ticker */}
      <style jsx global>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .hero-swiper-pagination .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.4) !important;
          width: 8px !important;
          height: 8px !important;
          opacity: 1 !important;
          transition: all 0.3s ease !important;
          border-radius: 9999px !important;
        }
        .hero-swiper-pagination .swiper-pagination-bullet-active {
          background: #DCAE1D !important;
          width: 24px !important;
          border-radius: 9999px !important;
        }
      `}</style>

      {/* Hero Swiper Slider Section */}
      <section className="relative h-[580px] md:h-[640px] w-full overflow-hidden bg-primary">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 7000, disableOnInteraction: false }}
          pagination={{ clickable: true, el: ".hero-swiper-pagination" }}
          loop={true}
          className="h-full w-full"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={idx} className="h-full w-full relative">
              {/* Slide Background Image & Heavy Overlay for Maximum Text Contrast */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  priority={idx === 0}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a121e]/98 via-[#111b27]/92 to-[#111b27]/60 lg:to-[#1b2a3c]/65 z-10" />
              </div>

              {/* Slide Content */}
              <div className="relative z-20 h-full flex items-center">
                <div className="w-full px-4 md:px-8 lg:px-12 h-full flex items-center">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
                    
                    {/* Left Column: Text Info */}
                    <div className="lg:col-span-7 text-white px-2 flex flex-col items-start text-left">
                      <span className="inline-block text-[12px] md:text-[13px] font-bold tracking-widest text-secondary uppercase mb-3 md:mb-4 bg-secondary/15 px-3.5 py-1 rounded-md">
                        {slide.subtitle}
                      </span>
                      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 md:mb-5 leading-tight text-white max-w-[620px] drop-shadow-md">
                        {slide.title}
                      </h1>
                      <p className="text-sm md:text-base text-white/90 mb-8 md:mb-10 max-w-[580px] drop-shadow-sm leading-relaxed">
                        {slide.desc}
                      </p>
                      <div className="flex gap-4 flex-wrap">
                        {/* Learn More button */}
                        <Link
                          href={slide.link}
                          className="bg-secondary hover:bg-secondary-hover text-white font-extrabold text-xs md:text-sm px-7 py-4 rounded-xl hover:-translate-y-0.5 hover:shadow-lg hover:shadow-secondary/30 transition-all duration-300 cursor-pointer"
                        >
                          {t.heroCtaMain}
                        </Link>
                        {/* Watch Video button */}
                        <button
                          onClick={() => setActiveVideoUrl(slide.videoUrl)}
                          className="bg-white/10 text-white font-extrabold text-xs md:text-sm px-7 py-4 rounded-xl border border-white/20 hover:bg-white hover:text-primary hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center gap-2"
                        >
                          {t.heroCtaSec}
                        </button>
                      </div>
                    </div>

                    {/* Right Column: Slide Featured Image Card */}
                    <div className="hidden lg:block lg:col-span-5 relative">
                      <div className="relative h-[340px] md:h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 hover:border-secondary/20 transition-all duration-300">
                        <Image
                          src={slide.image}
                          alt={slide.title}
                          fill
                          sizes="480px"
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Pagination controls (Dots Only) */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-30">
          <div className="hero-swiper-pagination flex gap-2"></div>
        </div>
      </section>

      {/* Video Overlay Modal */}
      {activeVideoUrl && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4">
          <div className="bg-primary border border-white/10 rounded-3xl overflow-hidden max-w-4xl w-full relative shadow-2xl">
            <button
              onClick={() => setActiveVideoUrl(null)}
              className="absolute top-4 right-4 text-white text-base bg-white/10 hover:bg-white/20 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer z-10 font-bold"
            >
              ✕
            </button>
            <div className="relative pt-[56.25%] w-full">
              <iframe
                src={activeVideoUrl}
                title="B2B Technical Plant Video"
                className="absolute inset-0 w-full h-full border-none"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Why Choose Us Detail Modal */}
      {activeWhyModal !== null && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden max-w-lg w-full p-8 shadow-2xl relative flex flex-col gap-5">
            <button
              onClick={() => setActiveWhyModal(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-primary transition-colors text-base font-bold cursor-pointer"
            >
              ✕
            </button>
            <div className="flex flex-col gap-4">
              <span className="text-4xl">
                {t.whyPoints[activeWhyModal]?.icon}
              </span>
              <h3 className="text-xl font-black text-primary leading-tight">
                {lang === "en" ? whyDetailsEn[activeWhyModal]?.title : whyDetailsBn[activeWhyModal]?.title}
              </h3>
              <div className="w-12 h-[2px] bg-secondary rounded"></div>
              <p className="text-sm text-gray-500 leading-relaxed">
                {lang === "en" ? whyDetailsEn[activeWhyModal]?.details : whyDetailsBn[activeWhyModal]?.details}
              </p>
              <button
                onClick={() => setActiveWhyModal(null)}
                className="mt-4 w-full py-3.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Close Modal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Animated Stats Section */}
      <section className="py-16 bg-slate-50 relative z-30 border-b border-gray-200/80">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statsTargets.map((stat, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200/80 p-8 rounded-2xl text-center flex flex-col items-center justify-center hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-300"
              >
                <div className="flex items-baseline justify-center mb-1.5 text-primary">
                  <span className="text-4xl md:text-5xl font-extrabold leading-none">{statsValues[i]}</span>
                  <span className="text-2xl md:text-3xl font-extrabold text-secondary ml-0.5">{stat.suffix}</span>
                </div>
                <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider leading-tight">
                  {lang === "en" ? stat.labelKey : stat.labelBn}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white border-b border-gray-200/80">
        <div className="container mx-auto px-4 md:px-8">
          
          {/* Centered titles */}
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="text-[13px] font-bold text-secondary uppercase tracking-widest mb-2">
              {t.whySubtitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 max-w-[600px]">
              {t.whyTitle}
            </h2>
            <div className="w-12 h-[3px] bg-secondary mt-4 rounded"></div>
          </div>

          {/* Split Layout: Image card left side, details grid right side */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Left Column: Visual engineering plant card */}
            <div className="lg:col-span-5 relative min-h-[380px] rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col justify-end p-8">
              <Image
                src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800"
                alt="ISO Certified Water Engineering Site Work"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00303F] via-[#00303F]/60 to-transparent z-10" />
              <div className="relative z-20 text-white">
                <span className="bg-[#DCAE1D] text-primary text-[10px] font-extrabold px-3.5 py-1.5 rounded-lg uppercase tracking-wider mb-4 inline-block">
                  ISO 9001:2015 CERTIFIED
                </span>
                <h3 className="text-xl font-black mb-2 text-white leading-tight">
                  Water Engineering & Environmental Excellence
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  Every treatment plant design is custom simulated, optimized, and built to withstand decades of high-efficiency industrial process loops.
                </p>
              </div>
            </div>

            {/* Right Column: Why Choose Us Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {t.whyPoints.map((point, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border border-gray-200 bg-white hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col justify-between ${
                    idx === 4 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="text-4xl mb-4">{point.icon}</div>
                    <h3 className="text-base font-bold text-primary mb-2.5 leading-snug">{point.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{point.desc}</p>
                  </div>
                  <button
                    onClick={() => setActiveWhyModal(idx)}
                    className="mt-5 w-full py-2.5 bg-slate-50 border border-gray-200 hover:bg-primary hover:text-white text-gray-700 text-xs font-bold rounded-xl transition-all cursor-pointer text-center"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Solutions Grid Section */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16 flex flex-col items-start">
            <span className="text-[13px] font-bold text-secondary uppercase tracking-widest mb-2">
              {t.servicesSubtitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              {t.servicesTitle}
            </h2>
            <div className="w-12 h-[3px] bg-secondary mt-3 rounded"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
            {services.slice(0, 6).map((svc) => (
              <Link
                href={`/services/${svc.id}`}
                key={svc.id}
                className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1.5 hover:bg-white/10 hover:border-white/20 hover:shadow-2xl hover:shadow-black/20 transition-all duration-300 group"
              >
                <div className="relative h-[180px] w-full bg-slate-950/45">
                  <Image
                    src={svc.image}
                    alt={svc.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 w-10 h-10 bg-primary/95 rounded-xl flex items-center justify-center text-xl border border-white/15 shadow-md">
                    {svc.id === "wtp" && "💧"}
                    {svc.id === "etp" && "🌿"}
                    {svc.id === "stp" && "🏢"}
                    {svc.id === "ro" && "🌀"}
                    {svc.id === "dm" && "🧪"}
                    {svc.id === "irp" && "⚙️"}
                  </div>
                </div>
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <h3 className="text-base font-bold text-white mb-2.5 leading-snug">{svc.name}</h3>
                  <p className="text-xs text-white/70 leading-relaxed mb-6 flex-grow">{svc.shortDesc}</p>
                  <span className="text-xs font-bold text-secondary group-hover:underline mt-auto flex items-center gap-1">
                    {t.servicesCta} ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center">
            <Link
              href="/services"
              className="bg-transparent text-white font-bold text-sm px-8 py-3 rounded-full border-2 border-white hover:bg-white hover:text-primary hover:-translate-y-0.5 transition-all duration-300"
            >
              {t.viewAllServices}
            </Link>
          </div>
        </div>
      </section>

      {/* Client Logo scrolling Carousel */}
      <section className="py-12 bg-white border-b border-gray-200/80 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <p className="text-center text-[11px] font-bold tracking-wider text-gray-400 uppercase mb-8">
            {lang === "en"
              ? "TRUSTED BY LEADING TEXTILES & CORPORATE GROUPS IN BANGLADESH"
              : "বাংলাদেশের শীর্ষস্থানীয় টেক্সটাইল ও কর্পোরেট গ্রুপ দ্বারা বিশ্বস্ত"}
          </p>
        </div>
        <div className="w-full overflow-hidden relative">
          <div className="flex gap-12 w-max animate-[scroll_30s_linear_infinite]">
            {[
              "Apex Textile Mills Ltd.",
              "Horizon Pharmaceuticals Ltd.",
              "Skyline Real Estate",
              "Navana Commercial Group",
              "Geno-Bio Laboratories Ltd.",
              "White Rose Industrial Laundry",
              "Denim & Co Wash Ltd.",
              "Ocean Breeze Resort",
              // Repeat list for continuous loop
              "Apex Textile Mills Ltd.",
              "Horizon Pharmaceuticals Ltd.",
              "Skyline Real Estate",
              "Navana Commercial Group",
              "Geno-Bio Laboratories Ltd.",
              "White Rose Industrial Laundry",
              "Denim & Co Wash Ltd.",
              "Ocean Breeze Resort",
            ].map((logoName, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-6 py-3 bg-slate-50 border border-gray-200/60 rounded-xl"
              >
                <span className="text-lg">🏢</span>
                <span className="text-xs font-bold text-primary whitespace-nowrap">{logoName}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section className="py-24 bg-slate-50 border-b border-gray-200/80">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-16 flex flex-col items-start">
            <span className="text-[13px] font-bold text-secondary uppercase tracking-widest mb-2">
              {t.productsSubtitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              {t.productsTitle}
            </h2>
            <div className="w-12 h-[3px] bg-secondary mt-3 rounded"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
            {products.slice(0, 3).map((product) => (
              <div
                key={product.id}
                className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="relative h-[220px] bg-white border-b border-gray-150">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-wider z-10 shadow">
                    {product.category}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-primary mb-3 leading-snug">{product.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5 flex-grow">
                    {product.description}
                  </p>
                  <ul className="list-none flex flex-col gap-1.5 mb-6">
                    {product.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="text-xs text-gray-500 leading-relaxed">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/products/${product.id}`}
                    className="text-[13px] font-bold text-secondary hover:underline mt-auto self-start"
                  >
                    {t.productsCta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center">
            <Link
              href="/products"
              className="bg-transparent text-primary font-bold text-sm px-8 py-3 rounded-full border-2 border-primary hover:bg-primary hover:text-white hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
            >
              {t.viewAllProducts}
            </Link>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="py-24 bg-white border-b border-gray-200/80">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16 flex flex-col items-center">
            <span className="text-[13px] font-bold text-secondary uppercase tracking-widest mb-2">
              {t.faqSubtitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              {t.faqTitle}
            </h2>
            <div className="w-12 h-[3px] bg-secondary mt-4 rounded"></div>
          </div>
          <div className="max-w-[800px] mx-auto flex flex-col gap-4">
            {t.faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`border border-gray-200 rounded-xl bg-white overflow-hidden transition-all duration-300 ${
                  openFaq === idx ? "border-primary/20 shadow-lg shadow-primary/5" : ""
                }`}
              >
                <button
                  className="w-full p-6 text-left bg-transparent border-none cursor-pointer flex justify-between items-center font-manrope outline-none"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={openFaq === idx}
                >
                  <span className="text-base font-bold text-primary pr-6">{faq.q}</span>
                  <span className="text-lg font-bold text-secondary transition-transform duration-300">
                    {openFaq === idx ? "−" : "+"}
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 flex flex-col pl-6 pr-6 ${
                    openFaq === idx ? "max-h-[300px] pb-6" : "max-h-0"
                  }`}
                >
                  <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Call To Action */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 flex justify-center">
          <div className="w-full max-w-[960px] bg-primary p-12 md:p-18 rounded-3xl text-center text-white flex flex-col items-center shadow-xl shadow-primary/10 relative overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-15">
              <Image
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
                alt="CTA background image"
                fill
                sizes="(max-width: 960px) 100vw, 960px"
                className="object-cover"
              />
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-4 leading-tight max-w-[700px] z-10">
              {t.ctaTitle}
            </h2>
            <p className="text-base text-white/80 mb-8 max-w-[650px] z-10">{t.ctaDesc}</p>
            <Link
              href="/contact"
              className="bg-secondary hover:bg-secondary-hover text-white font-extrabold px-8 py-4 rounded-xl border-none text-[15px] cursor-pointer hover:shadow-xl hover:shadow-secondary/40 hover:-translate-y-0.5 transition-all duration-300 z-10"
            >
              {t.ctaBtn}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
