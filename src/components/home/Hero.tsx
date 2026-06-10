import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full min-h-[90vh] flex items-center bg-gray-50">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-6">

          <span className="bg-black text-white px-4 py-2 rounded-full text-sm">
            New Collection 2026
          </span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Discover Modern Fashion For Everyone
          </h1>

          <p className="text-gray-600 text-lg">
            Explore trendy collections, premium quality products,
            and the latest styles crafted for modern lifestyles.
          </p>

          <div className="flex gap-4">

            <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
              Shop Now
            </button>

            <button className="border border-black px-6 py-3 rounded-lg hover:bg-black hover:text-white transition">
              Explore
            </button>

          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="flex justify-center">

          <div className="relative h-[500px] w-full">

            <Image
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b"
              alt="Fashion"
              fill
              className="object-cover rounded-2xl"
              priority
            />

          </div>

        </div>

      </div>

    </section>
  );
}