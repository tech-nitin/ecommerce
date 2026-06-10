"use client";

interface FilterBarProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const categories = [
  "all",
  "men's clothing",
  "women's clothing",
  "electronics",
  "jewelery",
];

export default function FilterBar({
  selectedCategory,
  setSelectedCategory,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3 mb-8">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-4 py-2 rounded-lg border ${
            selectedCategory === category
              ? "bg-black text-white"
              : "bg-white"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}