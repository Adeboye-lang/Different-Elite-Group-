"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { PitchLines } from "@/src/components/ui/PitchLines";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-36 pb-20 lg:pt-40 lg:pb-28 flex flex-col justify-center bg-[#07373B] overflow-hidden"
    >
      {/* Stadium pitch atmospheric backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <Image
          src="/images/pathway-pitch.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-40 mix-blend-luminosity grayscale filter contrast-125 brightness-90"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,55,59,0.25)_0%,#07373B_78%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07373B]/80 via-transparent to-[#07373B]" />
      </div>

      {/* Layered pitch markings */}
      <PitchLines className="absolute inset-0 w-full h-full text-white/[0.06]" />

      {/* Content Container */}
      <div className="relative w-full max-w-[1520px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center space-y-8"
        >
          {/* Supporting statement */}
          <p className="text-lg sm:text-xl md:text-2xl font-normal text-[#F5F5F5] leading-relaxed max-w-2xl mx-auto">
            Believe in Your <span className="text-[#C8A45D] font-bold">Potential</span>. Build Your{" "}
            <span className="text-[#C8A45D] font-bold">Future</span>. Become{" "}
            <span className="text-[#C8A45D] font-bold">Elite</span>.
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            <Button
              variant="accent"
              size="lg"
              href="#contact"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Start Your Journey
            </Button>
            <Button variant="outline" size="lg" href="#about">
              Discover DEG
            </Button>
          </div>

          {/* Refined Athletic Proof Metrics */}
          <div className="grid grid-cols-2 gap-8 max-w-sm mx-auto pt-8 border-t border-[#C8A45D]/25">
            {[
              { value: "LONDON", label: "OPERATIONS HQ" },
              { value: "FIFA", label: "LICENSED CONDUCT" },
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <span className="block text-xl sm:text-2xl font-display font-extrabold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B4C8CA] font-display font-semibold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
