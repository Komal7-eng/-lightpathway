import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import PlaceholderNote from "@/components/ui/PlaceholderNote";

export const metadata: Metadata = {
  title: "Shop",
};

export default function Page() {
  return (
    <main>
      <PageHeader eyebrow="Crystal Collection" title="Shop" />
      <PlaceholderNote phase="Phase 3" />
    </main>
  );
}
