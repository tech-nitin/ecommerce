"use client";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { toast } from "sonner";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export default function ProductCard({
  id,
  title,
  price,
  image,
}: ProductCardProps) {
  const addToCart = useCartStore(
  (state) => state.addToCart
);
  return (
    <Link href={`/products/${id}`}>
      <div className="border rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">

        <div className="relative h-64 w-full">
          <Image
  src={image}
  alt={title}
  fill
  sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 25vw"
  className="object-cover"
/>
        </div>

        <div className="p-4 space-y-2">
          <h3 className="text-lg font-semibold line-clamp-1">
            {title}
          </h3>

          <p className="text-gray-600">
            ${price}
          </p>

          <button
  onClick={(e) => {
    e.preventDefault();

    addToCart({
  id,
  title,
  price,
  image,
});

toast.success("Added to cart!");
  }}
  className="w-full bg-black text-white py-2 rounded-lg"
>
  Add To Cart
</button>
        </div>

      </div>
    </Link>
  );
}