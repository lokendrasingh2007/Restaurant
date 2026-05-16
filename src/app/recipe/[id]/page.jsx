import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Fetch a single recipe by ID from DummyJSON
async function getRecipe(id) {
  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    next: { revalidate: 3600 }, // cache for 1 hour
  });

  if (!res.ok) return null;
  return res.json();
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const recipe = await getRecipe(id);

  if (!recipe) {
    return { title: "Recipe Not Found - Flavor Haven" };
  }

  return {
    title: `${recipe.name} - Flavor Haven`,
    description: `${recipe.cuisine} dish ready in ${recipe.prepTimeMinutes} minutes.`,
  };
}

export default async function RecipeDetailPage({ params }) {
  const { id } = await params;
  const recipe = await getRecipe(id);

  if (!recipe) {
    return (
      <main>
        <Navbar solidBg />
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 pt-20">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Recipe Not Found</h1>
          <p className="text-gray-600 mb-8">Yeh recipe exist nahi karti ya remove ho gayi hai.</p>
          <Link href="/#menu" className="btn-primary">
            ← Menu Par Wapas Jao
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  // Simulate price (same logic as MenuSection)
  const price = (recipe.id * 7 + 8) % 40 + 8;

  const isVeg =
    recipe.tags?.some((tag) => tag.toLowerCase().includes("vegetarian")) ||
    (!recipe.name.toLowerCase().includes("chicken") &&
      !recipe.name.toLowerCase().includes("beef") &&
      !recipe.name.toLowerCase().includes("fish") &&
      !recipe.name.toLowerCase().includes("pork"));

  return (
    <main className="bg-gray-50 min-h-screen">
      <Navbar solidBg />

      {/* Hero Image — pt-16/20 to clear fixed navbar */}
      <div className="relative w-full pt-16 md:pt-20">
        <div className="relative h-72 md:h-[420px] overflow-hidden">
          <Image
            src={recipe.image}
            alt={recipe.name}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent flex items-end">
            <div className="container-custom pb-8">
              <Link
                href="/#menu"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm mb-3 transition-colors"
              >
                ← Menu Par Wapas Jao
              </Link>
              <h1 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg">{recipe.name}</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left: Main Details */}
          <div className="lg:col-span-2 space-y-8">

            {/* Tags & Badges */}
            <div className="flex flex-wrap gap-2">
              {isVeg && (
                <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
                  🌿 Vegetarian
                </span>
              )}
              {recipe.tags?.map((tag) => (
                <span
                  key={tag}
                  className="bg-amber-100 text-amber-700 text-sm px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Dish ke Baare Mein</h2>
              <p className="text-gray-600 leading-relaxed">
                {recipe.name} ek {recipe.cuisine} dish hai jo {recipe.prepTimeMinutes} minute mein
                taiyar hoti hai. Iska difficulty level{" "}
                <span className="font-semibold text-amber-600">{recipe.difficulty}</span> hai.
              </p>
            </div>

            {/* Ingredients */}
            {recipe.ingredients?.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Ingredients</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {recipe.ingredients.map((ingredient, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Instructions */}
            {recipe.instructions?.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Banane Ka Tarika</h2>
                <ol className="space-y-4">
                  {recipe.instructions.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="shrink-0 w-8 h-8 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center text-sm">
                        {i + 1}
                      </span>
                      <p className="text-gray-700 leading-relaxed pt-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          {/* Right: Info Card */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="text-4xl font-bold text-amber-600 mb-6">${price}</div>

              <div className="space-y-4 text-sm text-gray-700">
                <div className="flex justify-between border-b pb-3">
                  <span className="font-semibold">Cuisine</span>
                  <span>{recipe.cuisine}</span>
                </div>
                <div className="flex justify-between border-b pb-3">
                  <span className="font-semibold">Prep Time</span>
                  <span>⏱️ {recipe.prepTimeMinutes} min</span>
                </div>
                <div className="flex justify-between border-b pb-3">
                  <span className="font-semibold">Cook Time</span>
                  <span>🍳 {recipe.cookTimeMinutes} min</span>
                </div>
                <div className="flex justify-between border-b pb-3">
                  <span className="font-semibold">Servings</span>
                  <span>🍽️ {recipe.servings} log</span>
                </div>
                <div className="flex justify-between border-b pb-3">
                  <span className="font-semibold">Difficulty</span>
                  <span
                    className={`font-semibold ${
                      recipe.difficulty === "Easy"
                        ? "text-green-600"
                        : recipe.difficulty === "Medium"
                        ? "text-amber-600"
                        : "text-red-600"
                    }`}
                  >
                    {recipe.difficulty}
                  </span>
                </div>
                <div className="flex justify-between border-b pb-3">
                  <span className="font-semibold">Calories</span>
                  <span>🔥 {recipe.caloriesPerServing} kcal</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Rating</span>
                  <span>⭐ {recipe.rating} ({recipe.reviewCount} reviews)</span>
                </div>
              </div>

              <Link
                href="/#menu"
                className="mt-6 block text-center btn-primary"
              >
                ← Menu Par Wapas Jao
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
