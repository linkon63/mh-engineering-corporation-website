"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import { useLanguage } from "@/context/LanguageContext";
import { FaPhoneAlt, FaCommentAlt, FaPaperPlane, FaArrowLeft, FaTools } from "react-icons/fa";

interface PageProps {
  params: React.Usable<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = React.use(params);
  const { t } = useLanguage();

  const product = products.find((p) => p.id === id);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    capacity: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Technical Q&A states
  const [qaList, setQaList] = useState([
    {
      author: t("productDetail.mockAuthor1"),
      text: t("productDetail.mockText1"),
      reply: t("productDetail.mockReply1"),
      date: "2026-06-10",
    },
    {
      author: t("productDetail.mockAuthor2"),
      text: t("productDetail.mockText2"),
      reply: t("productDetail.mockReply2"),
      date: "2026-06-15",
    },
  ]);
  const [newAuthor, setNewAuthor] = useState("");
  const [newComment, setNewComment] = useState("");

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-center py-20 px-4">
        <span className="text-6xl block mb-6">⚠️</span>
        <h1 className="text-3xl font-extrabold text-primary mb-4">
          {t("productDetail.notFound")}
        </h1>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white font-bold rounded-xl transition-all shadow hover:bg-secondary-hover"
        >
          <FaArrowLeft /> {t("productDetail.backBtn")}
        </Link>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        capacity: "",
        message: "",
      });
    }, 1500);
  };

  const handleQaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAuthor.trim() && newComment.trim()) {
      setQaList((prev) => [
        ...prev,
        {
          author: newAuthor,
          text: newComment,
          reply: null,
          date: new Date().toISOString().split("T")[0],
        },
      ]);
      setNewAuthor("");
      setNewComment("");
    }
  };

  return (
    <div className="bg-white text-gray-800 font-manrope min-h-screen py-12 px-4 md:px-8">
      {/* Breadcrumb & Back button */}
      <div className="max-w-6xl mx-auto mb-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-bold text-secondary hover:underline transition-all"
        >
          <FaArrowLeft /> {t("productDetail.backBtn")}
        </Link>
      </div>

      {/* Main product specs block */}
      <section className="max-w-6xl mx-auto bg-white border border-gray-200/80 rounded-3xl overflow-hidden shadow-xl shadow-primary/5 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Image Panel */}
          <div className="lg:col-span-5 relative bg-slate-50 border-b lg:border-b-0 lg:border-r border-gray-200/60 min-h-[350px] lg:min-h-[500px]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
              priority
            />
            <span className="absolute top-6 left-6 bg-primary text-white text-[10px] font-bold px-4 py-1.5 rounded-lg uppercase tracking-wider shadow">
              {product.category}
            </span>
          </div>

          {/* Details Panel */}
          <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center gap-6">
            <h1 className="text-2xl md:text-4xl font-extrabold text-primary leading-tight">
              {product.name}
            </h1>
            <div className="w-16 h-[3px] bg-secondary rounded"></div>
            <p className="text-sm md:text-base text-gray-500 leading-relaxed">
              {product.description}
            </p>

            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                <FaTools className="text-secondary" /> {t("productDetail.specsTitle")}
              </h3>
              <ul className="list-none flex flex-col gap-2.5">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="text-sm text-gray-500 leading-relaxed relative pl-5">
                    <span className="absolute left-0 text-secondary font-bold">•</span>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct contact hook */}
            <div className="mt-4 p-5 bg-slate-50 border border-gray-200/50 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  {t("productDetail.contactMD")}
                </span>
                <span className="text-sm font-bold text-primary">+8801728031322</span>
              </div>
              <a
                href="tel:+8801728031322"
                className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-5 py-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <FaPhoneAlt /> Call Support
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Grid: B2B Inquiry Form & Q&A Discussion */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* B2B Inquiry form */}
        <div className="lg:col-span-7 bg-white border border-gray-200/80 p-8 rounded-3xl shadow-xl shadow-primary/5">
          {isSubmitted ? (
            <div className="text-center py-12 flex flex-col items-center gap-5">
              <div className="w-16 h-16 rounded-full bg-emerald-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg shadow-emerald-600/25">
                ✓
              </div>
              <h2 className="text-xl font-extrabold text-primary">
                Inquiry Successfully Lodged
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed max-w-[400px]">
                {t("serviceDetail.successMsg")}
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-4 px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-gray-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form className="flex flex-col gap-6" onSubmit={handleInquirySubmit}>
              <div>
                <h2 className="text-xl font-extrabold text-primary">
                  {t("productDetail.inquiryTitle")}
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  {t("productDetail.inquirySubtitle")}
                </p>
                <div className="w-10 h-[2px] bg-secondary mt-3 rounded"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("serviceDetail.nameLabel")}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("serviceDetail.emailLabel")}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("serviceDetail.phoneLabel")}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="company" className="text-xs font-bold text-primary uppercase tracking-wider">
                    {t("serviceDetail.companyLabel")}
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="capacity" className="text-xs font-bold text-primary uppercase tracking-wider">
                  {t("serviceDetail.capacityLabel")}
                </label>
                <input
                  type="text"
                  id="capacity"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
                  placeholder="e.g. 50 m3/hr or TH-50 Series specs"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-bold text-primary uppercase tracking-wider">
                  {t("serviceDetail.messageLabel")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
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
                {isSubmitting ? "Sending Inquiry..." : "Submit B2B Inquiry"}
              </button>
            </form>
          )}
        </div>

        {/* Technical Discussion / Q&A */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="bg-slate-50 border border-gray-200/50 p-8 rounded-3xl flex flex-col gap-6">
            <h2 className="text-xl font-extrabold text-primary border-b border-gray-200/60 pb-4 flex items-center gap-2">
              <FaCommentAlt className="text-secondary text-sm" /> {t("productDetail.commentsTitle")}
            </h2>

            {/* List of comments */}
            <div className="flex flex-col gap-5 max-h-[400px] overflow-y-auto pr-2">
              {qaList.map((qa, i) => (
                <div key={i} className="flex flex-col gap-2 pb-4 border-b border-gray-200/40 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-primary">{qa.author}</span>
                    <span className="text-[10px] text-gray-400">{qa.date}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed bg-white p-3 rounded-xl border border-gray-100">
                    {qa.text}
                  </p>
                  {qa.reply && (
                    <div className="pl-4 border-l-2 border-secondary flex flex-col gap-1.5 mt-1">
                      <span className="text-[10px] font-bold text-secondary">MH Support Desk</span>
                      <p className="text-xs text-gray-500 leading-relaxed bg-secondary/5 p-3 rounded-xl border border-secondary/10">
                        {qa.reply}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Post comment form */}
            <form className="flex flex-col gap-3 pt-4 border-t border-gray-200/60" onSubmit={handleQaSubmit}>
              <input
                type="text"
                placeholder="Your Name / Factory Designation"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none bg-white focus:border-primary transition-all font-manrope"
                required
              />
              <div className="relative">
                <textarea
                  placeholder={t("productDetail.commentPlaceholder")}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full pl-3 pr-10 py-2 border border-gray-200 rounded-lg text-xs outline-none bg-white focus:border-primary transition-all font-manrope resize-none"
                  rows={2}
                  required
                ></textarea>
                <button
                  type="submit"
                  className="absolute right-2.5 bottom-3 text-secondary hover:text-secondary-hover transition-colors cursor-pointer text-sm"
                  aria-label={t("productDetail.postCommentBtn")}
                >
                  <FaPaperPlane />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
