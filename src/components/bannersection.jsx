export default function FoodBanner() {
  return (
    <section id="about" className="py-10 bg-[#f5f5f5]">
      
      <div className="max-w-7xl mx-auto px-4">

        {/* Banner */}
        <div
          className="relative w-full h-[250px] md:h-[320px] lg:h-[380px] rounded-[20px] overflow-hidden bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop')",
          }}
        >

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Content */}
          <div className="relative z-10 px-6 md:px-12 max-w-2xl text-white">

            {/* Sub Title */}
            <p className="text-orange-400 uppercase tracking-[4px] text-xs md:text-sm mb-3">
              Delicious Food
            </p>

            {/* Title */}
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              Taste The Best <br />
              Food In Town
            </h2>

            {/* Description */}
            <p className="text-sm md:text-base text-gray-200 leading-7 mb-6">
              Fresh ingredients, premium taste and fast delivery
              for your perfect meal experience.
            </p>

            {/* Button */}
            <button className="bg-orange-500 hover:bg-orange-600 transition duration-300 px-6 py-3 rounded-full font-semibold">
              Order Now
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}