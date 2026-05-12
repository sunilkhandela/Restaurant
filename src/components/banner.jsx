export default function Banner() {
  return (
    <section
      className="relative w-full h-[90vh] bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
        <div className="max-w-2xl text-white">

          {/* Sub Text */}
          <p className="text-orange-400 uppercase tracking-[4px] text-sm md:text-base mb-3">
            Fresh & Delicious Food
          </p>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-5">
            Enjoy The Best <br /> Restaurant Experience
          </h1>

          {/* Description */}
          <p className="text-gray-300 text-base md:text-lg leading-7 mb-7">
            Discover mouth-watering dishes made with fresh ingredients.
            Experience premium dining with fast delivery and amazing taste.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 px-7 py-3 rounded-full font-semibold">
              Order Now
            </button>

            <button className="border border-white hover:bg-white hover:text-black transition-all duration-300 px-7 py-3 rounded-full font-semibold">
              View Menu
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}