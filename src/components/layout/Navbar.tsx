"use client";

import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function Navbar() {
  const cart = useCartStore((state) => state.cart);

const totalItems = cart.reduce(
  (sum, item) => sum + item.quantity,
  0
);
  return (
    <nav className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

  <Link href="/" className="text-2xl font-bold">
    MyStore
  </Link>

  <div className="flex items-center gap-8">

    <Link href="/">Home</Link>

    <Link href="/products">
      Products
    </Link>

    <Link href="/about">
      About
    </Link>

    <Link href="/cart" className="relative">
      🛒 Cart

      {totalItems > 0 && (
        <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
          {totalItems}
        </span>
      )}
    </Link>

  </div>

</div>
    </nav>
  );
}