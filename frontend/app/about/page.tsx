import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import AboutStory from "@/components/sections/AboutStory";
import { aboutPage } from "@/content/about-page";

export const metadata: Metadata = {
  title: aboutPage.metaTitle,
  description: aboutPage.metaDescription,
};

export default function Page() {
  return (
    <main>
      <PageHeader {...aboutPage.header} />
      <AboutStory />
    </main>
  );
}
