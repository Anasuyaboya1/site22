import { Link } from "react-router-dom"; // Removed BrowserRouter from this import as it's not used directly here anymore
import React, { useState, useEffect } from "react";
import { motion } from 'framer-motion';
import { Briefcase, Users, Award, ShieldCheck } from 'lucide-react';
import backgroudvedio from "../assets/home23.mp4"; // Retained for reference, but not used in the code
import img from "../assets/villa.jpg"; // your background image
import img1 from "../assets/villa2.jpg"; // Assuming you have a CSS file for additional styles
import img2 from "../assets/villa3.jpg"; 
import img3 from "../assets/villa4.jpg";
import img4 from "../assets/villa12.jpg"; // Placeholder for additional images
import img5 from "../assets/villa7.jpg"; // Placeholder for additional images
import img6 from "../assets/villa11.jpg"; // Placeholder for additional images
import img7 from "../assets/villa6.jpg"; // Placeholder for additional images
import img8 from "../assets/villa9.jpg"; // Placeholder for additional images
import img9 from "../assets/villa10.jpg"; // Placeholder for additional images
// =========================================================================
// Replaced local asset imports with placeholder URLs
// =========================================================================
const home2VideoPlaceholder = {
  backgroundVideo: backgroudvedio,
};const logoPlaceholders = [
  { src: "https://placehold.co/120x80/cccccc/000000?text=Logo1", alt: "Merck" },
  { src: "https://placehold.co/120x80/dddddd/000000?text=Logo2", alt: "Gusto" },
  { src: "https://placehold.co/120x80/eeeeee/000000?text=Logo3", alt: "HCA Healthcare" },
  { src: "https://placehold.co/120x80/cccccc/000000?text=Logo4", alt: "Logo 4" },
  { src: "https://placehold.co/120x80/dddddd/000000?text=Logo5", alt: "Logo 5" },
  { src: "https://placehold.co/120x80/eeeeee/000000?text=Logo6", alt: "Logo 6" },
  { src: "https://placehold.co/120x80/cccccc/000000?text=Logo7", alt: "Logo 7" },
  { src: "https://placehold.co/120x80/dddddd/000000?text=Logo8", alt: "Logo 8" },
  { src: "https://placehold.co/120x80/eeeeee/000000?text=Logo9", alt: "Logo 9" },
  { src: "https://placehold.co/120x80/cccccc/000000?text=Logo10", alt: "Logo 10" },
];

const reImagePlaceholders = [
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
];

const villaImagePlaceholder = "https://placehold.co/600x400/cccccc/000000?text=Luxury%20Villa";


// =========================================================================
// WhyChooseUs Component Definition
// =========================================================================

