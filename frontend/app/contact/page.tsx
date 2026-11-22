import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PlaceholderNote from "@/components/ui/PlaceholderNote";

export const metadata: Metadata = {
  title: "Contact",
};

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow="Get in Touch" title="Contact" />
      <PlaceholderNote phase="Phase 4" />
    </main>
  );
}
