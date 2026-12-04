"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Linkedin, Twitter } from "lucide-react";
import { DottedGlowBackground } from "@/components/ui/dotted-glow-background";
import { siteContent } from "@/content/site";

const socialLinks = [
  { href: siteContent.brand.social.facebook, icon: Facebook, label: "Facebook" },
  { href: siteContent.brand.social.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: siteContent.brand.social.instagram, icon: Twitter, label: "Instagram" },
];

const navigation = siteContent.footer.navigation;
const quickLinks = siteContent.footer.quickLinks;
const resources = siteContent.footer.resources;

export default function FooterNextConfo() {
  return (
    <footer id="contact" data-dark-section className="relative overflow-hidden bg-[#000] text-white">
      <DottedGlowBackground
        className="inset-0"
        gap={16}
        radius={1.5}
        color="rgba(255,255,255,0.12)"
        darkColor="rgba(255,255,255,0.15)"
        glowColor="rgba(37, 99, 235, 0.5)"
        darkGlowColor="rgba(37, 99, 235, 0.6)"
        opacity={0.7}
      />

      <div className="relative mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Logo + Contact */}
          <div className="lg:col-span-2">
            <Image
              src={siteContent.brand.logos.ecellHeader}
              alt={siteContent.brand.logos.ecellHeaderAlt}
              width={260}
              height={52}
              className="mb-5 h-10 sm:h-12 w-auto object-contain"
            />
            <p className="font-space-grotesk font-bold text-4xl lg:text-5xl tracking-tight text-white">
              {siteContent.footer.brandLabel}<span className="text-[#2563eb]">.</span>
            </p>
            <p className="mt-6 text-[14px] font-medium uppercase tracking-[0.2em] text-white/60">
              {siteContent.footer.contactTitle}
            </p>
            <a
              href={`mailto:${siteContent.footer.email}`}
              className="mt-2 block text-[16px] lg:text-[17px] text-white/90 transition-colors hover:text-[#2563eb]"
            >
              {siteContent.footer.email}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-[14px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3">
              {navigation.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[16px] text-white/90 transition-colors uppercase tracking-wide hover:text-[#2563eb]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[14px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Quick links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[16px] text-white/90 transition-colors uppercase tracking-wide hover:text-[#2563eb]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-[14px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Resources
            </h3>
            <ul className="mt-4 space-y-3">
              {resources.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[16px] text-white/90 transition-colors uppercase tracking-wide hover:text-[#2563eb]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <p className="text-[15px] lg:text-[16px] text-white/60 uppercase tracking-wide">
            {siteContent.footer.copyright}
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white/60 transition-colors hover:text-[#2563eb]"
              >
                <Icon className="h-5 w-5 lg:h-6 lg:w-6" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
