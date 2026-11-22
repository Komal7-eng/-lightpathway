"use client";

import Link from "next/link";
import { Moon, ShoppingBag } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/60 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-3xl font-bold tracking-wide">
          LightPathWay
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/healing">Healing</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <button className="rounded-full p-2 hover:bg-stone-100">
            <Moon size={20} />
          </button>

          <button className="rounded-full bg-black p-3 text-white hover:bg-neutral-800">
            <ShoppingBag size={18} />
          </button>
        </div>
      </nav>
    </header>
  );
}