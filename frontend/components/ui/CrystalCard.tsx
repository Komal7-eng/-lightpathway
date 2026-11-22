"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";

type Crystal = {
  name: string;
  image: string;
  chakra: string;
  price: string;
  rating: number;
  description: string;
};

export default function CrystalCard({
  crystal,
}: {
  crystal: Crystal;
}) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl border border-white/50 bg-white/70 shadow-xl backdrop-blur transition-all duration-300 hover:shadow-2xl"
    >
      {/* Wishlist */}
      <div className="flex justify-end p-4">
        <button className="rounded-full bg-white p-2 shadow-md transition hover:bg-pink-50">
          <Heart
            size={18}
            className="text-gray-500 transition group-hover:text-pink-500"
          />
        </button>
      </div>

      {/* Crystal Image */}
      <div className="relative mx-auto flex h-56 w-56 items-center justify-center">
        <motion.div
          whileHover={{ scale: 1.08, rotate: 2 }}
          transition={{ duration: 0.4 }}
        >
          <Image
            src={crystal.image}
            alt={crystal.name}
            width={220}
            height={220}
            className="object-contain drop-shadow-2xl"
          />
        </motion.div>
      </div>

      {/* Content */}
      <div className="space-y-4 p-6">
        <span className="rounded-full bg-[#F3E8C8] px-3 py-1 text-xs font-medium text-[#8B6A2B]">
          {crystal.chakra}
        </span>

        <h3 className="text-2xl font-semibold text-gray-900">
          {crystal.name}
        </h3>

        <div className="flex items-center gap-2">
          <Star
            size={18}
            className="fill-yellow-400 text-yellow-400"
          />
          <span className="font-medium">{crystal.rating}</span>
        </div>

        <p className="text-sm leading-6 text-gray-600">
          {crystal.description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold text-[#C8A96A]">
            {crystal.price}
          </span>

          <button className="flex items-center gap-2 rounded-full bg-black px-5 py-3 text-white transition hover:scale-105 hover:bg-[#C8A96A]">
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}