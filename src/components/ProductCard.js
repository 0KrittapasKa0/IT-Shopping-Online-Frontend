import React from "react";
import { API_BASE_URL } from "../config";
import { Link } from "react-router-dom";
import { ShoppingBag, Star } from "lucide-react";

const ProductCard = ({ product }) => {
  const { id, name, price, image } = product;

  return (
    <Link
      to={`/product-details/${id}`}
      className="group block"
    >
      <div className="relative w-full aspect-square bg-gray-100 overflow-hidden rounded-2xl mb-4 shadow-sm group-hover:shadow-xl transition-all duration-300">
        <img
          src={`${API_BASE_URL}${image}`}
          alt={name}
          className="w-full h-full object-center object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
          loading="lazy"
          onError={(e) => { e.target.src = "https://via.placeholder.com/300?text=No+Image"; }}
        />

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4 flex justify-center">
            <span className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-xl font-medium shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
              <ShoppingBag size={18} />
              ดูสินค้า
            </span>
          </div>
        </div>

        {/* Optional Badge */}
        {/* <span className="absolute top-3 left-3 px-2 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-medium rounded-lg">
          ใหม่
        </span> */}
      </div>

      <div className="space-y-1">
        <h3 className="text-base font-medium text-gray-900 group-hover:text-blue-600 transition-colors truncate max-w-full">
          {name}
        </h3>
        <div className="flex items-center gap-2">
          <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            {new Intl.NumberFormat("th-TH", {
              style: "currency",
              currency: "THB",
            }).format(price)}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
