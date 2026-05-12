"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

export default function RecipeCategorySlider() {

  // =========================
  // STATES
  // =========================

  const [recipes, setRecipes] = useState([]);

  const [loading, setLoading] = useState(true);

  // =========================
  // FETCH API
  // =========================

  useEffect(() => {

    const fetchRecipes = async () => {

      try {

        // Cache Check
        const cachedRecipes =
          localStorage.getItem("recipesData");

        // Agar cache me data h
        if (cachedRecipes) {

          setRecipes(JSON.parse(cachedRecipes));

          setLoading(false);

          return;
        }

        // API Call
        const response = await fetch(
          "https://dummyjson.com/recipes?limit=12"
        );

        const data = await response.json();

        // Sirf needed data store
        const optimizedRecipes = data.recipes.map((item) => ({
          id: item.id,
          name: item.name,
          image: item.image,
        }));

        // Save Cache
        localStorage.setItem(
          "recipesData",
          JSON.stringify(optimizedRecipes)
        );

        // State Update
        setRecipes(optimizedRecipes);

      } catch (error) {

        console.log("API Error :", error);

      } finally {

        setLoading(false);
      }
    };

    fetchRecipes();

  }, []);

  // =========================
  // LOADING UI
  // =========================

  if (loading) {

    return (

      <section className="w-full py-16 bg-white">

        <div className="max-w-7xl mx-auto px-4">

          {/* Heading */}
          <div className="mb-10 text-center">

            <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-3">
              Popular Categories
            </p>

            <h2 className="text-black text-3xl md:text-5xl font-bold">
              Explore Recipes
            </h2>
          </div>

          {/* Skeleton */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-5">

            {[...Array(8)].map((_, index) => (

              <div
                key={index}
                className="flex flex-col items-center animate-pulse"
              >

                {/* Circle */}
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gray-200"></div>

                {/* Text */}
                <div className="w-20 h-4 bg-gray-200 rounded mt-4"></div>

              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // =========================
  // MAIN UI
  // =========================

  return (

    <section id="menu" className="w-full py-16 bg-white">

      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="mb-10 text-center">

          <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-3">
            Popular Categories
          </p>

          <h2 className="text-black text-3xl md:text-5xl font-bold">
            Explore Recipes
          </h2>
        </div>

        {/* Slider */}
        <Swiper
          spaceBetween={20}

          breakpoints={{

            // Mobile
            0: {
              slidesPerView: 3,
            },

            // Small Tablet
            640: {
              slidesPerView: 4,
            },

            // Tablet
            768: {
              slidesPerView: 5,
            },

            // Laptop
            1024: {
              slidesPerView: 6,
            },

            // Large Screen
            1400: {
              slidesPerView: 8,
            },
          }}
        >

          {recipes.map((item) => (

            <SwiperSlide key={item.id}>

              <div className="flex flex-col items-center text-center group cursor-pointer">

                {/* Image */}
                <div className="w-24 h-24 md:w-32 md:h-32 overflow-hidden rounded-full border-4 border-orange-500 p-1 transition duration-300 group-hover:scale-105">

                  <img
                    src={item.image}
                    alt={item.name}

                    // Lazy Loading
                    loading="lazy"

                    className="w-full h-full object-cover rounded-full"
                  />
                </div>

                {/* Title */}
                <h3 className="text-black mt-4 text-sm md:text-base font-semibold">
                  {item.name}
                </h3>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}