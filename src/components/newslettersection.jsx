export default function NewsletterSection() {
  return (
    <section className="py-20 bg-[#f5f5f5]">

      <div className="max-w-7xl mx-auto px-4">

        {/* Main Box */}
        <div className="relative overflow-hidden rounded-[30px] bg-black px-6 py-14 md:px-14 md:py-20">

          {/* Background Blur Circle */}
          <div className="absolute top-[-80px] left-[-80px] w-[220px] h-[220px] bg-orange-500/20 rounded-full blur-3xl"></div>

          <div className="absolute bottom-[-100px] right-[-100px] w-[260px] h-[260px] bg-orange-500/20 rounded-full blur-3xl"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">

            {/* Left Content */}
            <div className="max-w-2xl text-center lg:text-left">

              {/* Sub Title */}
              <p className="text-orange-400 uppercase tracking-[4px] text-sm mb-4">
                Newsletter
              </p>

              {/* Title */}
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
                Subscribe For <br />
                Exclusive Offers
              </h2>

              {/* Description */}
              <p className="text-gray-300 text-base md:text-lg leading-7">
                Get special discounts, delicious recipes and latest food updates directly in your inbox.
              </p>

            </div>

            {/* Right Form */}
            <div className="w-full max-w-xl">

             <form
                    class="bg-white rounded-3xl sm:rounded-full p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shadow-2xl w-full max-w-xl mx-auto"
                    >
                    
                    <input
                        type="email"
                        placeholder="Enter your email"
                        class="flex-1 px-5 py-4 rounded-2xl sm:rounded-full outline-none text-black w-full"
                    />

                    <button
                        type="submit"
                        class="bg-orange-500 hover:bg-orange-600 transition duration-300 text-white font-semibold px-8 py-4 rounded-2xl sm:rounded-full w-full sm:w-auto"
                    >
                        Subscribe Now
                    </button>

                    </form>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}