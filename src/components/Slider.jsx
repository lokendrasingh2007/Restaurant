"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const Slider = () => {
  const [slides, setSlides] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Fetch restaurant food images from DummyJSON API
  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const response = await fetch("https://dummyjson.com/recipes?limit=8");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();

        // Map recipe data to slide format
        const formattedSlides = data.recipes.map((recipe) => ({
          id: recipe.id,
          image: recipe.image, // high‑res food photo
          title: recipe.name,
          description: `A delicious ${recipe.cuisine} dish – ${recipe.ingredients
            .slice(0, 3)
            .join(", ")}. Ready in ${recipe.prepTimeMinutes} min.`,
        }));
        setSlides(formattedSlides);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchSlides();
  }, []);

  // Auto‑slide every 5 seconds
  useEffect(() => {
    if (!isAutoPlaying || slides.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
  };

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="container-custom text-center">
          <div className="animate-pulse">
            <div className="h-96 bg-gray-200 rounded-xl mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 bg-white">
        <div className="container-custom text-center text-red-500">
          <p>Error loading slider: {error}</p>
        </div>
      </section>
    );
  }

  if (slides.length === 0) return null;

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <h2 className="section-title">Featured Gallery</h2>
        <p className="section-subtitle">
          Discover our culinary artistry through these stunning visuals
        </p>

        <div className="relative overflow-hidden rounded-2xl shadow-2xl">
          {/* Slide Container */}
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="w-full shrink-0 relative h-96 md:h-[500px]"
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 md:p-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    {slide.title}
                  </h3>
                  <p className="text-white/90 text-sm md:text-base max-w-2xl">
                    {slide.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
            aria-label="Previous slide"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
            aria-label="Next slide"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex
                    ? "bg-white w-4"
                    : "bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slider;