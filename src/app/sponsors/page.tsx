import type { Metadata } from "next";
import MeetOurPartners from "@/components/forumx/MeetOurPartners";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Sponsors",
  description: `Explore the partners and sponsors powering ${siteContent.brand.eventName}.`,
};

export default function SponsorsPage() {
  return (
    <main className="min-h-screen bg-[#f4f4f5] pt-28">
      <MeetOurPartners />
    </main>
  );
}