const whyUsReasons = [
  {
    id: 1,
    icon: Briefcase,
    title: 'Unmatched Market Expertise',
    description: 'Our team possesses deep local market knowledge, providing you with data-driven insights and strategic advice to make informed decisions.',
    // Using full Tailwind class strings for direct use
    bgClass: 'bg-blue-600',
    hoverTextClass: 'group-hover:text-blue-700 dark:group-hover:text-blue-300',
    hoverBorderClass: 'border-blue-400',
    gradientToClass: 'to-blue-200 dark:to-blue-700',
    underlineClass: 'bg-blue-600',
  },
  {
    id: 2,
    icon: Users,
    title: 'Personalized Client Service',
    description: 'Your unique goals are our priority. We offer bespoke solutions and dedicated support, ensuring a tailored experience from start to finish.',
    bgClass: 'bg-emerald-600',
    hoverTextClass: 'group-hover:text-emerald-700 dark:group-hover:text-emerald-300',
    hoverBorderClass: 'border-emerald-400',
    gradientToClass: 'to-emerald-200 dark:to-emerald-700',
    underlineClass: 'bg-emerald-600',
  },
  {
    id: 3,
    icon: Award,
    title: 'Proven Track Record',
    description: 'With years of successful transactions and satisfied clients, our reputation is built on results and a commitment to excellence.',
    bgClass: 'bg-purple-600',
    hoverTextClass: 'group-hover:text-purple-700 dark:group-hover:text-purple-300',
    hoverBorderClass: 'border-purple-400',
    gradientToClass: 'to-purple-200 dark:to-purple-700',
    underlineClass: 'bg-purple-600',
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: 'Seamless & Stress-Free Process',
    description: 'We streamline every step of your real estate journey, handling complexities with efficiency and clear communication for a smooth transaction.',
    bgClass: 'bg-rose-600',
    hoverTextClass: 'group-hover:text-rose-700 dark:group-hover:text-rose-300',
    hoverBorderClass: 'border-rose-400',
    gradientToClass: 'to-rose-200 dark:to-rose-700',
    underlineClass: 'bg-rose-600',
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 px-4 bg-white dark:bg-gray-950 font-inter">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl lg:text-6xl mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Why <span className="text-blue-600 dark:text-blue-400">Partner</span> With Us?
        </motion.h2>
        <motion.p
          className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Discover the foundational principles that distinguish our service and ensure your real estate success.
        </motion.p>

        <div className="mt-20 flex flex-col gap-16">
          {whyUsReasons.map((reason, index) => (
            <motion.div
              key={reason.id}
              className={`group relative flex flex-col md:flex-row items-center md:items-start p-8 rounded-xl
                          bg-gray-100 dark:bg-gray-800 shadow-xl overflow-hidden
                          transition-all duration-500 ease-in-out cursor-pointer
                          ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`} // Alternating layout
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }} // Slide in from alternating sides
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 * index, ease: "easeOut" }}
              whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(0,0,0,0.3)" }}
              viewport={{ once: true, amount: 0.6 }}
            >
              {/* Dynamic Gradient/Highlight on Hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r from-transparent ${reason.gradientToClass} opacity-0`}
                initial={{ opacity: 0, x: index % 2 === 0 ? '-100%' : '100%' }}
                whileHover={{ opacity: 0.2, x: '0%' }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />

              {/* Icon Container */}
              <div className={`relative z-10 flex items-center justify-center h-20 w-20 min-w-[5rem] rounded-full shadow-lg mb-6 md:mb-0
                          ${reason.bgClass} text-white transition-transform duration-300 ease-in-out
                          group-hover:rotate-[10deg] group-hover:scale-110
                          ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                <reason.icon size={36} />
              </div>

              {/* Text Content */}
              <div className={`relative z-10 flex flex-col ${index % 2 === 0 ? 'text-center md:text-left' : 'text-center md:text-right'} w-full`}>
                <h3 className={`text-3xl font-bold mb-3 text-gray-900 dark:text-white
                            transition-colors duration-300 ${reason.hoverTextClass}`}>
                  {reason.title}
                </h3>
                <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                  {reason.description}
                </p>
                {/* Underline effect on hover */}
                <motion.div
                  className={`mt-4 mx-auto md:mx-0 h-1 ${reason.underlineClass} rounded-full`}
                  style={{ width: index % 2 === 0 ? '0%' : 'auto', alignSelf: index % 2 === 0 ? 'flex-start' : 'flex-end' }}
                  initial={{ width: 0 }}
                  whileHover={{ width: '50%' }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default function Home2() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  // Image carousel state
  const images = reImagePlaceholders;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [images.length]);

  // Logos
  const logos = logoPlaceholders;

  // Properties
  const properties = [
    {
      id: 1,
      title: "Luxury Villa in Hyderabad",
      location: "Banjara Hills, Hyderabad",
      price: "₹2.5 Cr",
      offer: "Hot Deal",
      offerColor: "bg-red-500",
      image: img, // Using placeholder image
    },
    {
      id: 2,
      title: "Modern Apartment",
      location: "Hitech City, Hyderabad",
      price: "₹85 Lakh",
      offer: "Special Offer",
      offerColor: "bg-green-500",
      image: img1,
    },
    {
      id: 3,
      title: "Independent House",
      location: "Kukatpally, Hyderabad",
      price: "₹1.2 Cr",
      offer: "Limited Time",
      offerColor: "bg-orange-500",
      image: img2,
    },
    {
      id: 4,
      title: "Premium Office Space",
      location: "Madhapur, Hyderabad",
      price: "₹3.8 Cr",
      offer: "New Listing",
      offerColor: "bg-blue-600",
      image: img3,
    },
  ];

  return (
    <div className={theme === "dark" ? "min-h-screen text-white" : "min-h-screen text-black"}>
      {/* Hero Section */}
      <section className="relative w-full h-screen overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={backgroudvedio}
          autoPlay
          muted
          loop
          playsInline
        ></video>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 
            className="text-4xl md:text-6xl font-bold" 
            style={{ color: '#fff' }}
          >
            Find Your Dream Home <span style={{ color: '#00BFFF' }}>Today</span>
          </h1>
          <p className="mt-4 max-w-4xl text-lg md:text-xl text-white">
            Discover the perfect property that fits your lifestyle. From modern apartments to luxury estates, we make your home search simple, fast, and stress-free
          </p>
          <button
            onClick={() => window.scrollTo({ top: document.getElementById('about-us').offsetTop, behavior: 'smooth' })}
            className={
              `${theme === 'dark' ? 'bg-[#facc15] text-white hover:bg-[#00BFFF]' : 'bg-[#00BFFF] text-white hover:bg-[#00CFFF]'} px-6 py-3 mt-5 rounded-lg transition-colors font-semibold`
            }
          >
            Learn More
          </button>
        </div>
      </section>

      {/* Before & After Section */}
      <section className={`w-full py-16 sm:py-20 ${theme === "dark" ? "bg-[#000]" : "bg-[#FFF]"}`} id="before-after">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ color: theme === "dark" ? "#fff" : "#000" }}>
            Transformations That Speak
          </h2>
          <p className={`text-lg mb-12 ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
            See the difference our expertise makes — real before & after results
            from our construction projects.
          </p>
          <div className="relative w-full h-[500px] max-w-full mx-auto">
            <img
              src={images[currentIndex]}
              alt={`Result ${currentIndex + 1}`}
              className="w-full h-[500px] rounded-2xl shadow-lg transition-opacity duration-700 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className={`w-full py-16 ${theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className={`text-3xl font-bold text-center mb-4 ${theme === "dark" ? "text-white" : "text-black"}`}>
            Partnered with <span style={{ color: "#00BFFF" }}>Top Institutions</span>
          </h2>
          <div className="overflow-hidden relative">
            <div className="flex animate-logo-scroll" style={{ width: `${logos.length * 2 * 120}px` }}>
              {logos.concat(logos).map((logo, index) => (
                <div key={index} className="flex-shrink-0 px-6" style={{ width: "224px" }}>
  <img src={logo.src} alt={logo.alt} className="h-56 w-56 object-cover transition-transform duration-300 hover:scale-110" />
</div>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes logo-scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-logo-scroll {
              animation: logo-scroll 30s linear infinite;
            }
          `}</style>
        </div>
      </section>


      

      {/* Special Offers Section */}
      <section className={`w-full py-16 ${theme === "dark" ? "bg-[#111]" : "bg-[#f0f9ff]"}`} id="special-offers">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#00BFFF]">Special Bumper Offers</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {properties.map((property) => (
              <Link
                key={property.id}
                to={`/property/${property.id}`}
                className="group block rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 bg-white dark:bg-[#1a1a1a]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-60 object-cover animate-zoom-slow"
                  />
                  <span className={`absolute top-3 left-3 ${property.offerColor} text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md animate-bounce`}>
                    {property.offer}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-[#00BFFF] text-white text-sm font-semibold px-3 py-1 rounded-lg shadow">
                    {property.price}
                  </span>
                </div>
                <div className="p-5 text-center">
                  <h3 className={`text-lg font-bold mb-2 ${theme === "dark" ? "text-white" : "text-gray-800"}`}>
                    {property.title}
                  </h3>
                  <p className={`text-sm ${theme === "dark" ? "text-gray-400" : "text-gray-600"}`}>
                    {property.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section - Added Here */}
      <WhyChooseUs />
      <section className="py-20 px-6 text-center bg-blue-600 text-white">
        <h2 className="text-3xl font-bold mb-6">Subscribe to Our Newsletter</h2>
        <p className="mb-6">Get the latest property updates directly in your inbox.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 rounded-lg text-black w-full sm:w-80"
          />
          <Link to="/contactus">
  <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-200 transition">
    Subscribe
  </button>
</Link>
        </div>
      </section>
    </div>
  );
}










