import Header from "../components/Header";
import Footer from "../components/Footer";
import { assets } from "../asset/assets";
import { motion, Variants } from "framer-motion";
import CountUp from "react-countup";
import { FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";
import { useState } from "react";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

type TeamMember = {
  name: string;
  role: string;
  img: string;
  linkedin?: string;
  twitter?: string;
  github?: string;
  bio?: string;
};

const Home = () => {
  const team: TeamMember[] = [
    {
      name: "Jane Doe",
      role: "Chief Technology Officer",
      img: assets.John,
      linkedin: "#",
      twitter: "#",
      github: "#",
      bio: "Driving innovation and leading tech strategy for global impact.",
    },
    {
      name: "Michael Smith",
      role: "Lead Backend Engineer",
      img: assets.John,
      linkedin: "#",
      twitter: "#",
      github: "#",
      bio: "Specialist in scalable architecture and API integrations.",
    },
    {
      name: "Emily Johnson",
      role: "UX/UI Designer",
      img: assets.John,
      linkedin: "#",
      twitter: "#",
      github: "#",
      bio: "Crafting user experiences that delight and convert.",
    },
    {
      name: "David Brown",
      role: "DevOps Engineer",
      img: assets.John,
      linkedin: "#",
      twitter: "#",
      github: "#",
      bio: "Automating deployments and ensuring system reliability.",
    },
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      quote:
        "Black Silicon completely transformed our legacy systems into a modern cloud-based infrastructure. Highly recommended!",
      name: "Sarah Johnson, CTO of FinLink",
    },
    {
      quote:
        "The team delivered on time and exceeded our expectations with the design and functionality of our new app.",
      name: "James Okoro, Founder of HypeTech",
    },
    {
      quote:
        "A rare combination of technical skill and business understanding — our go-to tech partner.",
      name: "Luis Martinez, CEO of GlobalCore",
    },
  ];

  return (
    <div className="bg-gray-950 text-white font-sans">

      <Header />

      {/* HERO SECTION with Parallax */}
      <section className="relative w-full h-[90vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${assets.Network})` }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-70" />
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent h-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Empowering Innovations Through Technology
          </motion.h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-6 font-medium">
            Welcome to{" "}
            <span className="text-orange-500 font-semibold">Black Silicon</span>
            , your premier partner in information technology solutions.
          </p>
        </motion.div>
      </section>

{/* WHY CHOOSE US with Hover Effects */}
<div className="relative -mt-6 z-20 max-w-6xl mx-auto bottom-0">
  <div className="grid md:grid-cols-3 gap-8">
    {[
      {
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>,
        title: <>SMART <span className="italic">SOLUTIONS</span></>,
        text: "Providing Excellent Candidates",
      },
      {
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15 8a3 3 0 11-6 0 3 3 0 016 0zM4 22a8 8 0 0116 0" /></svg>,
        title: <>BEST <span className="italic">OFFERS</span></>,
        text: "Starting Small Business",
      },
      {
        icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>,
        title: <>Friendly <span className="italic">SUPPORT</span></>,
        text: "Experienced Consultants",
      },
    ].map((item, i) => (
      <motion.div
        key={i}
        className="bg-gray-800 p-6 rounded-xl flex items-center gap-4 hover:shadow-lg transition-all hover:scale-105 relative group"
        custom={i}
        variants={fadeInUp}
      >
        <div className="bg-orange-600 p-4 rounded-full flex items-center justify-center">
          {item.icon}
        </div>

        {/* Text */}
        <div>
          <h4 className="text-white text-lg font-bold">{item.title}</h4>
          <p className="text-gray-400 text-sm">{item.text}</p>
        </div>

        {/* Bottom hover effect */}
        <span className="absolute bottom-0 left-0 w-0 h-[3px] bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
      </motion.div>
    ))}
  </div>
</div>


      {/*Our Vision, Our Mission, Our Presence*/}
      <motion.section
        className="py-20 px-6 bg-gray-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        custom={0}
      >
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div><h2 className="text-orange-500 font-bold text-xl">Our Vision</h2>
          <p>To be the foremost global innovator, empowering businesses with advanced technology solutions and fostering a world where efficiency, security, and innovation converge.</p></div>
          <div>
        <h2 className="text-orange-500 font-bold text-xl">Our Mission</h2>
        <p>At Black Silicon Limited, our mission is to transform industries through cutting-edge technology solutions. We are committed to providing exceptional software products and business process automation services that drive operational excellence and growth for our clients. With a focus on electronic payment and mobile telecommunication platforms, we aim to deliver secure, efficient, and tailored solutions that redefine industry standards. Our dedicated team of skilled professionals, guided by our core values of quality, innovation, satisfaction, ethics, and security, strives to create a future where businesses thrive in the digital era.</p></div>
        <div>
        <h2 className="text-orange-500 font-bold text-xl">Our Presence</h2>
        <p>With a branch office in London, United Kingdom, Nigeria, Ghana and our head office in USA, Black Silicon operates on a global scale. Our services are designed to cater to various industries and sectors, bringing innovation and value to clients around the world.</p></div>
        </div>
      </motion.section>



      {/* TESTIMONIALS CAROUSEL */}
      <motion.section
        className="py-20 px-6 bg-gray-950 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <h2 className="text-3xl font-bold mb-12">What Our Clients Say</h2>
        <div className="relative max-w-3xl mx-auto">
          <motion.div
            key={activeTestimonial}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-800 p-6 rounded-xl"
          >
            <p className="text-gray-300 italic">
              “{testimonials[activeTestimonial].quote}”
            </p>
            <h4 className="text-yellow-500 mt-4 font-semibold">
              — {testimonials[activeTestimonial].name}
            </h4>
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-center gap-3 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`w-3 h-3 rounded-full ${
                  activeTestimonial === i ? "bg-yellow-400" : "bg-gray-600"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* TEAM SECTION with Hover Overlay */}
      <motion.section
        className="py-20 px-6 bg-gray-900"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {team.map((member, i) => (
              <motion.div
                key={i}
                className="relative bg-gray-800 rounded-xl overflow-hidden group"
                custom={i}
                variants={fadeInUp}
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h4 className="text-lg font-semibold">{member.name}</h4>
                  <p className="text-gray-400 text-sm">{member.role}</p>
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black bg-opacity-70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                  <p className="text-gray-300 text-sm mb-4">{member.bio}</p>
                  <div className="flex gap-4 text-yellow-400 text-lg">
                    {member.linkedin && (
                      <a href={member.linkedin}>
                        <FaLinkedin />
                      </a>
                    )}
                    {member.twitter && (
                      <a href={member.twitter}>
                        <FaTwitter />
                      </a>
                    )}
                    {member.github && (
                      <a href={member.github}>
                        <FaGithub />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default Home;
