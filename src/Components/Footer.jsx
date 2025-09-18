import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div
      className="bg-gray-700 px-6 sm:px-10 lg:px-[110px] pt-16"
      id="contact-us"
    >
      {/* Top Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
        {/* Left Section */}
        <div>
          <img src={assets.logo} alt="logo" className="w-32 sm:w-40" />
          <p className="text-white pt-5 text-sm sm:text-base leading-relaxed">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sit error
            vitae, suscipit omnis accusamus vel. Voluptatum atque dicta illo.
            Possimus repellendus magnam eius pariatur consequatur aperiam ab
            recusandae consectetur reiciendis necessitatibus a esse, repudiandae
            libero hic cupiditate amet fugit officiis.
          </p>
          {/* Social Icons */}
          <div className="pt-5 flex gap-5 pb-8">
            <img
              src={assets.facebook_icon}
              alt="facebook"
              className="w-6 sm:w-7 cursor-pointer"
            />
            <img
              src={assets.twitter_icon}
              alt="twitter"
              className="w-6 sm:w-7 cursor-pointer"
            />
            <img
              src={assets.linkedin_icon}
              alt="linkedin"
              className="w-6 sm:w-7 cursor-pointer"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col sm:flex-row justify-between text-white gap-10 sm:gap-16">
          <div>
            <p className="text-xl sm:text-2xl font-bold">Company</p>
            <div className="pt-5 flex flex-col gap-2 text-sm sm:text-base">
              <p className="cursor-pointer hover:text-red-400">Home</p>
              <p className="cursor-pointer hover:text-red-400">About us</p>
              <p className="cursor-pointer hover:text-red-400">Delivery</p>
              <p className="cursor-pointer hover:text-red-400">Privacy policy</p>
            </div>
          </div>
          <div>
            <p className="text-xl sm:text-2xl font-bold">Get in Touch</p>
            <div className="pt-5 flex flex-col gap-2 text-sm sm:text-base">
              <p>+1-212-456-7890</p>
              <p>contact@tomato.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-500 my-8" />

      {/* Bottom Section */}
      <div className="flex justify-center text-white pb-6 text-sm sm:text-base md:text-lg text-center">
        <p>Copyright 2024 @ Tomato.com - All Right Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
