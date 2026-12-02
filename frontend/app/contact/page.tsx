import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import ContactPanel from "@/components/sections/ContactPanel";
import { contactPage } from "@/content/contact-page";

export const metadata: Metadata = {
  title: contactPage.metaTitle,
  description: contactPage.metaDescription,
};

export default function Page() {
  return (
    <main>
      <PageHeader {...contactPage.header} />
      <ContactPanel />
    </main>
  );
}
