import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PlaceholderNote from "@/components/ui/PlaceholderNote";

export const metadata: Metadata = {
  title: "Healing Services",
};

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow="Energy Work" title="Healing Services" />
      <PlaceholderNote phase="Phase 3" />
    </main>
  );
}
