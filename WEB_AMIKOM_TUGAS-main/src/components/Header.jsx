import { useState } from "react";
import { useCart } from "../CartContext";
import { NavLink } from "react-router-dom";

function Header({ onSearch }) {
  const { totalItems } = useCart();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSearch) {
      onSearch({
        query,
        category,
        priceRange,
      });
    }
  };

  const navClass = ({ isActive }) =>
    `px-5 py-2 rounded-full font-semibold transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-[#5A2E0C] shadow-lg"
        : "text-white hover:bg-white/10 hover:scale-105"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#6F3C16]/95 backdrop-blur-lg border-b border-amber-700 shadow-xl">

      <div className="max-w-7xl mx-auto px-6 py-4">

        {/* ================= TOP HEADER ================= */}

        <div className="flex items-center justify-between">

          {/* LOGO */}

          <div className="flex items-center gap-4">

            <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center shadow-lg">

              <span className="text-3xl">
                ☕
              </span>

            </div>

            <div>

              <h1 className="text-3xl font-extrabold tracking-wide text-white font-serif">
                Kopi Nusantara
              </h1>

              <p className="text-sm text-amber-300">
                Premium Coffee Shop
              </p>

            </div>

          </div>

          {/* MENU */}

          <div className="flex items-center gap-6">

            <nav className="flex items-center gap-2">

              <NavLink
                to="/"
                className={navClass}
              >
                Home
              </NavLink>

              <NavLink
                to="/menu"
                className={navClass}
              >
                Menu
              </NavLink>

              <NavLink
                to="/about"
                className={navClass}
              >
                About
              </NavLink>

              <NavLink
                to="/blog"
                className={navClass}
              >
                Blog
              </NavLink>

              <NavLink
                to="/orders"
                className={navClass}
              >
                Orders
              </NavLink>

            </nav>

            {/* CART */}

            <NavLink
              to="/cart"
              className="relative"
            >

              <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-400 hover:text-[#5A2E0C] transition-all duration-300 shadow">

                <span className="text-2xl">
                  🛒
                </span>

              </div>

              {totalItems > 0 && (

                <span
                  className="
                  absolute
                  -top-2
                  -right-2
                  w-6
                  h-6
                  rounded-full
                  bg-red-600
                  text-white
                  text-xs
                  font-bold
                  flex
                  items-center
                  justify-center
                  ring-2
                  ring-white
                  shadow-lg
                  "
                >
                  {totalItems}
                </span>

              )}

            </NavLink>

          </div>

        </div>

        {/* ================= SEARCH BAR ================= */}

        <form
          onSubmit={handleSubmit}
          className="
          mt-5
          bg-white
          rounded-2xl
          shadow-xl
          p-4
          flex
          flex-wrap
          gap-3
          items-center
          "
        >
                    {/* SEARCH */}

          <div className="flex-1 min-w-[280px]">

            <input
              type="text"
              placeholder="☕ Cari kopi favorit kamu..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="
              w-full
              rounded-xl
              border
              border-gray-200
              px-5
              py-3
              text-gray-700
              outline-none
              transition-all
              duration-300
              focus:border-amber-500
              focus:ring-4
              focus:ring-amber-200
              "
            />

          </div>

          {/* CATEGORY */}

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="
            rounded-xl
            border
            border-gray-200
            px-4
            py-3
            text-gray-700
            outline-none
            transition-all
            duration-300
            focus:border-amber-500
            focus:ring-4
            focus:ring-amber-200
            "
          >
            <option value="all">☕ Semua Kategori</option>
            <option value="espresso">Espresso</option>
            <option value="manual-brew">Manual Brew</option>
            <option value="frappe">Frappe</option>
            <option value="non-coffee">Non Coffee</option>
          </select>

          {/* PRICE */}

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="
            rounded-xl
            border
            border-gray-200
            px-4
            py-3
            text-gray-700
            outline-none
            transition-all
            duration-300
            focus:border-amber-500
            focus:ring-4
            focus:ring-amber-200
            "
          >
            <option value="all">💰 Semua Harga</option>
            <option value="cheap">Di bawah Rp25.000</option>
            <option value="mid">Rp25.000 - Rp40.000</option>
            <option value="premium">Di atas Rp40.000</option>
          </select>

          {/* BUTTON */}

          <button
            type="submit"
            className="
            px-8
            py-3
            rounded-xl
            bg-gradient-to-r
            from-amber-500
            to-orange-500
            text-white
            font-bold
            shadow-lg
            hover:shadow-2xl
            hover:scale-105
            transition-all
            duration-300
            "
          >
            🔍 Cari
          </button>
                  </form>

        {/* ================= FOOTER HEADER ================= */}

        <div className="mt-4 flex flex-wrap justify-between items-center text-sm text-amber-200">

          <div className="flex gap-6">

            <span className="hover:text-white transition cursor-pointer">
              📍 Magelang, Indonesia
            </span>

            <span className="hover:text-white transition cursor-pointer">
              ☎ +62 812-3456-7890
            </span>

            <span className="hover:text-white transition cursor-pointer">
              ✉ kopinusantara@gmail.com
            </span>

          </div>

          <div className="mt-2 md:mt-0">

            <span className="italic">
              "Every Cup Tells a Story"
            </span>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Header;