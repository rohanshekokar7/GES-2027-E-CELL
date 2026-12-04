"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { siteContent } from "@/content/site";

const groups = siteContent.whatToExpect.groups;
const items = siteContent.whatToExpect.items;

export default function WhatToExpect() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-attend" className="bg-[#f4f4f5] pt-14 pb-24 lg:pt-28 lg:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 lg:mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-3">
            {siteContent.whatToExpect.eyebrow}
          </p>
          <h2 className="font-space-grotesk font-bold text-[2.5rem] sm:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem] text-[#0f172a] leading-[1.05] tracking-tight uppercase">
            {siteContent.whatToExpect.headlineLine1}
            <br />
            <span className="inline-block pl-16">{siteContent.whatToExpect.headlineLine2}</span>
          </h2>
          <p className="mt-5 text-[17px] sm:text-[18px] text-[#475569] max-w-2xl">
            {siteContent.whatToExpect.subtitle}
          </p>
        </motion.div>

        {/* Startups / Students / Partnering Institutes */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-[#e2e8f0] pb-12 lg:pb-16">
          {groups.map((grp, i) => (
            <motion.div
              key={grp.num}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`py-4 px-6 lg:px-8 ${i < groups.length - 1 ? "md:border-r md:border-[#e2e8f0]" : ""}`}
            >
              <span className="text-[14px] font-semibold text-[#64748b]">{grp.num}.</span>
              <h3 className="mt-3 text-[1.25rem] sm:text-[1.35rem] font-bold text-[#0f172a] leading-[1.2]">
                {grp.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {grp.items.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-[15px] sm:text-[16px] leading-[1.65] text-[#475569]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* For Startups: Intern Carnival, Investor Startup Connect, Product Expo */}
        <div className="pt-12 lg:pt-16">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#2563eb] mb-8 px-6 lg:px-8">
            {siteContent.whatToExpect.forStartupsTitle}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3">
            {items.map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`py-4 px-6 lg:px-8 ${i < items.length - 1 ? "md:border-r md:border-[#e2e8f0]" : ""}`}
              >
                <span className="text-[14px] font-semibold text-[#64748b]">{item.num}.</span>
                <h3 className="mt-3 text-[1.25rem] sm:text-[1.35rem] font-bold text-[#0f172a] leading-[1.2]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[16px] sm:text-[17px] leading-[1.7] text-[#475569]">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
