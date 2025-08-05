import Header from "../components/Header";
import Footer from "../components/Footer";
import { assets } from "../asset/assets";
import Expertise from "../components/Expertise";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Link } from "react-router-dom";


// Animation Variants
const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const About = () => {
  return (
    <div>
      <Header />

      {/* ABOUT SECTION */}
      <motion.div
        className="py-8 text-gray-300"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeLeft}
      >
        <p className="text-sm text-orange-500 font-semibold mb-2 ml-4">About</p>
        <h3 className="text-5xl font-bold text-white mb-6 ml-4">Who We Are</h3>
        <p className="ml-4 mb-4 w-full md:w-7/12 lg:w-5/12">
          Black Silicon is a leading multi-regional technology solutions provider. We specialize in AI innovation, fintech platforms, telecom messaging systems, and enterprise-grade software, empowering governments, financial institutions, and startups to navigate the future of digital transformation.
        </p>
      </motion.div>

      {/* SCROLLING LOGOS */}
      <motion.div
        className="whitespace-nowrap py-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeRight}
      >
        <ul className="flex gap-20 animate-scroll items-center">
          {[assets.access_solutions_logo, assets.alaje_logo, assets.etranzact, assets.interconnect, assets.netapps, assets.onwl, assets.resident_fintech].map((src, i) => (
            <li key={i}>
              <img src={src} alt={`Logo ${i}`} className="w-44" />
            </li>
          ))}
        </ul>
      </motion.div>

      <hr className="my-6 border-gray-700 max-w-7xl mx-auto" />

      {/* VISION + MISSION + PRESENCE */}
      <motion.div
        className="text-gray-300"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="flex flex-col items-center py-8">
          <p className="text-md text-orange-500 font-semibold mb-2 ml-4">Our Vision</p>
          <p className="ml-4 mb-4 w-full md:w-7/12 lg:w-8/12">
            To be the foremost global innovator, empowering businesses with advanced technology solutions and fostering a world where efficiency, security, and innovation converge.
          </p>
        </div>
        <div className="flex flex-col items-center py-8">
          <p className="text-md text-orange-500 font-semibold mb-2 ml-4">Our Mission</p>
          <p className="ml-4 mb-4 w-full md:w-7/12 lg:w-8/12">
            At Black Silicon Limited, our mission is to transform industries through cutting-edge technology solutions. We are committed to providing exceptional software products and business process automation services that drive operational excellence and growth for our clients.
          </p>
          <p className="ml-4 mb-4 w-full md:w-7/12 lg:w-8/12">
            Our dedicated team of skilled professionals, guided by our core values of quality, innovation, satisfaction, ethics, and security, strives to create a future where businesses thrive in the digital era.
          </p>
        </div>
        <div className="flex flex-col items-center py-8">
          <p className="text-md text-orange-500 font-semibold mb-2 ml-4">Our Presence</p>
          <p className="ml-4 mb-4 w-full md:w-7/12 lg:w-8/12">
            With a branch office in London, United Kingdom, Nigeria, Ghana and our head office in USA, Black Silicon operates on a global scale.
          </p>
        </div>
      </motion.div>

      <hr className="my-6 border-gray-700 max-w-7xl mx-auto" />

      {/* SERVICES */}
<motion.div
  className="py-8 text-gray-300"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeLeft}
>
  <p className="text-md text-orange-500 font-semibold mb-2 ml-5">Our Services</p>
  <h1 className="text-7xl font-bold ml-5">WHAT WE DO</h1>

  {/* Domains of Expertise */}
  <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 p-6 text-gray-200">
    <div className="bg-[#101c1c] rounded-xl p-6 shadow-md">
      <h3 className="text-xl font-bold text-orange-500">Artificial Intelligence & Data Intelligence</h3>
      <ul className="list-disc list-inside leading-relaxed mt-2 font-semibold">
        <li>AI-powered payment fraud detection</li>
        <li>Predictive analytics and data mining</li>
        <li>Natural language processing (NLP)</li>
        <li>Conversational AI and voice assistants</li>
      </ul>
    </div>
    <div className="bg-[#101c1c] rounded-xl p-6 shadow-md">
      <h3 className="text-xl font-bold text-orange-500">Fintech & Payment Technologies</h3>
      <ul className="list-disc list-inside leading-relaxed mt-2 font-semibold">
        <li>Payment switching and gateway development</li>
        <li>Integration with Visa, Mastercard, UnionPay, and NIBSS</li>
        <li>Mobile money, USSD, and PSP systems</li>
        <li>Financial inclusion solutions for emerging markets</li>
      </ul>
    </div>
    <div className="bg-[#101c1c] rounded-xl p-6 shadow-md">
      <h3 className="text-xl font-bold text-orange-500">Telecoms Messaging & VAS</h3>
      <ul className="list-disc list-inside leading-relaxed mt-2 font-semibold">
        <li>SMS, USSD, WhatsApp, and Voice solutions</li>
        <li>VAS aggregation platforms (licensed under NCC Nigeria)</li>
        <li>NanoBox: high-performance telecom messaging engine</li>
        <li>Gaming, digital subscription, and enterprise alerts</li>
      </ul>
    </div>
    <div className="bg-[#101c1c] rounded-xl p-6 shadow-md">
      <h3 className="text-xl font-bold text-orange-500">Enterprise Software & Digital Transformation</h3>
      <ul className="list-disc list-inside leading-relaxed mt-2 font-semibold">
        <li>Custom enterprise application development</li>
        <li>SaaS, PaaS, and serverless architecture</li>
        <li>Blockchain and edge computing integration</li>
        <li>Agile delivery, CI/CD pipelines</li>
      </ul>
    </div>
  </div>
