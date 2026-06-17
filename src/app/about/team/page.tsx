"use client";

import React from "react";
import Image from "next/image";
import { teamMembers } from "@/data/team";
import { useLanguage } from "@/context/LanguageContext";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function TeamPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-white w-full min-h-screen font-manrope">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-primary to-primary-hover text-white py-16 text-center">
        <div className="container mx-auto px-4 md:px-8">
          <span className="inline-block text-[13px] font-bold tracking-widest text-secondary uppercase mb-2">
            {t("team.subtitle")}
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            {t("team.title")}
          </h1>
          <p className="text-sm md:text-base text-white/85 leading-relaxed max-w-[800px] mx-auto">
            {t("team.desc")}
          </p>
        </div>
      </section>

      {/* Team Grid Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col gap-12 max-w-5xl mx-auto">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white border border-gray-200/80 rounded-3xl overflow-hidden shadow-xl shadow-primary/5 flex flex-col md:flex-row hover:border-primary/20 transition-all duration-300 group"
              >
                {/* Profile Photo */}
                <div className="relative w-full md:w-[320px] h-[350px] md:h-auto bg-slate-100 flex-shrink-0">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Profile Details */}
                <div className="p-8 md:p-10 flex flex-col justify-between gap-6 flex-grow">
                  <div className="flex flex-col gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold text-primary leading-tight">
                        {member.name}
                      </h2>
                      <span className="text-sm font-bold text-secondary tracking-wide block mt-1">
                        {member.role}
                      </span>
                    </div>

                    {/* Credentials */}
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        {t("team.credentialsLabel")}
                      </span>
                      <p className="text-xs text-primary leading-relaxed font-semibold">
                        {member.credentials}
                      </p>
                    </div>

                    {/* Bio */}
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                        {t("team.bioLabel")}
                      </span>
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                  </div>

                  {/* Contact Action Buttons */}
                  <div className="border-t border-gray-100 pt-6 flex flex-wrap gap-3">
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-gray-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
                      >
                        <FaEnvelope className="text-secondary" /> {t("team.contactBtn")}
                      </a>
                    )}
                    {member.phone && (
                      <a
                        href={`tel:${member.phone}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
                      >
                        <FaPhoneAlt className="text-white" /> {t("team.callDirect")}
                      </a>
                    )}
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
