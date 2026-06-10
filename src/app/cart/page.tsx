"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

export default function CartPage() {

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCartStore();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = 0;

  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-24 text-center">

        <div className="text-7xl mb-6">
          🛒
        </div>

        <h1 className="text-4xl font-bold mb-4">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mb-8">
          Looks like you haven't added anything yet.
        </p>

        <Link
          href="/products"
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Continue Shopping
        </Link>

      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">

      <h1 className="text-4xl font-bold mb-10">
        Shopping Cart
      </h1>

      <div className="space-y-6">

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-6 border rounded-xl p-4"
          >
            <div className="relative h-24 w-24">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="96px"
                className="object-contain"
              />
            </div>

            <div className="flex-1">
              <h2 className="font-semibold">
                {item.title}
              </h2>

              <p className="text-gray-600">
                ${item.price}
              </p>
            </div>

            <div className="flex items-center gap-3">

              <button
                onClick={() => decreaseQuantity(item.id)}
                className="border px-3 py-1 rounded"
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => increaseQuantity(item.id)}
                className="border px-3 py-1 rounded"
              >
                +
              </button>

            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500"
            >
              Remove
            </button>

          </div>
        ))}

      </div>

      <div className="mt-10 border rounded-2xl p-6 bg-white shadow-sm">

        <h2 className="text-2xl font-bold mb-6">
          Order Summary
        </h2>

        <div className="space-y-3">

          <div className="flex justify-between">
            <span>Items</span>
            <span>{totalItems}</span>
          </div>

          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <hr />

          <div className="flex justify-between font-bold text-xl">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

        </div>

        <button className="w-full mt-6 bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
          Proceed To Checkout
        </button>

      </div>

    </section>
  );
}