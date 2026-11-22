import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PlaceholderNote from "@/components/ui/PlaceholderNote";

export const metadata: Metadata = {
  title: "About LightPathWay",
};

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow="Our Story" title="About LightPathWay" />
      <PlaceholderNote phase="Phase 3" />
    </main>
  );
}
