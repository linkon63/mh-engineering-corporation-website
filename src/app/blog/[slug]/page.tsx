"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/data/blog";
import { useLanguage } from "@/context/LanguageContext";
import { FiCalendar, FiUser, FiArrowLeft, FiMessageSquare, FiSend, FiTag } from "react-icons/fi";

interface PageProps {
  params: React.Usable<{ slug: string }>;
}

export default function BlogDetailPage({ params }: PageProps) {
  const { slug } = React.use(params);
  const { t } = useLanguage();

  const post = blogPosts.find((p) => p.slug === slug);

  // Comments state
  const [commentsList, setCommentsList] = useState(post ? post.comments : []);
  const [newAuthor, setNewAuthor] = useState("");
  const [newComment, setNewComment] = useState("");
  const [commentSuccess, setCommentSuccess] = useState(false);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-center py-20 px-4">
        <span className="text-6xl block mb-6">⚠️</span>
        <h1 className="text-3xl font-extrabold text-primary mb-4">
          Article Not Found
        </h1>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-white font-bold rounded-xl transition-all shadow hover:bg-secondary-hover"
        >
          <FiArrowLeft /> {t("blog.backToBlog")}
        </Link>
      </div>
    );
  }

  // Related posts matching the slugs
  const relatedPosts = blogPosts.filter((p) => post.relatedSlugs.includes(p.slug));

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAuthor.trim() && newComment.trim()) {
      const newEntry = {
        author: newAuthor,
        content: newComment,
        date: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      };
      setCommentsList((prev) => [...prev, newEntry]);
      setNewAuthor("");
      setNewComment("");
      setCommentSuccess(true);
      setTimeout(() => setCommentSuccess(false), 4000);
    }
  };

  return (
    <div className="bg-white text-gray-800 font-manrope min-h-screen py-12 px-4 md:px-8">
      {/* Back button */}
      <div className="max-w-5xl mx-auto mb-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-bold text-secondary hover:underline transition-all"
        >
          <span dangerouslySetInnerHTML={{ __html: t("blog.backToBlog") }} />
        </Link>
      </div>

      {/* Main Layout Grid */}
      <section className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Post Content */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Header info */}
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-secondary uppercase tracking-widest bg-secondary/15 px-3 py-1 rounded-md self-start">
                <FiTag /> {post.category}
              </span>
              <h1 className="text-2xl md:text-4xl font-extrabold text-primary leading-tight">
                {post.title}
              </h1>
              <div className="flex items-center gap-4 text-[11px] text-gray-400 font-bold border-b border-gray-100 pb-4">
                <span className="flex items-center gap-1">
                  <FiCalendar /> {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <FiUser /> {t("blog.postedBy")} {post.author}
                </span>
              </div>
            </div>

            {/* Feature Image */}
            <div className="relative h-[250px] md:h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
                priority
              />
            </div>

            {/* Content Body */}
            <div
              className="prose prose-sm md:prose-base max-w-none text-gray-500 leading-relaxed gap-4 flex flex-col pt-4
              prose-headings:text-primary prose-headings:font-extrabold prose-h3:text-lg prose-h3:mt-6
              prose-ul:list-disc prose-ul:pl-5 prose-li:mb-2 prose-strong:text-primary"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Comments Section */}
            <div className="border-t border-gray-100 pt-10 mt-8 flex flex-col gap-6">
              <h3 className="text-lg font-extrabold text-primary flex items-center gap-2">
                <FiMessageSquare className="text-secondary text-base" /> {t("blog.commentsLabel")} ({commentsList.length})
              </h3>

              {/* Comments bubble list */}
              <div className="flex flex-col gap-4">
                {commentsList.length === 0 ? (
                  <p className="text-xs text-gray-400 italic">No comments yet. Be the first to leave a reply!</p>
                ) : (
                  commentsList.map((c, i) => (
                    <div key={i} className="bg-slate-50 border border-gray-200/50 p-5 rounded-2xl flex flex-col gap-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-extrabold text-primary">{c.author}</span>
                        <span className="text-gray-400 font-bold">{c.date}</span>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                        {c.content}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* Add Comment Form */}
              <div className="bg-white border border-gray-200/80 p-6 rounded-2xl shadow-xl shadow-primary/5 mt-4">
                <h4 className="text-sm font-extrabold text-primary mb-4 uppercase tracking-wider">
                  {t("blog.postComment")}
                </h4>
                {commentSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-3.5 py-2.5 rounded-xl mb-4">
                    {t("blog.commentSuccess")}
                  </div>
                )}
                <form className="flex flex-col gap-4" onSubmit={handleCommentSubmit}>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="commentorName" className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      {t("blog.commentAuthor")}
                    </label>
                    <input
                      type="text"
                      id="commentorName"
                      placeholder="Your Name"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="commentText" className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      {t("blog.commentText")}
                    </label>
                    <textarea
                      id="commentText"
                      placeholder="Write your comment here..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs outline-none bg-slate-50 focus:border-primary focus:bg-white transition-all font-manrope resize-none"
                      rows={4}
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-secondary hover:bg-secondary-hover text-white text-xs font-bold rounded-xl transition-all shadow hover:shadow-lg cursor-pointer self-start"
                  >
                    <FiSend /> {t("blog.submitComment")}
                  </button>
                </form>
              </div>

            </div>

          </div>

          {/* Right Column: Sidebar (Author & Related Posts) */}
          <aside className="lg:col-span-4 flex flex-col gap-8">
            
            {/* Author Profile Card */}
            <div className="bg-slate-50 border border-gray-200/50 p-6 rounded-2xl flex flex-col items-center text-center gap-4">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">
                AUTHOR PROFILE
              </span>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold border border-primary/20">
                {post.author.split(" ").slice(-1)[0][0]}
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-primary">{post.author}</h4>
                <p className="text-[10px] text-gray-400 font-bold mt-0.5">MH Engineering Coordinator</p>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Publishing water treatment compliance analyses, industrial filter calibrations, and factory waste optimization guidelines.
              </p>
            </div>

            {/* Related Articles Widget */}
            <div className="bg-white border border-gray-200/80 p-6 rounded-2xl shadow-xl shadow-primary/5">
              <h3 className="text-sm font-bold text-primary border-b border-gray-100 pb-3 mb-4 uppercase tracking-wider">
                {t("blog.relatedPosts")}
              </h3>
              <div className="flex flex-col gap-5">
                {relatedPosts.length === 0 ? (
                  <p className="text-xs text-gray-400 italic">No related articles.</p>
                ) : (
                  relatedPosts.map((related) => (
                    <div key={related.slug} className="flex gap-3 items-center">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                        <Image
                          src={related.image}
                          alt={related.title}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-[9px] text-gray-400 font-bold">{related.date}</span>
                        <Link
                          href={`/blog/${related.slug}`}
                          className="text-xs font-bold text-primary hover:text-secondary leading-snug transition-colors line-clamp-2 min-w-0"
                        >
                          {related.title}
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </aside>

        </div>
      </section>
    </div>
  );
}
