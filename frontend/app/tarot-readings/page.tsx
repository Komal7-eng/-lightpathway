import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import TarotOverview from "@/components/sections/TarotOverview";
import BookingSteps from "@/components/sections/BookingSteps";
import FaqList from "@/components/sections/FaqList";
import InstagramBand from "@/components/sections/InstagramBand";
import { pickFaqs } from "@/content/booking";
import { tarotPage } from "@/content/tarot-page";

export const metadata: Metadata = {
  title: tarotPage.metaTitle,
  description: tarotPage.metaDescription,
};

export default function Page() {
  return (
    <main>
      <PageHeader {...tarotPage.header} />
      <TarotOverview />
      <BookingSteps />
      <FaqList items={pickFaqs(tarotPage.faqIds)} />
      <p className="container-page pb-16 text-center text-sm leading-6 text-ink/70">
        {tarotPage.note}
      </p>
      <InstagramBand />
    </main>
  );
}
