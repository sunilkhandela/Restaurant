 export default function ContactForm() {
  return (
    <section id="contact" className="py-20 bg-[#f5f5f5]">

      <div className="max-w-7xl mx-auto px-4">

        {/* Main Box */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-[30px] overflow-hidden shadow-xl">

          {/* =========================
              LEFT CONTENT
          ========================= */}

          <div className="bg-black text-white p-8 md:p-14 flex flex-col justify-center">

            {/* Sub Title */}
            <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-4">
              Contact Us
            </p>

            {/* Title */}
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              Let’s Talk About <br />
              Delicious Food
            </h2>

            {/* Description */}
            <p className="text-gray-300 leading-7 mb-10">
              Have questions, feedback or want to book a table?
              Fill out the form and our team will contact you shortly.
            </p>

            {/* Contact Info */}
            <div className="space-y-5">

              {/* Address */}
              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-xl">
                  📍
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Address
                  </h3>

                  <p className="text-gray-400">
                    Jaipur, Rajasthan, India
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-xl">
                  📞
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Phone
                  </h3>

                  <p className="text-gray-400">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-xl">
                  ✉
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Email
                  </h3>

                  <p className="text-gray-400">
                    support@foodiehub.com
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* =========================
              RIGHT FORM
          ========================= */}

          <div className="p-8 md:p-14">

            {/* Heading */}
            <div className="mb-8">

              <p className="text-orange-500 uppercase tracking-[4px] text-sm mb-3">
                Send Message
              </p>

              <h2 className="text-3xl md:text-4xl font-bold">
                Get In Touch
              </h2>

            </div>

            {/* Form */}
            <form className="space-y-6">

              {/* Name */}
              <div>

                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full h-14 px-5 rounded-xl border border-gray-300 outline-none focus:border-orange-500 transition"
                />
              </div>

              {/* Email */}
              <div>

                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full h-14 px-5 rounded-xl border border-gray-300 outline-none focus:border-orange-500 transition"
                />
              </div>

              {/* Phone */}
              <div>

                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>

                <input
                  type="text"
                  placeholder="Enter your phone number"
                  className="w-full h-14 px-5 rounded-xl border border-gray-300 outline-none focus:border-orange-500 transition"
                />
              </div>

              {/* Message */}
              <div>

                <label className="block text-sm font-medium mb-2">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full p-5 rounded-xl border border-gray-300 outline-none focus:border-orange-500 transition resize-none"
                ></textarea>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 transition duration-300 text-white px-8 py-4 rounded-full font-semibold"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}