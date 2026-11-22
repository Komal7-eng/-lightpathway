"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF9F6] via-[#F7F4EF] to-white">

      {/* Background Glow */}
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#D9D1EA]/40 blur-[120px]" />
      <div className="absolute right-0 top-20 h-[450px] w-[450px] rounded-full bg-[#C8A96A]/20 blur-[150px]" />
      <div className="absolute bottom-0 left-1/2 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-[#A9C2A5]/20 blur-[120px]" />

      <div className="relative mx-auto grid min-h-[90vh] max-w-7xl grid-cols-1 items-center gap-20 px-6 py-20 lg:grid-cols-2">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="mb-6 inline-flex rounded-full border border-[#C8A96A]/40 bg-white/70 px-6 py-2 text-sm backdrop-blur">
            ✨ Heal • Manifest • Transform
          </div>

          <h1 className="mb-8 text-6xl font-bold leading-tight text-[#1E1E1E] md:text-7xl">
            Discover Your
            <br />
            Spiritual Journey
          </h1>

          <p className="mb-10 max-w-xl text-lg leading-8 text-gray-600">
            Premium crystals, Reiki healing, Tarot guidance,
            chakra balancing and AI-powered spiritual wellness
            designed to help you transform your life.
          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4">

            <button
              className="
                rounded-full
                bg-black
                px-9
                py-4
                text-white
                font-medium
                shadow-xl
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-2xl
              "
            >
              Shop Crystals
            </button>

            <button
              className="
                rounded-full
                border
                border-[#C8A96A]
                bg-white/80
                backdrop-blur
                px-9
                py-4
                shadow-lg
                transition-all
                duration-300
                hover:bg-[#C8A96A]
                hover:text-white
              "
            >
              Book Healing
            </button>

            <button
              className="
                rounded-full
                border
                border-[#C8A96A]
                bg-white/80
                backdrop-blur
                px-9
                py-4
                shadow-lg
                transition-all
                duration-300
                hover:bg-[#C8A96A]
                hover:text-white
              "
            >
              AI Crystal Finder
            </button>

          </div>

          {/* Stats */}

          <div className="mt-14 grid max-w-xl grid-cols-3 gap-5">

            <div className="rounded-2xl border border-white/50 bg-white/70 p-5 shadow-xl backdrop-blur">
              <h3 className="text-3xl font-bold text-[#C8A96A]">
                5000+
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Happy Clients
              </p>
            </div>

            <div className="rounded-2xl border border-white/50 bg-white/70 p-5 shadow-xl backdrop-blur">
              <h3 className="text-3xl font-bold text-[#C8A96A]">
                25+
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Healing Services
              </p>
            </div>

            <div className="rounded-2xl border border-white/50 bg-white/70 p-5 shadow-xl backdrop-blur">
              <h3 className="text-3xl font-bold text-[#C8A96A]">
                AI
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Spiritual Guide
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >

          <motion.div
            animate={{
              y: [0, -25, 0],
              rotate: [0, 2, 0, -2, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >

            {/* Luxury Glow */}

            <div className="absolute inset-0 scale-110 rounded-[40px] bg-gradient-to-br from-yellow-200/40 via-purple-200/20 to-green-200/20 blur-3xl" />

            <Image
              src="/images/hero-crystal.png"
              alt="Crystal"
              width={620}
              height={620}
              priority
              className="
                relative
                z-10
                rounded-[32px]
                border
                border-white/50
                shadow-2xl
                object-cover
                transition-all
                duration-500
                hover:scale-105
                hover:rotate-1
              "
            />

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}