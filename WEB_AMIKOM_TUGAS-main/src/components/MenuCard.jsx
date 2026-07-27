import { useState } from "react";
import { useCart } from "../CartContext";

const MenuCard = ({ item }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const { addToCart } = useCart();

  const categoryLabel = {
    espresso: "Espresso",
    "manual-brew": "Manual Brew",
    frappe: "Frappe",
    "non-coffee": "Non Coffee",
  };

  const handleAddToCart = () => {
    addToCart(item);

    setAddedToCart(true);

    setTimeout(() => {
      setAddedToCart(false);
    }, 1500);
  };

  return (
    <div
      className="
      group
      bg-white
      rounded-3xl
      overflow-hidden
      shadow-lg
      hover:shadow-2xl
      transition-all
      duration-500
      hover:-translate-y-2
      border
      border-amber-100
      "
    >

      {/* IMAGE */}

      <div className="relative h-64 overflow-hidden">

        <img
          src={item.image}
          alt={item.name}
          className="
          w-full
          h-full
          object-cover
          transition-transform
          duration-700
          group-hover:scale-110
          "
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/600x400/d9993a/ffffff?text=Coffee";
          }}
        />

        {/* Overlay */}

        <div
          className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/60
          via-black/10
          to-transparent
          "
        />

        {/* Popular */}

        {item.popular && (
          <div
            className="
            absolute
            top-4
            left-4
            bg-gradient-to-r
            from-yellow-400
            to-amber-500
            text-white
            px-3
            py-1
            rounded-full
            text-xs
            font-bold
            shadow-lg
            "
          >
            ⭐ Best Seller
          </div>
        )}

        {/* Wishlist */}

        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="
          absolute
          top-4
          right-4
          w-11
          h-11
          rounded-full
          bg-white/90
          backdrop-blur-md
          shadow-lg
          flex
          items-center
          justify-center
          hover:scale-110
          transition
          "
        >
          <span className="text-xl">
            {isWishlisted ? "❤️" : "🤍"}
          </span>
        </button>

        {/* Nama di gambar */}

        <div className="absolute bottom-5 left-5 text-white">

          <h3 className="text-2xl font-bold drop-shadow-lg">
            {item.name}
          </h3>

          <p className="text-sm opacity-90">
            Freshly Brewed Coffee
          </p>

        </div>

      </div>

      {/* CONTENT */}

      <div className="p-6">

                {/* CATEGORY + RATING */}

        <div className="flex items-center justify-between mb-4">

          <span
            className="
            px-3
            py-1
            rounded-full
            bg-amber-50
            text-amber-700
            text-xs
            font-semibold
            border
            border-amber-200
            "
          >
            ☕ {categoryLabel[item.category] || item.category}
          </span>

          <div className="flex items-center gap-1">

            <span className="text-yellow-500">
              ⭐
            </span>

            <span className="font-semibold text-gray-700">
              {item.rating}
            </span>

          </div>

        </div>

        {/* DESCRIPTION */}

        <p
          className="
          text-gray-500
          leading-relaxed
          text-sm
          min-h-[50px]
          line-clamp-2
          "
        >
          {item.description}
        </p>

        {/* PRICE */}

        <div className="mt-6">

          <div className="text-xs uppercase tracking-widest text-gray-400">
            Harga
          </div>

          <div
            className="
            text-3xl
            font-extrabold
            text-[#7B3F00]
            mt-1
            "
          >
            Rp {Number(item.price).toLocaleString("id-ID")}
          </div>

        </div>

        {/* BUTTON */}

        <button
          onClick={handleAddToCart}
          className={`
          mt-6
          w-full
          py-3
          rounded-2xl
          font-bold
          text-lg
          transition-all
          duration-300
          shadow-lg
          ${
            addedToCart
              ? "bg-green-500 text-white"
              : "bg-gradient-to-r from-amber-600 to-orange-500 hover:from-orange-500 hover:to-amber-600 text-white hover:scale-105"
          }
          `}
        >

          {addedToCart ? "✓ Berhasil Ditambahkan" : "🛒 Tambah ke Keranjang"}

        </button>

      </div>

    </div>
  );
};

export default MenuCard;