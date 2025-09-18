import React from "react";
import headerImg from "../assets/header_img.png";

const Header = () => {
  return (
    <div className="mt-6 ">
      <div
        style={{ backgroundImage: `url(${headerImg})` }}
        className="bg-cover bg-center text-white rounded-2xl flex items-center"
      >
        {/* Overlay for better readability */}
        <div className="bg-black/40 w-full h-full rounded-2xl flex items-center">
          <div className="w-full sm:w-[85%] md:w-[70%] lg:w-[50%] px-4 sm:px-8 md:px-12 py-10 sm:py-16">
            
            {/* Heading */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-snug sm:leading-tight">
              Order your favourite food here
            </h1>
            
            {/* Paragraph */}
            <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg leading-relaxed text-gray-100">
              Choose from a diverse menu featuring a delectable array of dishes
              crafted with the finest ingredients and culinary expertise. Our
              mission is to satisfy your cravings and elevate your dining
              experience, one delicious meal at a time.
            </p>
            
            {/* Button */}
            <button className="mt-6 sm:mt-8 px-6 sm:px-8 py-2 sm:py-3 text-sm sm:text-base rounded-3xl bg-white text-black font-semibold hover:bg-gray-200 transition">
              View Menu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
