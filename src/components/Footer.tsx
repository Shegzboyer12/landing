import { assets } from "../asset/assets";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000); // Hide after 3s
  };

  return (
    <footer className="text-white pt-12 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-8 text-gray-300 mb-10">
        
        {/* Logo & About */}
        <div className="col-span-2">
          <Link to="/" className="inline-flex items-center gap-2" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img className="w-10" src={assets.black_logo} alt="Black Silicon Logo" />
            <h1 className="text-2xl font-bold">Black Silicon</h1>
          </Link>
          <p className="mt-3 text-sm leading-relaxed">
            Empowering innovation with top-notch IT services, training, and advisory solutions across the globe.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-gray-400 font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><Link to="/about" className="hover:text-orange-500 transition">About Us</Link></li>
            <li><Link to="/services" className="hover:text-orange-500 transition">Services</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500 transition">Contact</Link></li>
            <li><Link to="mailto:careers@blacksillicon.com" className="hover:text-orange-500 transition">Careers</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-gray-400 font-bold mb-4">Contact</h2>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-orange-500" /> 123 Tech Street, Lagos, Nigeria</li>
            <li className="flex items-center gap-2"><FaPhoneAlt className="text-orange-500" /> +234 800 000 0000</li>
            <li className="flex items-center gap-2"><FaEnvelope className="text-orange-500" /> info@blacksilicon.com</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-gray-400 font-bold mb-4">Subscribe</h2>
          <p className="text-sm mb-3">
            Get the latest updates, insights, and offers straight to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-lg text-black focus:outline-none"
              required
            />
            <button
              type="submit"
              className="bg-orange-700 px-4 py-2 rounded-r-lg hover:bg-orange-800 transition"
            >
              Subscribe
            </button>
          </form>
          {subscribed && <p className="text-green-500 text-sm mt-2">✅ Subscription successful!</p>}
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-700 max-w-7xl mx-auto mb-6" />

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4 pb-6">
        <p>© {new Date().getFullYear()} Black Silicon. All rights reserved.</p>

        {/* Social Icons */}
        <div className="flex items-center space-x-4">
          {[
            { icon: <FaFacebookF />, link: "#", name: "Facebook" },
            { icon: <FaTwitter />, link: "#", name: "Twitter" },
            { icon: <FaLinkedinIn />, link: "#", name: "LinkedIn" },
            { icon: <FaInstagram />, link: "#", name: "Instagram" },
          ].map((social, i) => (
            <a
              key={i}
              href={social.link}
              title={social.name}
              className="p-2 bg-gray-800 rounded-full hover:bg-orange-600 transition transform hover:scale-110"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Policies */}
        <div className="flex items-center space-x-4">
          <Link to="/terms-of-service" className="hover:text-orange-500">Terms of Service</Link>
          <span className="text-gray-500">|</span>
          <Link to="/privacy-policy" className="hover:text-orange-500">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
