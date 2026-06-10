import ProductCard from "@/components/products/ProductCard";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({
  products,
}: FeaturedProductsProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <div className="mb-10">

        <h2 className="text-4xl font-bold">
          Featured Products
        </h2>

        <p className="text-gray-600 mt-2">
          Explore our latest collection.
        </p>

      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
          />
        ))}

      </div>

    </section>
  );
}