</motion.div>

      <hr className="my-6 border-gray-700 max-w-7xl mx-auto" />

      {/* STATS */}
      <motion.div
  className="py-8 text-gray-300 flex flex-col lg:flex-row gap-16 lg:gap-96 items-center"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeRight}
>
  <div>
    <p className="text-sm text-orange-500 font-semibold mb-2 ml-4">Stats</p>
    <h3 className="text-5xl font-bold text-white mb-6 ml-4 w-96">
      We ensure that all our services offer value.
    </h3>
  </div>

  <div className="grid grid-cols-2 gap-12">
    <div>
      <div className="flex items-center">
        <p className="text-5xl font-bold">
          <CountUp start={0} end={5} duration={2} enableScrollSpy scrollSpyDelay={200} />
        </p>
        <p className="text-3xl font-bold mt-3">+</p>
      </div>
      <span className="font-semibold text-xl">Total Years In The Business</span>
    </div>

    <div>
      <div className="flex items-center">
        <p className="text-5xl font-bold">
          <CountUp start={0} end={25} duration={1} enableScrollSpy scrollSpyDelay={200} />
        </p>
        <p className="text-3xl font-bold mt-3">+</p>
      </div>
      <span className="font-semibold text-xl">Unique Projects & Clients</span>
    </div>

    <div>
      <div className="flex items-center">
        <p className="text-5xl font-bold">
          <CountUp start={0} end={5} duration={2} enableScrollSpy scrollSpyDelay={200} />
        </p>
        <p className="text-3xl font-bold mt-3">+</p>
      </div>
      <span className="font-semibold text-xl">World Wide Total Branch</span>
    </div>
  </div>
</motion.div>


      {/* EXPERTISE */}
      <motion.div
        className="py-8 text-gray-300"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <p className="text-sm text-orange-500 font-semibold mb-2 ml-4">Our Expertise</p>
        <h3 className="text-5xl font-bold text-white mb-6 ml-4">With Extensive Experience</h3>
        <Expertise />
      </motion.div>
      {/* OUR CULTURE */}
<motion.div
  className="py-8 text-gray-300"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeUp}
>
  <p className="text-sm text-orange-500 font-semibold mb-2 ml-4">Our Culture</p>
  <h3 className="text-5xl font-bold text-white mb-6 ml-4">Innovation is Our DNA</h3>
  <div className="ml-4 mb-4 w-full md:w-10/12 lg:w-8/12">
    <p className="mb-4">
      At Black Silicon, innovation is more than a buzzword—it’s our DNA. We foster a culture of excellence, inclusion, and impact, where ideas thrive, learning is constant, and every team member contributes to shaping Africa’s digital future.
    </p>
    <ul className="list-disc list-inside space-y-2 font-semibold">
      <li>💡 <strong>Innovation</strong> – We embrace curiosity and forward-thinking.</li>
      <li>🤝 <strong>Collaboration</strong> – Great ideas emerge from great teamwork.</li>
      <li>🛡️ <strong>Integrity</strong> – We lead with ethics, trust, and transparency.</li>
      <li>🌍 <strong>Impact</strong> – We focus on solutions that empower economies and people.</li>
      <li>📈 <strong>Growth</strong> – We invest in our people through mentorship and upskilling.</li>
    </ul>
    <p className="mt-4 italic font-light">“We’re not just building software—we’re building the future.” — Dr. Richard Omoniyi, CEO</p>
  </div>
</motion.div>
{/* CAREERS */}
<motion.div
  className="py-8 text-gray-300"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeRight}
>
  <p className="text-sm text-orange-500 font-semibold mb-2 ml-4">Careers</p>
  <h3 className="text-5xl font-bold text-white mb-6 ml-4">Join the Future of Technology</h3>
  <div className="ml-4 mb-4 w-full md:w-10/12 lg:w-8/12">
    <p className="mb-4">
      At Black Silicon, we don’t just build software—we architect the digital economy. We're always looking for forward-thinking minds ready to explore AI, fintech, and telecom innovation.
    </p>
    <p className="mb-4">
      Whether you're a coder, analyst, product manager, or strategist, there's a place for you in our mission to transform businesses across Africa and beyond.
    </p>
    <ul className="list-disc list-inside space-y-2 font-semibold">
      <li>🌍 Work on national and international tech projects</li>
      <li>🏠 Hybrid/remote-friendly teams across continents</li>
      <li>📊 AI and data science-focused career growth</li>
      <li>💼 Inclusive and impact-driven work culture</li>
    </ul>
    <p className="mt-4">
      🔗 <strong>Explore open roles:</strong>{" "}
      <Link to="mailto:careers@blacksillicon.com" className="text-orange-500 underline">
        careers@blacksillicon.com
      </Link>
    </p>
  </div>
</motion.div>

      <hr className="my-6 border-gray-700 max-w-7xl mx-auto" />

      <Footer />
    </div>
  );
};

export default About;
