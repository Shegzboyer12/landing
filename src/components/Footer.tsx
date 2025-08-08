import { assets } from "../asset/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="text-white py-8 bg-black">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-300 mb-8">
        
        {/* Logo & Name */}
        <div>
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-block"
          >
            <img
              className="w-20"
              src={assets.black_logo}
              alt="Black Silicon Logo"
            />
            <h1 className="text-2xl font-serif mt-2">Black Silicon</h1>
          </Link>
        </div>

        {/* Our Services & Values */}
        <div className="flex gap-12">
          <div>
            <h2 className="text-gray-400 font-bold mb-2">Our Services</h2>
            <ul className="text-lg space-y-1">
              <li>IT Platform Deployment and Support</li>
              <li>Research and Development</li>
              <li>Training & Strategic Representation</li>
              <li>Advisory Services</li>
              <li>Compliance Advisory</li>
            </ul>
          </div>

          <div>
            <h2 className="text-gray-400 font-bold mb-2">Our Values</h2>
            <ul className="text-lg space-y-1">
              <li>Quality</li>
              <li>Innovation</li>
              <li>Satisfaction</li>
              <li>Ethics</li>
              <li>Security</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-700 max-w-7xl mx-auto mb-8" />

      {/* Office Addresses */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-gray-300 mb-8">
        
        <div>
          <h3 className="text-white font-semibold mb-2">United States</h3>
          <p>16 Airway Circle Towson</p>
          <p>21286, Maryland</p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-2">United Kingdom</h3>
          <p>5, Landmann House</p>
          <p>Bermondsey SE16 3PF</p>
          <p>London</p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-2">Ghana</h3>
          <p>3rd floor, Heritage Tower</p>
          <p>Ridge, Greater Accra</p>
          <p>Accra, Ghana</p>
          <p className="mt-1">+233 806 424 4726</p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-2">Nigeria</h3>
          <p>2nd floor, 75 CMD Road, Lagos</p>
          <p className="mt-1">+234 903 499 1956</p>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-700 max-w-7xl mx-auto mb-6" />

      {/* Bottom Section */}
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
        <p>© 2025 Black Silicon. All rights reserved.</p>
        <div className="flex items-center space-x-4">
          <Link to="/terms-of-service" className="hover:text-white">
            Terms of Service
          </Link>
          <span className="text-gray-500">|</span>
          <Link to="/privacy-policy" className="hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
