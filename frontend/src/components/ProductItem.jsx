import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link
      to={`/product/${id}`}
      className="text-gray-700 cursor-pointer hover:text-black transition"
    >
      <div className="overflow-hidden rounded-xl shadow-sm hover:shadow-md transition">
        <img
          src={image[0]}
          alt={name}
          className="w-full h-auto transition-transform duration-300 ease-in-out hover:scale-105"
        />
      </div>
      <p className="pt-3 pb-1 text-sm font-medium">{name}</p>
      <p className="text-sm font-semibold text-gray-800">{currency(price)}</p>
    </Link>
  );
};

export default ProductItem;
