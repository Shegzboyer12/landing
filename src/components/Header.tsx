import { useState, useEffect } from "react";
import { assets } from "../asset/assets";
import { Link, NavLink } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaBars } from "react-icons/fa";

const Header = () => {
  const [visible, setVisible] = useState(false);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "auto";
  }, [visible]);

  const linkClasses = ({ isActive }) =>
    `font-semibold transition-colors duration-200 ${
      isActive
        ? "text-white after:content-[''] after:block after:h-1 after:bg-orange-500 after:rounded-full"
        : "text-gray-300 hover:text-orange-400"
    }`;

  return (
    <header className="text-white fixed w-full top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={assets.black_logo} alt="Logo" className="h-8 w-8" />
          <span className="text-xl font-bold">
            <span className="text-gray-300">Black</span>Silicon
          </span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden sm:flex gap-6 text-sm">
          <NavLink to="/" className={linkClasses} onClick={() => setVisible(false)}>
            HOME
          </NavLink>
          <NavLink to="/about" className={linkClasses} onClick={() => setVisible(false)}>
            ABOUT
          </NavLink>
          <NavLink to="/services" className={linkClasses} onClick={() => setVisible(false)}>
            SERVICES
          </NavLink>
          <NavLink to="/contact" className={linkClasses} onClick={() => setVisible(false)}>
            CONTACT
          </NavLink>
        </ul>

        {/* Right Side (Desktop) */}
        <div className="hidden sm:flex items-center gap-4">
          {[FaFacebookF, FaTwitter, FaInstagram].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-8 h-8 flex items-center justify-center bg-gray-800 rounded-full hover:bg-orange-500 transition"
            >
              <Icon className="text-white text-sm" />
            </a>
          ))}
          <Link
            to="tel:+18003334455"
            className="bg-orange-600 hover:bg-orange-500 px-4 py-2 rounded-full font-semibold transition"
          >
            +1 (800) 333 44 55
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="sm:hidden" onClick={() => setVisible(true)}>
          <FaBars className="text-xl" />
        </button>
      </div>

      {/* Sidebar Menu (Mobile) */}
      <div
        className={`fixed top-0 right-0 bottom-0 bg-black/95 transform transition-transform duration-300 ease-in-out w-full sm:w-64 z-50 ${
          visible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full text-white">
          {/* Close Button */}
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-4 p-4 cursor-pointer border-b border-gray-700"
          >
            <img
              className="h-4 rotate-180"
              src={assets.dropdown_icon}
              alt="Back Icon"
            />
            <p>Back</p>
          </div>

          {/* Sidebar Links */}
          <div className="flex flex-col flex-grow justify-center">
            {["HOME", "ABOUT", "SERVICES", "BLOG", "SHOP", "FAQ", "CONTACT"].map(
              (link) => (
                <NavLink
                  key={link}
                  to={`/${link.toLowerCase()}`}
                  className="py-4 pl-6 border-b border-gray-700 hover:bg-gray-800 font-bold"
                  onClick={() => setVisible(false)}
                >
                  {link}
                </NavLink>
              )
            )}
          </div>

          {/* Social Icons & Call Button in Sidebar */}
          <div className="flex gap-3 px-6 pb-6">
            {[FaFacebookF, FaTwitter, FaInstagram].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-8 h-8 flex items-center justify-center bg-gray-800 rounded-full hover:bg-orange-500 transition"
              >
                <Icon className="text-white text-sm" />
              </a>
            ))}
          </div>
          <a
            href="tel:+18003334455"
            className="mx-6 mb-6 block bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 rounded-full font-semibold text-center transition"
          >
            +234 800 000 0000
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
