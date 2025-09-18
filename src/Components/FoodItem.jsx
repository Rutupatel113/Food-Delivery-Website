import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { StoreContext } from "../Context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  return (
    <div className="bg-white shadow-lg rounded-2xl relative hover:shadow-2xl transition">
      {/* Image + Cart Icons */}
      <div className="relative">
        <img
          className="rounded-t-2xl w-full h-48 sm:h-56 md:h-64 object-cover"
          src={image}
          alt={name}
        />

        {!cartItems[id] ? (
          <div className="absolute bottom-3 right-3">
            <img
              className="size-10 cursor-pointer hover:scale-110 transition"
              onClick={() => addToCart(id)}
              src={assets.add_icon_white}
              alt="Add to cart"
            />
          </div>
        ) : (
          <div className="absolute bottom-3 right-3 bg-white rounded-2xl px-3 py-1 flex items-center gap-2 shadow-md">
            <img
              onClick={() => removeFromCart(id)}
              src={assets.remove_icon_red}
              alt="Remove"
              className="cursor-pointer w-5 h-5"
            />
            <p className="text-sm sm:text-base">{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt="Add"
              className="cursor-pointer w-5 h-5"
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 text-center sm:text-left">
        <div className="flex justify-between items-center">
          <p className="text-base sm:text-lg font-semibold">{name}</p>
          <img src={assets.rating_starts} alt="rating" className="w-20 sm:w-24" />
        </div>
        <p className="text-gray-600 text-sm sm:text-base mt-2">{description}</p>
        <p className="text-xl sm:text-2xl font-bold text-red-600 mt-3">
          ${price}
        </p>
      </div>
    </div>
  );
};

export default FoodItem;
