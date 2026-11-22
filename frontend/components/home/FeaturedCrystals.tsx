"use client";

import { crystals } from "@/data/crystals";
import CrystalCard from "@/components/ui/CrystalCard";

export default function FeaturedCrystals() {
  return (
    <section className="bg-[#FAF9F6] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#C8A96A]">
            Our Collection
          </p>

          <h2 className="text-5xl font-bold text-gray-900">
            Featured Crystals
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Handpicked natural crystals chosen for healing,
            manifestation and spiritual transformation.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          {crystals.map((crystal) => (
            <CrystalCard
              key={crystal.id}
              crystal={crystal}
            />
          ))}
        </div>

      </div>
    </section>
  );
}