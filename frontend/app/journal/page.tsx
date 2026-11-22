import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PlaceholderNote from "@/components/ui/PlaceholderNote";

export const metadata: Metadata = {
  title: "The Journal",
};

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow="Spiritual Journal" title="The Journal" />
      <PlaceholderNote phase="Phase 3" />
    </main>
  );
}
