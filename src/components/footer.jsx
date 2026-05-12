export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-8">

      <div className="max-w-7xl mx-auto px-4">

        {/* =========================
            TOP SECTION
        ========================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">

          {/* Logo + About */}
          <div>

            {/* Logo */}
            <h2 className="text-3xl font-bold mb-5">
              Foodie<span className="text-orange-500">Hub</span>
            </h2>

            {/* Description */}
            <p className="text-gray-400 leading-7 mb-6">
              Experience delicious food with premium quality ingredients and fast delivery service.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 transition duration-300 flex items-center justify-center"
              >
                <span>F</span>
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 transition duration-300 flex items-center justify-center"
              >
                <span>I</span>
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 transition duration-300 flex items-center justify-center"
              >
                <span>T</span>
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-orange-500 transition duration-300 flex items-center justify-center"
              >
                <span>Y</span>
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover:text-orange-500 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#menu"
                  className="hover:text-orange-500 transition"
                >
                  Menu
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-orange-500 transition"
                >
                  Contact
                </a>
              </li>

            </ul>
          </div>

          {/* Services */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Services
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition"
                >
                  Online Order
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition"
                >
                  Table Booking
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition"
                >
                  Fast Delivery
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="hover:text-orange-500 transition"
                >
                  Catering
                </a>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Contact Info
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                📍 Jaipur, Rajasthan, India
              </li>

              <li>
                📞 +91 98765 43210
              </li>

              <li>
                ✉ support@foodiehub.com
              </li>

              <li>
                ⏰ Open : 9 AM - 11 PM
              </li>

            </ul>
          </div>
        </div>

        {/* =========================
            BOTTOM SECTION
        ========================= */}

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-5">

          {/* Copyright */}
          <p className="text-gray-500 text-sm text-center md:text-left">
            © 2026 FoodieHub. All Rights Reserved.
          </p>

          {/* Bottom Links */}
          <div className="flex items-center gap-6 text-sm text-gray-500">

            <a
              href="#"
              className="hover:text-orange-500 transition"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-orange-500 transition"
            >
              Terms & Conditions
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
}