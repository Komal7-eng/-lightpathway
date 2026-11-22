"use client";

const services = [
  {
    title: "Reiki Healing",
    icon: "✨",
    desc: "Restore your energy and balance your mind, body and soul.",
  },
  {
    title: "Tarot Reading",
    icon: "🔮",
    desc: "Gain intuitive guidance and clarity for your life's journey.",
  },
  {
    title: "Crystal Healing",
    icon: "💎",
    desc: "Harness the natural energy of crystals for healing and growth.",
  },
  {
    title: "Aura Cleansing",
    icon: "🌿",
    desc: "Clear negative energy and raise your vibration.",
  },
  {
    title: "Chakra Balancing",
    icon: "🪷",
    desc: "Align your chakras and restore energetic harmony.",
  },
  {
    title: "Akashic Reading",
    icon: "📖",
    desc: "Receive guidance from your soul's records and higher wisdom.",
  },
];

export default function HealingServices() {
  return (
    <section className="bg-[#FAF9F6] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <p className="text-center uppercase tracking-[0.3em] text-[#C8A96A] text-sm">
          Healing Services
        </p>

        <h2 className="mt-4 text-center text-5xl font-bold">
          Transform Your Energy
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-center text-gray-600">
          Experience personalized healing sessions designed to bring clarity,
          balance, and inner peace.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 text-5xl">
                {service.icon}
              </div>

              <h3 className="text-2xl font-semibold">
                {service.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-7">
                {service.desc}
              </p>

              <button className="mt-8 rounded-full border border-black px-5 py-2 transition hover:bg-black hover:text-white">
                Learn More
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}