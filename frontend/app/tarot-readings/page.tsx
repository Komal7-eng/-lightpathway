import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PlaceholderNote from "@/components/ui/PlaceholderNote";

export const metadata: Metadata = {
  title: "Tarot Readings",
};

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow="Intuitive Guidance" title="Tarot Readings" />
      <PlaceholderNote phase="Phase 3" />
    </main>
  );
}
