// components/StickyLogo.jsx
import { useEffect, useState } from "react";
import { assets } from "../asset/assets"; // Update with actual path
import { Link } from "react-router-dom";
import Header from "./Header";

const Stickylogo = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100); // Trigger after 100px scroll
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-5 left-4 z-50 transition-all duration-300 ${
        isSticky ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="flex gap-2">
        <img
          src={assets.black_logo}
          alt="Black Silicon Logo"
          className="w-16 h-auto"
        />
        <div className="flex items-center gap-[990px]">
        <h1 className="text-white text-2xl font-bold">Black Silicon</h1>
      <Header />
      </div>
      </div>

      <div className="flex items-center gap-6 mr-5">
        <div className="group relative">
          <div className="group-hover:block absolute dropdown-menu pt-4"></div>
        </div>
        <img
          onClick={() => setVisible(true)}
          src={assets.menu_icon}
          className="w-5 cursor-pointer sm:hidden"
          alt="Menu Icon"
        />
      </div>

      {/* Sidebar Menu */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${
          visible ? "w-full" : "w-0"
        }`}
      >
        <div className="flex flex-col text-gray-600">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-3 cursor-pointer"
          >
            <img
              className="h-4 rotate-180"
              src={assets.dropdown_icon}
              alt="Back Icon"
            />
            <p>Back</p>
          </div>
          <Link
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/"
          >
            HOME
          </Link>
          <Link
            onClick={() => setVisible(false)}
            className="py-2 pl-6 border"
            to="/about"
          >
            ABOUT
          </Link>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Stickylogo;