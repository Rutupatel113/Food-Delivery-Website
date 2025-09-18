import React from "react";
import { menu_list } from "../assets/assets";

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="mt-10" id="explore-menu">
      {/* Heading + Description */}
      <div className="text-center lg:text-left">
        <p className="text-2xl sm:text-3xl md:text-4xl font-bold">
          Explore our menu
        </p>
        <p className="text-sm sm:text-base md:text-lg mt-4 sm:mt-5 lg:w-[60%] mx-auto lg:mx-0 leading-relaxed">
          Choose from a diverse menu featuring a delectable array of dishes. Our
          mission is to satisfy your cravings and elevate your dining
          experience, one delicious meal at a time.
        </p>
      </div>

      {/* Menu Items */}
      {/* 👉 Mobile/Tablet = Horizontal slider ; Desktop = Grid */}
      <div className="mt-10">
        {/* Mobile/Tablet */}
        <div className="flex gap-6 sm:gap-8 overflow-x-auto lg:hidden scrollbar-hide px-2 mt-6 sm:mt-8">
        {menu_list.map((item, index) => (
          <div
            key={index}
            onClick={() =>
              setCategory((prev) =>
                prev === item.menu_name ? "All" : item.menu_name
              )
            }
            className="cursor-pointer flex flex-col items-center flex-shrink-0"
          >
            <div
              className={`p-1 rounded-full border-2 transition ${
                category === item.menu_name
                  ? "border-4 border-red-500"
                  : "border-transparent"
              }`}
            >
              <img
                className={`w-20 sm:w-24 md:w-28 aspect-square object-cover rounded-full ${
                  category === item.menu_name ? "scale-105" : ""
                }`}
                src={item.menu_image}
                alt={item.menu_name}
              />
            </div>
            <p className="text-center pt-2 text-sm sm:text-base md:text-lg font-semibold">
              {item.menu_name}
            </p>
          </div>
        ))}
      </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-4 xl:grid-cols-8 gap-6 sm:gap-8 justify-items-center">
          {menu_list.map((item, index) => (
            <div
              key={index}
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name
                )
              }
              className="cursor-pointer flex flex-col items-center"
            >
              <div
                className={`p-1 rounded-full border-2 transition ${
                  category === item.menu_name
                    ? "border-4 border-red-500"
                    : "border-transparent"
                }`}
              >
                <img
                  className={`w-20 sm:w-24 md:w-28 aspect-square object-cover rounded-full ${
                    category === item.menu_name ? "scale-105" : ""
                  }`}
                  src={item.menu_image}
                  alt={item.menu_name}
                />
              </div>
              <p className="text-center pt-2 text-sm sm:text-base md:text-lg font-semibold">
                {item.menu_name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExploreMenu;
