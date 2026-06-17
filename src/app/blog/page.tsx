"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/data/blog";
import { useLanguage } from "@/context/LanguageContext";
import { FiSearch, FiCalendar, FiUser } from "react-icons/fi";

const categories = [
  "All",
  "Wastewater Treatment",
  "Sanitation Systems",
  "Membrane Technologies"
];

export default function BlogIndexPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;

    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white w-full min-h-screen font-manrope">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-primary to-primary-hover text-white py-16 text-center">
        <div className="container mx-auto px-4 md:px-8">
          <span className="inline-block text-[13px] font-bold tracking-widest text-secondary uppercase mb-2">
            {t("blog.subtitle")}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t("blog.title")}
          </h1>
          <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-[800px] mx-auto">
            {t("blog.desc")}
          </p>
        </div>
      </section>

      {/* Main Layout Grid */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Column - Articles */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {/* Category Filter for Mobile/Tablet */}
              <div className="flex flex-wrap gap-2 mb-2 lg:hidden">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-primary text-white border-primary"
                        : "bg-white text-gray-500 border-gray-200 hover:bg-slate-50"
                    }`}
                  >
                    {cat === "All" ? t("blog.allCategories") : cat}
                  </button>
                ))}
              </div>

              {filteredPosts.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-200/80">
                  <span className="text-4xl block mb-4">📝</span>
                  <p className="text-sm text-gray-500 font-bold">{t("blog.noPosts")}</p>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden shadow-xl shadow-primary/5 hover:border-primary/20 transition-all duration-300 flex flex-col sm:flex-row h-auto"
                  >
                    {/* Article Image */}
                    <div className="relative w-full sm:w-[260px] h-[200px] sm:h-auto bg-slate-100 flex-shrink-0">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 260px"
                        className="object-cover"
                      />
                      <span className="absolute top-4 left-4 bg-primary text-white text-[9px] font-bold px-2.5 py-1 rounded uppercase tracking-wider z-10 shadow">
                        {post.category}
                      </span>
                    </div>

                    {/* Article Summary */}
                    <div className="p-6 md:p-8 flex flex-col justify-between flex-grow gap-4">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-4 text-[10px] text-gray-400 font-bold">
                          <span className="flex items-center gap-1">
                            <FiCalendar /> {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <FiUser /> {post.author}
                          </span>
                        </div>
                        <h2 className="text-lg md:text-xl font-extrabold text-primary leading-snug hover:text-secondary transition-colors">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h2>
                        <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                      
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary hover:translate-x-1.5 transition-all mt-2 self-start"
                      >
                        <span dangerouslySetInnerHTML={{ __html: t("blog.readMore") }} />
                      </Link>
                    </div>
                  </article>
                ))
              )}
            </div>

            {/* Right Column - Sidebar */}
            <aside className="lg:col-span-4 flex flex-col gap-8">
              
              {/* Search Widget */}
              <div className="bg-white border border-gray-200/80 p-6 rounded-2xl shadow-xl shadow-primary/5">
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                    <FiSearch />
                  </span>
                  <input
                    type="text"
                    placeholder={t("blog.searchLabel")}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-gray-200 focus:border-primary focus:bg-white rounded-xl text-xs text-gray-800 outline-none transition-all font-manrope"
                  />
                </div>
              </div>

              {/* Category Widget (Desktop) */}
              <div className="hidden lg:block bg-white border border-gray-200/80 p-6 rounded-2xl shadow-xl shadow-primary/5">
                <h3 className="text-sm font-bold text-primary border-b border-gray-100 pb-3 mb-4 uppercase tracking-wider">
                  {t("blog.allCategories")}
                </h3>
                <div className="flex flex-col gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-left text-xs font-bold py-2 px-3.5 rounded-lg transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? "bg-primary text-white"
                          : "text-gray-500 hover:bg-slate-50 hover:text-primary"
                      }`}
                    >
                      {cat === "All" ? t("blog.allCategories") : cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Posts Widget */}
              <div className="bg-white border border-gray-200/80 p-6 rounded-2xl shadow-xl shadow-primary/5">
                <h3 className="text-sm font-bold text-primary border-b border-gray-100 pb-3 mb-4 uppercase tracking-wider">
                  {t("blog.recentPosts")}
                </h3>
                <div className="flex flex-col gap-4">
                  {blogPosts.slice(0, 3).map((post) => (
                    <div key={post.slug} className="flex flex-col gap-1">
                      <span className="text-[9px] text-gray-400 font-bold">{post.date}</span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-xs font-bold text-primary hover:text-secondary leading-snug transition-colors line-clamp-2"
                      >
                        {post.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

            </aside>

          </div>
        </div>
      </section>
    </div>
  );
}
