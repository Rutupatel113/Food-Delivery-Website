import React, { useState } from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const Navigate = useNavigate();

  return (
    <nav className="flex justify-between items-center px-[8%] py-4 bg-white shadow-md relative">
      {/* Logo */}
      <div>
        <Link to='/'><img src={assets.logo} alt="logo" className="cursor-pointer w-28" /></Link>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden lg:flex gap-6 text-[18px] font-bold items-center text-gray-600">
        <Link
          onClick={() => setMenu("home")}
          className={`cursor-pointer ${
            menu === "home" ? " border-b-2 border-blue-950" : ""
          }`}
        >
          Home
        </Link>
        <a
          href="#explore-menu"
          onClick={() => setMenu("menu")}
          className={`cursor-pointer ${
            menu === "menu" ? " border-b-2 border-blue-950" : ""
          }`}
        >
          Menu
        </a>
        <a
          href="#App-download"
          onClick={() => setMenu("mobile-app")}
          className={`cursor-pointer ${
            menu === "mobile-app" ? " border-b-2 border-blue-950" : ""
          }`}
        >
          Mobile App
        </a>
        <a
          href="#contact-us"
          onClick={() => setMenu("contact us")}
          className={`cursor-pointer ${
            menu === "contact us" ? "border-b-2 border-blue-950" : ""
          }`}
        >
          Contact Us
        </a>
      </ul>

      {/* Right Icons + Sign in (Desktop) */}
      <div className="hidden lg:flex gap-7 font-bold items-center">
        <img src={assets.search_icon} alt="" className="size-6 cursor-pointer" />
        <Link to="/cart"><img  src={assets.basket_icon} alt="" className="size-6 cursor-pointer" /></Link>
        <button
        onClick={() => setShowLogin(true)}
          className="border px-7 py-1 rounded-3xl hover:bg-gray-300 cursor-pointer"
        >
          Sign in
        </button>
      </div>

      {/* Hamburger Icon (Mobile) */}
      <div className="lg:hidden flex items-center ">
        <button onClick={() => setIsOpen(!isOpen)}>
          <svg
            className="w-7 h-7 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute px-[8%] top-full left-0 w-full bg-white shadow-md flex flex-col gap-6 p-6 font-bold text-gray-700 lg:hidden z-50">
          <Link onClick={() => setMenu("home")}>Home</Link>
          <a href="#explore-menu" onClick={() => setMenu("menu")}>Menu</a>
          <a href="#App-download" onClick={() => setMenu("mobile-app")}>Mobile App</a>
          <a href="#contact-us" onClick={() => setMenu("contact us")}>Contact Us</a>
          <div className="flex gap-6 mt-4">
            <img src={assets.search_icon} alt="" className="size-6 cursor-pointer" />
            <img src={assets.basket_icon} alt="" className="size-6 cursor-pointer" />
          </div>
          <button 
          onClick={() => setShowLogin(true)}
          className="border px-7 py-2 rounded-3xl hover:bg-gray-300">
            Sign in
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
