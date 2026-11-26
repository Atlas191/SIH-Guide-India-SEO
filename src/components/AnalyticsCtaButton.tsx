"use client";

import React, { useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { Sparkles, Check, ArrowRight } from "lucide-react";

interface AnalyticsCtaButtonProps {
  label: string;
  pageSection?: string;
  resourceName?: string;
  href?: string;
  className?: string;
}

export default function AnalyticsCtaButton({
  label,
  pageSection = "ppt_template_cta",
  resourceName = "sih_ppt_deck",
  href,
  className = "",
}: AnalyticsCtaButtonProps) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    // Send GA4 custom event as required by Milestone II
    sendGAEvent("event", "sih_resource_click", {
      page_section: pageSection,
      resource_name: resourceName,
    });

    setClicked(true);
    setTimeout(() => setClicked(false), 3000);

    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 shadow-lg cursor-pointer ${
        clicked
          ? "bg-emerald-500 text-slate-950 shadow-emerald-500/20 scale-[1.02]"
          : "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 shadow-orange-500/20 hover:scale-[1.02]"
      } ${className}`}
      aria-label={label}
    >
      {clicked ? (
        <>
          <Check className="w-4 h-4 text-slate-950" />
          <span>Resource Accessed & Logged!</span>
        </>
      ) : (
        <>
          <Sparkles className="w-4 h-4 text-slate-950" />
          <span>{label}</span>
          <ArrowRight className="w-4 h-4 text-slate-950" />
        </>
      )}
    </button>
  );
}
