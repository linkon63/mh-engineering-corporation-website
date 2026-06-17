"use client";

import React, { useState } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { FiMapPin, FiUser, FiCalendar, FiActivity } from "react-icons/fi";

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<"All" | "Ongoing" | "Completed">("All");

  const filteredProjects = projects.filter((project) => {
    if (statusFilter === "All") return true;
    return project.status === statusFilter;
  });

  return (
    <div className="bg-white w-full min-h-screen font-manrope">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-primary to-primary-hover text-white py-16 text-center">
        <div className="container mx-auto px-4 md:px-8">
          <span className="inline-block text-[13px] font-bold tracking-widest text-secondary uppercase mb-2">
            {t("projects.subtitle")}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t("projects.title")}
          </h1>
          <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-[800px] mx-auto">
            {t("projects.desc")}
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setStatusFilter("All")}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-all border ${
                statusFilter === "All"
                  ? "bg-primary text-white border-primary"
                  : "bg-transparent text-gray-500 border-gray-200 hover:bg-slate-50 hover:text-primary"
              }`}
            >
              {t("projects.all")}
            </button>
            <button
              onClick={() => setStatusFilter("Ongoing")}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-all border ${
                statusFilter === "Ongoing"
                  ? "bg-primary text-white border-primary"
                  : "bg-transparent text-gray-500 border-gray-200 hover:bg-slate-50 hover:text-primary"
              }`}
            >
              {t("projects.ongoing")}
            </button>
            <button
              onClick={() => setStatusFilter("Completed")}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-all border ${
                statusFilter === "Completed"
                  ? "bg-primary text-white border-primary"
                  : "bg-transparent text-gray-500 border-gray-200 hover:bg-slate-50 hover:text-primary"
              }`}
            >
              {t("projects.completed")}
            </button>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-slate-50 min-h-[400px]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                {/* Image Wrap */}
                <div className="relative h-[220px] w-full bg-slate-100">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-wider z-10 shadow">
                    {project.category}
                  </span>
                  <span
                    className={`absolute top-4 right-4 text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-wider z-10 shadow ${
                      project.status === "Ongoing"
                        ? "bg-amber-500 text-white"
                        : "bg-emerald-500 text-white"
                    }`}
                  >
                    {project.status === "Ongoing" ? t("projects.ongoing") : t("projects.completed")}
                  </span>
                </div>

                {/* Content Wrap */}
                <div className="p-6 flex flex-col flex-grow">
                  <h2 className="text-lg font-bold text-primary mb-3 leading-snug">
                    {project.name}
                  </h2>
                  <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Meta Items */}
                  <div className="border-t border-gray-100 pt-4 flex flex-col gap-2.5 text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                      <FiUser className="text-secondary" />
                      <strong className="text-gray-500 font-bold">{t("projects.clientLabel")}</strong>{" "}
                      <span className="text-gray-500 truncate max-w-[200px]" title={project.client}>{project.client}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiMapPin className="text-secondary" />
                      <strong className="text-gray-500 font-bold">{t("projects.locLabel")}</strong>{" "}
                      <span className="text-gray-500">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCalendar className="text-secondary" />
                      <strong className="text-gray-500 font-bold">{t("projects.yearLabel")}</strong>{" "}
                      <span className="text-gray-500">{project.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
