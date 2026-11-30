import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ServiceDetails from "@/components/sections/ServiceDetails";
import BookingSteps from "@/components/sections/BookingSteps";
import FaqList from "@/components/sections/FaqList";
import InstagramBand from "@/components/sections/InstagramBand";
import { pickFaqs } from "@/content/booking";
import { healingServicesPage } from "@/content/healing-services-page";

export const metadata: Metadata = {
  title: healingServicesPage.metaTitle,
  description: healingServicesPage.metaDescription,
};

export default function Page() {
  return (
    <main>
      <PageHeader {...healingServicesPage.header} />
      <ServiceDetails />
      <BookingSteps />
      <FaqList items={pickFaqs(healingServicesPage.faqIds)} />
      <InstagramBand />
    </main>
  );
}
