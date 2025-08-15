import { assets } from "../asset/assets";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useEffect } from "react";

// Fake data
const services = [
  { title: "Cloud Infrastructure", desc: "Scalable, secure, and efficient cloud solutions tailored to your business needs." },
  { title: "AI & Machine Learning", desc: "Data-driven intelligence to automate workflows and predict market trends." },
  { title: "Cybersecurity", desc: "Advanced threat detection and prevention strategies to safeguard your assets." },
];

const stats = [
  { num: 250, label: "Projects Completed" },
  { num: 50, label: "Global Clients" },
  { num: 15, label: "Years in Business" },
];

const timeline = [
  { year: "2010", event: "Founded as a small IT consultancy" },
  { year: "2015", event: "Expanded into cloud computing solutions" },
  { year: "2018", event: "Opened offices in 3 continents" },
  { year: "2023", event: "Launched AI-driven enterprise products" },
];

const testimonials = [
  { name: "Sarah M.", company: "TechNova", text: "Black Silicon transformed our infrastructure. The team is world-class!" },
  { name: "James K.", company: "FinServe", text: "Their AI integration saved us millions. Incredible expertise." },
  { name: "Lara P.", company: "MediTech", text: "Cybersecurity from Black Silicon is unmatched in the industry." },
];

const partners = [
  assets.access_solutions_logo,
  assets.alaje_logo,
  assets.etranzact,
  assets.interconnect,
  assets.netapps,
  assets.onwl,
  assets.resident_fintech,
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section 
        className="relative h-[65vh] flex items-center justify-center bg-cover bg-center" 
        style={{ backgroundImage: `url(${assets.Network})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90 z-0" />
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }} 
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white">
            About <span className="text-orange-500">Black Silicon</span>
          </h1>
          <p className="mt-4 text-lg max-w-2xl mx-auto text-gray-300">
            Leading the future of technology through innovation, expertise, and passion.
          </p>
          <Link 
            to="#services" 
            className="mt-8 inline-block bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-full font-semibold transition transform hover:scale-105"
          >
            Discover Our Work
          </Link>
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="bg-black py-20 px-6">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold text-white">What We Do</h2>
          <p className="text-gray-400 mt-2">Our core services designed for modern enterprises</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05, rotate: 1 }} 
              transition={{ type: "spring", stiffness: 300 }}
              className="bg-gray-900/80 backdrop-blur-lg border border-gray-700 rounded-xl p-6 shadow-xl hover:shadow-orange-500/20"
            >
              <h3 className="text-2xl font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-gray-400">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-900 py-20 flex flex-wrap gap-12 justify-center text-center relative">
        {stats.map((stat, i) => (
          <motion.div 
            key={i} 
            whileInView={{ y: [20, 0], opacity: [0, 1] }} 
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-orange-500/30 blur-2xl rounded-full animate-pulse" />
            <h3 className="text-6xl font-extrabold text-white relative">
              <CountUp end={stat.num} duration={2} />+
            </h3>
            <p className="text-orange-400 font-medium relative">{stat.label}</p>
          </motion.div>
        ))}
      </section>

      {/* Timeline */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-6xl mx-auto mb-12 text-center">
          <h2 className="text-4xl font-bold text-white">Our Journey</h2>
          <p className="text-gray-400 mt-2">Milestones that shaped who we are</p>
        </div>
        <div className="max-w-4xl mx-auto space-y-8">
          {timeline.map((t, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-6"
            >
              <div className="flex-shrink-0 w-20 h-20 flex items-center justify-center bg-orange-500 text-white font-bold rounded-full">
                {t.year}
              </div>
              <p className="text-gray-300 text-lg">{t.event}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-900 py-20 px-6">
        <div className="max-w-6xl mx-auto mb-12 text-center">
          <h2 className="text-4xl font-bold text-white">What Our Clients Say</h2>
        </div>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 p-6 rounded-xl shadow-lg"
            >
              <p className="text-gray-300 italic">"{t.text}"</p>
              <h4 className="mt-4 font-semibold text-white">{t.name}</h4>
              <span className="text-orange-400 text-sm">{t.company}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="bg-orange-800 py-12 overflow-hidden">
        <div className="flex gap-12 animate-marquee">
          {partners.map((logo, i) => (
            <img key={i} src={logo} alt={`Partner ${i}`} className="w-36 h-20 grayscale hover:grayscale-0 transition" />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
