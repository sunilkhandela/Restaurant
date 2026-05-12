"use client";

import { useEffect, useState } from "react";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Grid } from "swiper/modules";

// Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";

export default function ProductSection() {

  // =========================
  // STATE
  // =========================

  // Products Store
  const [products, setProducts] = useState([]);

  // Loading State
  const [loading, setLoading] = useState(true);

  // =========================
  // API FETCH
  // =========================

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        // =========================
        // CACHE CHECK
        // =========================

        const cachedProducts = localStorage.getItem("products");

        // Agar cache me data mil gaya
        if (cachedProducts) {

          // JSON ko normal array me convert
          setProducts(JSON.parse(cachedProducts));

          // Loading stop
          setLoading(false);

          return;
        }

        // =========================
        // API CALL
        // =========================

        const response = await fetch(
          "https://dummyjson.com/products?limit=20"
        );

        const data = await response.json();

        // =========================
        // SAVE CACHE
        // =========================

        localStorage.setItem(
          "products",
          JSON.stringify(data.products)
        );

        // State me data store
        setProducts(data.products);

      } catch (error) {

        console.log("API Error :", error);

      } finally {

        // Loading stop
        setLoading(false);
      }
    };

    fetchProducts();

  }, []);

  // =========================
  // LOADING UI
  // =========================

  if (loading) {

    return (

      <section className="py-20 bg-[#f5f5f5]">

        <div className="max-w-7xl mx-auto px-4">

          <div className="grid grid-cols-2 md:grid-cols-5 gap-5">

            {[...Array(10)].map((_, index) => (

              <div
                key={index}
                className="bg-white rounded-3xl p-4 animate-pulse"
              >

                {/* Image Skeleton */}
                <div className="w-full h-56 bg-gray-200 rounded-2xl"></div>

                {/* Title Skeleton */}
                <div className="h-4 bg-gray-200 rounded mt-4"></div>

                {/* Description Skeleton */}
                <div className="h-4 bg-gray-200 rounded mt-2 w-[80%]"></div>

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

    <section className="py-20 bg-[#f5f5f5] overflow-hidden">

      <div className="max-w-7xl mx-auto px-4">

        {/* =========================
            TOP SECTION
        ========================== */}

        <div className="flex items-center justify-between mb-10">

          {/* Left Content */}
          <div>

            <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-2">
              Trending Products
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-black">
              Popular Products
            </h2>

          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-4">

            {/* Previous */}
            <button className="custom-prev w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-black text-xl hover:scale-110 transition">

              ←

            </button>

            {/* Next */}
            <button className="custom-next w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-black text-xl hover:scale-110 transition">

              →

            </button>

          </div>
        </div>

        {/* =========================
            SWIPER
        ========================== */}

        <Swiper

          // Swiper Modules
          modules={[Navigation, Grid]}

          // Gap Between Slides
          spaceBetween={20}

          // Navigation Buttons
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}

          // Responsive Breakpoints
          breakpoints={{

                // Mobile
                0: {
                slidesPerView: 2,

                grid: {
                    rows: 2,
                    fill: "row",
                },
                },

                // Tablet
                768: {
                slidesPerView: 3,

                grid: {
                    rows: 2,
                    fill: "row",
                },
                },

                // Laptop
                1024: {
                slidesPerView: 5,

                grid: {
                    rows: 2,
                    fill: "row",
                },
                },
            }}
        >

          {/* =========================
              PRODUCTS LOOP
          ========================== */}

          {products.map((item) => (

            <SwiperSlide key={item.id}>

              {/* Card */}
              <div className="bg-white rounded-3xl p-4 group hover:-translate-y-2 transition duration-300">

                {/* Product Image */}
                <div className="overflow-hidden rounded-2xl bg-[#f2f2f2]">

                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
                  />

                </div>

                {/* Content */}
                <div className="pt-5">

                  {/* Title */}
                  <h3 className="text-lg font-semibold line-clamp-1">

                    {item.title}

                  </h3>

                  {/* Description */}
                  <p className="text-gray-500 text-sm mt-2 line-clamp-2">

                    {item.description}

                  </p>

                 <div className="flex items-center justify-between mt-5 gap-2">

                    {/* Price */}
                        <span className="text-orange-500 text-[12px] md:text-[18px] font-bold">

                            ${item.price}

                        </span>

                        {/* Button */}
                        <button className="bg-black text-white px-3 md:px-5 py-2 rounded-full text-[12px] md:text-sm hover:bg-orange-500 transition whitespace-nowrap">

                            Add To Cart

                        </button>

                </div>

                </div>

              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}