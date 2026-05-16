"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const ITEMS_PER_PAGE = 6;

const MenuSection = () => {
  const [menuItems, setMenuItems] = useState({
    starters: [],
    mains: [],
    desserts: [],
  });
  const [activeCategory, setActiveCategory] = useState("mains");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [sortBy, setSortBy] = useState("default");
  const [filterVeg, setFilterVeg] = useState(false);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const categories = {
    starters: "Starters",
    mains: "Main Courses",
    desserts: "Desserts",
  };

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch("https://dummyjson.com/recipes?limit=30");
        if (!response.ok) throw new Error("Failed to fetch menu");
        const data = await response.json();

        const starters = [];
        const mains = [];
        const desserts = [];

        data.recipes.forEach((recipe) => {
          const { mealType, tags, name, description, image, id, cuisine, prepTimeMinutes } = recipe;

          const recipeDescription =
            description || `A delicious ${cuisine} dish ready in ${prepTimeMinutes} minutes.`;

          const price = (id * 7 + 8) % 40 + 8;

          const isVeg =
            tags?.some((tag) => tag.toLowerCase().includes("vegetarian")) ||
            (!name.toLowerCase().includes("chicken") &&
              !name.toLowerCase().includes("beef") &&
              !name.toLowerCase().includes("fish") &&
              !name.toLowerCase().includes("pork"));

          const menuItem = {
            id,
            name,
            description: recipeDescription,
            price,
            priceFormatted: `$${price}`,
            image: image || "https://via.placeholder.com/400x300?text=No+Image",
            isVeg,
            cuisine,
            prepTime: prepTimeMinutes,
          };

          if (mealType?.includes("Dessert") || tags?.includes("Dessert")) {
            desserts.push(menuItem);
          } else if (
            mealType?.includes("Appetizer") ||
            mealType?.includes("Snack") ||
            mealType?.includes("Side Dish") ||
            tags?.includes("Appetizer")
          ) {
            starters.push(menuItem);
          } else if (
            mealType?.includes("Lunch") ||
            mealType?.includes("Dinner") ||
            tags?.includes("Main course")
          ) {
            mains.push(menuItem);
          } else {
            mains.push(menuItem);
          }
        });

        setMenuItems({ starters, mains, desserts });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  // Reset visible count when category/filter/sort changes
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [activeCategory, filterVeg, sortBy]);

  const getProcessedItems = (items) => {
    let processed = [...items];
    if (filterVeg) processed = processed.filter((item) => item.isVeg);
    if (sortBy === "priceLowHigh") processed.sort((a, b) => a.price - b.price);
    else if (sortBy === "priceHighLow") processed.sort((a, b) => b.price - a.price);
    else if (sortBy === "nameAsc") processed.sort((a, b) => a.name.localeCompare(b.name));
    return processed;
  };

  const allItems = getProcessedItems(menuItems[activeCategory] || []);
  const visibleItems = allItems.slice(0, visibleCount);
  const hasMore = visibleCount < allItems.length;

  // ── Loading skeleton ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto" />
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow overflow-hidden">
                  <div className="h-48 bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-gray-200 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ── Error state ───────────────────────────────────────────────────────────
  if (error) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container-custom text-center">
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg inline-block">
            <p>Error loading menu: {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ── Main render ───────────────────────────────────────────────────────────
  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">Our Signature Menu</h2>
        <p className="section-subtitle">
          Crafted with love using the finest ingredients, each dish tells a story of culinary passion.
        </p>

        {/* Category Tabs */}
        <div className="flex justify-center flex-wrap gap-3 mb-8">
          {Object.entries(categories).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === key
                  ? "bg-amber-600 text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-amber-100 shadow-sm"
              }`}
            >
              {label}
              <span className="ml-2 text-xs opacity-70">
                ({getProcessedItems(menuItems[key] || []).length})
              </span>
            </button>
          ))}
        </div>

        {/* Filter / Sort Bar — inline, no toggle button */}
        <div className="flex flex-wrap justify-center items-center gap-4 mb-8">
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-full px-4 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white shadow-sm"
          >
            <option value="default">Sort: Default</option>
            <option value="priceLowHigh">Price: Low to High</option>
            <option value="priceHighLow">Price: High to Low</option>
            <option value="nameAsc">Name: A to Z</option>
          </select>

          {/* Veg toggle */}
          <label className="flex items-center gap-2 cursor-pointer bg-white border border-gray-300 rounded-full px-4 py-2 shadow-sm hover:border-amber-500 transition-colors">
            <input
              type="checkbox"
              checked={filterVeg}
              onChange={(e) => setFilterVeg(e.target.checked)}
              className="w-4 h-4 accent-amber-600"
            />
            <span className="text-sm text-gray-700">Vegetarian only</span>
          </label>
        </div>

        {/* Cards Grid */}
        {visibleItems.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/recipe/${item.id}`}
                  className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {/* Veg badge */}
                    {item.isVeg && (
                      <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow">
                        🌿 Veg
                      </span>
                    )}
                    {/* Price badge */}
                    <span className="absolute top-3 right-3 bg-amber-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
                      {item.priceFormatted}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-5">
                    <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 flex-1">
                      {item.description}
                    </p>

                    {/* Meta row */}
                    <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {item.prepTime} min
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M3 21h18M9 3v18M15 3v18M3 9h18M3 15h18" />
                        </svg>
                        {item.cuisine}
                      </span>
                    </div>

                    {/* CTA */}
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-amber-600 text-sm font-semibold group-hover:underline">
                        View Details →
                      </span>
                      <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
                        {item.isVeg ? "Veg" : "Non-Veg"}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* View More / Show Less */}
            <div className="mt-10 text-center">
              {hasMore ? (
                <button
                  onClick={() => setVisibleCount((c) => c + ITEMS_PER_PAGE)}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  View More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  <span className="text-amber-200 text-sm font-normal">
                    ({allItems.length - visibleCount} remaining)
                  </span>
                </button>
              ) : allItems.length > ITEMS_PER_PAGE ? (
                <button
                  onClick={() => {
                    setVisibleCount(ITEMS_PER_PAGE);
                    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-gray-700 hover:bg-gray-800 text-white font-semibold rounded-full shadow-lg transition-all duration-300"
                >
                  <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  Show Less
                </button>
              ) : null}

              {/* Item count indicator */}
              <p className="mt-4 text-sm text-gray-400">
                Showing {visibleItems.length} of {allItems.length} dishes
              </p>
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🍽️</div>
            <p className="text-gray-500 text-lg">No dishes match your filters.</p>
            <button
              onClick={() => { setFilterVeg(false); setSortBy("default"); }}
              className="mt-4 text-amber-600 font-semibold underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;
