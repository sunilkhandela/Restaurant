"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

// Swiper CSS
import "swiper/css";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Amazing food quality and super fast delivery. I really loved the taste and packaging.",
    rating: 5,
  },

  {
    id: 2,
    name: "Priya Verma",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "One of the best restaurant experiences I’ve had recently.",
    rating: 4,
  },

  {
    id: 3,
    name: "Aman Singh",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    review:
      "The burgers were juicy and delicious.",
    rating: 3,
  },

  {
    id: 4,
    name: "Sneha Patel",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Excellent customer service and fresh ingredients.",
    rating: 5,
  },

  {
    id: 5,
    name: "Vikas Yadav",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    review:
      "Loved the desserts and presentation.",
    rating: 4,
  },

  {
    id: 6,
    name: "Neha Kapoor",
    image: "https://randomuser.me/api/portraits/women/21.jpg",
    review:
      "Affordable prices with amazing taste.",
    rating: 5,
  },
];

export default function TestimonialSection() {

  return (

    <section className="py-20 bg-[#f5f5f5] overflow-hidden">

      {/* =========================
          HEADING
      ========================= */}

      <div className="max-w-7xl mx-auto px-4 text-center mb-14">

        <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-3">
          Testimonials
        </p>

        <h2 className="text-3xl md:text-5xl font-bold">
          What Our Customers Say
        </h2>

      </div>

      {/* =========================
          TOP SLIDER
          RIGHT TO LEFT
      ========================= */}

      <Swiper
        modules={[Autoplay]}

        loop={true}

        speed={4000}

        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}

        allowTouchMove={false}

        spaceBetween={20}

        breakpoints={{

          // Mobile
          0: {
            slidesPerView: 1.2,
          },

          // Tablet
          640: {
            slidesPerView: 2,
          },

          // Desktop
          1024: {
            slidesPerView: 3,
          },
        }}

        className="mb-6"
      >

        {testimonials.map((item) => (

          <SwiperSlide key={item.id}>

            {/* Card */}
            <div className="bg-white rounded-[20px] p-6 shadow-lg h-full mb-2">

              {/* User */}
              <div className="flex items-center gap-4 mb-5">

                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover"
                />

                {/* Content */}
                <div>

                  {/* Name */}
                  <h3 className="text-lg font-semibold">
                    {item.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex gap-1 mt-1">

                    {[1, 2, 3, 4, 5].map((star) => (

                      <span
                        key={star}
                        className={`text-xl ${
                          star <= item.rating
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-7">
                {item.review}
              </p>

            </div>

          </SwiperSlide>
        ))}
      </Swiper>

      {/* =========================
          BOTTOM SLIDER
          LEFT TO RIGHT
      ========================= */}

      <Swiper
        modules={[Autoplay]}

        loop={true}

        speed={4000}

        autoplay={{
          delay: 0,

          // Opposite Direction
          reverseDirection: true,

          disableOnInteraction: false,
        }}

        allowTouchMove={false}

        spaceBetween={20}

        breakpoints={{

          // Mobile
          0: {
            slidesPerView: 1.2,
          },

          // Tablet
          640: {
            slidesPerView: 2,
          },

          // Desktop
          1024: {
            slidesPerView: 3,
          },
        }}
      >

        {testimonials.map((item) => (

          <SwiperSlide key={item.id}>

            {/* Card */}
            <div className="bg-white rounded-[20px] p-6 shadow-lg h-full mb-2">

              {/* User */}
              <div className="flex items-center gap-4 mb-5">

                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover"
                />

                {/* Content */}
                <div className="text-left">

                  {/* Name */}
                  <h3 className="text-lg font-semibold">
                    {item.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex gap-1 mt-1">

                    {[1, 2, 3, 4, 5].map((star) => (

                      <span
                        key={star}
                        className={`text-xl ${
                          star <= item.rating
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-7 text-left">
                {item.review}
              </p>

            </div>

          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}