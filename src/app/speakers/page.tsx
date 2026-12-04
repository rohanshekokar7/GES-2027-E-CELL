import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Past Speakers",
  description: `Featured past speakers at ${siteContent.brand.eventName}.`,
};

export default function SpeakersPage() {
  return (
    <main className="min-h-[60vh] bg-[#0a0a0f] pt-24">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h1 className="text-3xl font-bold text-white">
          {siteContent.speakersSection.headlineLine1}{" "}
          {siteContent.speakersSection.headlineLine2}
        </h1>
        <p className="mt-3 text-[#94a3b8]">{siteContent.speakersSection.subtitle}</p>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.speakers.map((speaker) => (
            <div
              key={speaker.slug}
              className="overflow-hidden rounded-xl border border-white/10 bg-white/5"
            >
              <div className="relative aspect-[3/4] w-full bg-black/40">
                <Image
                  src={speaker.image}
                  alt={speaker.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#60a5fa]">
                  {speaker.role}
                </p>
                <h2 className="mt-1 text-xl font-bold text-white">
                  {speaker.name}
                </h2>
                <p className="mt-2 text-sm text-[#94a3b8] leading-relaxed">
                  {speaker.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/"
          className="mt-12 inline-block text-sm font-medium text-[#60a5fa] hover:underline"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
