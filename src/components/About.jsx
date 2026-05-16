"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const About = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipeImages = async () => {
      try {
        const response = await fetch("https://dummyjson.com/recipes?limit=10");
        if (!response.ok) throw new Error("Failed to fetch images");
        const data = await response.json();
        // Take first 4 recipe images for the collage
        const recipeImages = data.recipes.slice(0, 4).map(recipe => recipe.image);
        setImages(recipeImages);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipeImages();
  }, []);

  if (loading) {
    return (
      <section id="about" className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-4 animate-pulse">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-lg w-full h-64"></div>
              ))}
            </div>
            <div className="space-y-6">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="h-12 bg-gray-200 rounded w-3/4"></div>
              <div className="h-24 bg-gray-200 rounded"></div>
              <div className="h-24 bg-gray-200 rounded"></div>
              <div className="flex gap-8">
                <div className="h-16 w-20 bg-gray-200 rounded"></div>
                <div className="h-16 w-20 bg-gray-200 rounded"></div>
                <div className="h-16 w-20 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="about" className="py-20 bg-white">
        <div className="container-custom text-center text-red-500">
          <p>Error loading images: {error}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image collage from API */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {images.length >= 4 && (
                <>
                  <div className="relative w-full h-64 rounded-lg shadow-md overflow-hidden">
                    <Image src={images[0]} alt="Signature dish 1" fill className="object-cover" />
                  </div>
                  <div className="relative w-full h-64 rounded-lg shadow-md overflow-hidden mt-8">
                    <Image src={images[1]} alt="Signature dish 2" fill className="object-cover" />
                  </div>
                  <div className="relative w-full h-64 rounded-lg shadow-md overflow-hidden -mt-8">
                    <Image src={images[2]} alt="Signature dish 3" fill className="object-cover" />
                  </div>
                  <div className="relative w-full h-64 rounded-lg shadow-md overflow-hidden">
                    <Image src={images[3]} alt="Signature dish 4" fill className="object-cover" />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Text content remains unchanged */}
          <div className="space-y-6">
            <div>
              <span className="text-amber-600 font-semibold uppercase tracking-wide">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4 text-gray-800">
                A Culinary Journey Since <span className="text-amber-600">2015</span>
              </h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Nestled in the heart of the city, Flavor Haven began with a simple vision: to create a space
              where exceptional food meets warm hospitality. Our chefs bring years of experience and a
              passion for innovation to every dish.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We source ingredients from local farmers and sustainable suppliers, ensuring each plate
              celebrates seasonal flavors.
            </p>
            <div className="flex items-center space-x-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-amber-600">8+</div>
                <div className="text-gray-500">Years</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-amber-600">50+</div>
                <div className="text-gray-500">Team</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-amber-600">10K+</div>
                <div className="text-gray-500">Customers</div>
              </div>
            </div>
            <a href="#contact" className="inline-block btn-primary">
              Visit Us Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;