"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { SectionHeading } from "@/src/components/ui/SectionHeading";
import { Button } from "@/src/components/ui/Button";

// The 5-stage career progression pathway
const pathwayStages = [
  {
    step: "01",
    title: "Academy & Grassroots",
    tag: "Foundations",
    desc: "Talent identification, technical benchmarking, and building elite daily training habits.",
  },
  {
    step: "02",
    title: "Youth & U21 Transition",
    tag: "Development",
    desc: "Tactical maturity, physical conditioning, and high-pressure competitive adaptation.",
  },
  {
    step: "03",
    title: "Senior Debut & First Team",
    tag: "Breakthrough",
    desc: "First-team exposure, merit-based trial management, and performance consistency.",
  },
  {
    step: "04",
    title: "Professional Contract",
    tag: "Representation",
    desc: "Rigorous contract stewardship, commercial branding, and holistic career protection.",
  },
  {
    step: "05",
    title: "International & Legacy",
    tag: "Elite Stage",
    desc: "Global league opportunities, international recognition, and post-football longevity.",
  },
];

export function About() {
  const [activeStage, setActiveStage] = useState(2);

  return (
    <section
      id="about"
      className="relative py-28 md:py-36 bg-[#191B1F] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <SectionHeading
            label="01 / IDENTITY & ETHOS"
            title="Every Player Has a Story. Every Journey Deserves a Pathway."
            accentText="Pathway."
            subtitle="Different Elite Group is a premier London-based football agency built on passion, ambition, trust and an uncompromising commitment to athletic and human potential."
          />
        </div>

        {/* ─── Full-Width DEG Pathway Progression Ladder ─── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-5xl mx-auto relative"
        >
          {/* Header Banner */}
          <div className="flex items-center justify-between pb-5 mb-8 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#45AAA1]" />
              <span className="text-xs sm:text-sm uppercase font-display tracking-[0.22em] text-white font-bold">
                THE DEG PATHWAY MODEL
              </span>
            </div>
            <span className="text-[11px] sm:text-xs uppercase font-display tracking-widest text-[#C8A45D] font-bold">
              5-STAGE ROADMAP
            </span>
          </div>

          {/* Vertical Pathway Timeline */}
          <div className="relative pl-10 sm:pl-12 space-y-5 before:absolute before:left-[15px] sm:before:left-[17px] before:top-4 before:bottom-4 before:w-[2px] before:bg-white/10">
            {pathwayStages.map((stage, idx) => {
              const isActive = idx === activeStage;
              return (
                <div
                  key={stage.step}
                  onClick={() => setActiveStage(idx)}
                  className={`group relative cursor-pointer p-5 sm:p-7 transition-all duration-200 border-l-2 ${
                    isActive
                      ? "bg-[#212429] border-l-[#C8A45D] shadow-lg"
                      : "bg-white/[0.015] border-l-transparent hover:bg-white/[0.03]"
                  }`}
                >
                  {/* Node Dot on the timeline */}
                  <span
                    className={`absolute -left-[40px] sm:-left-[47px] top-6 w-8 h-8 rounded-full flex items-center justify-center text-xs font-display font-bold transition-all duration-200 ${
                      isActive
                        ? "bg-[#C8A45D] text-[#14161A] ring-4 ring-[#191B1F]"
                        : "bg-[#14161A] text-[#B4B8BF] border border-white/25 group-hover:border-white/60"
                    }`}
                  >
                    {idx + 1}
                  </span>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase tracking-[0.2em] font-display font-semibold text-[#B4B8BF]">
                        STAGE {stage.step} · {stage.tag}
                      </span>
                      <span
                        className={`text-xs font-display font-bold uppercase transition-colors ${
                          isActive
                            ? "text-[#C8A45D]"
                            : "text-white/40 group-hover:text-white"
                        }`}
                      >
                        {isActive ? "SELECTED" : "VIEW"}
                      </span>
                    </div>

                    <h4 className="text-lg sm:text-xl md:text-2xl font-display uppercase tracking-wide font-bold text-white">
                      {stage.title}
                    </h4>

                    <p className="text-sm sm:text-base text-[#DADDE2] font-light leading-relaxed pt-1">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Quote & Action Strip */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-8 border-t border-white/[0.08]">
            <div className="md:col-span-8 p-5 border-l-2 border-[#45AAA1] bg-white/[0.015]">
              <p className="text-sm sm:text-base text-[#DADDE2] font-light italic leading-relaxed">
                {siteConfig.quotes.aboutFeature1}
              </p>
              <span className="block mt-2 text-[11px] uppercase tracking-[0.22em] text-[#C8A45D] font-display font-bold">
                — DEG MANAGEMENT PRINCIPLE
              </span>
            </div>

            <div className="md:col-span-4 flex md:justify-end">
              <Button
                variant="accent"
                size="lg"
                href="#contact"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Start Your Journey
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
