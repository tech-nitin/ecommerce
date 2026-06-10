import Image from "next/image";
import Link from "next/link";

interface ProductPageProps {
  params: {
    id: string;
  };
}

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

async function getSingleProduct(id: string): Promise<Product> {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getSingleProduct(params.id);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <Link
  href="/"
  className="inline-block mb-8 text-gray-600 hover:text-black"
>
  ← Back to Products
</Link>
      <div className="grid md:grid-cols-2 gap-12">
        {/* IMAGE */}
        <div className="relative h-[500px] bg-white rounded-2xl p-10 shadow-md border">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width:768px) 100vw, 50vw"
            className="object-contain"
          />
        </div>

        {/* CONTENT */}
        <div className="space-y-6">
          <span className="inline-block bg-gray-100 px-3 py-1 rounded-full text-sm">
            {product.category}
          </span>

          <h1 className="text-4xl font-bold">{product.title}</h1>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          <p className="text-3xl font-bold">${product.price}</p>

          <div className="flex items-center gap-2">
            <span className="text-yellow-500">⭐ {product.rating.rate}</span>

            <span className="text-gray-500">
              ({product.rating.count} reviews)
            </span>
          </div>

          

          <div className="flex gap-4">
            <button className="bg-black text-white px-6 py-3 rounded-lg">
              Add to Cart
            </button>

            <button className="border border-black px-6 py-3 rounded-lg">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
