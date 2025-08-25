import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import heroVideo from "../assets/he4.mp4";
import aboutus from "../assets/aboutus.jpg";
import impactImg from "../assets/impact.jpg";
import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import r from "../assets/r1.jpg";
import c from "../assets/c1.jpg";
import i from "../assets/i1.jpg";
import image1 from "../assets/img1.jpg";
import image2 from "../assets/img2.jpg";
import image3 from "../assets/img3.jpg";
// Helper for count up animation
function useCountUp(target, duration = 1200) {
  const [count, setCount] = useState(0);
  const ref = useRef();
  useEffect(() => {
    let startTime = null;
    function animateCountUp(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        ref.current = requestAnimationFrame(animateCountUp);
      } else {
        setCount(target);
      }
    }
    ref.current = requestAnimationFrame(animateCountUp);
    return () => cancelAnimationFrame(ref.current);
  }, [target, duration]);
  return count;
}

// Animated metric card for Our Impact
function ImpactMetric({ value, suffix, label, delay, color }) {
  const [start, setStart] = useState(false);
  const ref = useRef();
  const count = useCountUp(start ? value : 0, 2000);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let observer;
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      observer = new window.IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setStart(true);
          } else {
            setStart(false);
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(node);
    }
    return () => {
      if (observer && node) observer.unobserve(node);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="p-6 bg-white bg-opacity-80 rounded-lg shadow"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <h3 className="text-4xl font-bold" style={{ color }}>{count}{suffix}</h3>
      <p className="mt-2 text-gray-700">{label}</p>
    </div>
  );
}

// Child component for instructor form

// MAIN COMPONENT
export default function Home1() {
  const location = useLocation();
  useEffect(() => {
  if (location.state?.fromNav) {
    window.scrollTo(0, 0);
  }
}, [location]);
  // Theme state synced with Header
  const [theme, setTheme] = useState('light');
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('theme') || 'light';
      setTheme(storedTheme);
      const handleThemeChange = () => {
        const newTheme = localStorage.getItem('theme') || 'light';
        setTheme(newTheme);
      };
      window.addEventListener('theme-changed', handleThemeChange);
      window.addEventListener('storage', handleThemeChange);
      return () => {
        window.removeEventListener('theme-changed', handleThemeChange);
        window.removeEventListener('storage', handleThemeChange);
      };
    }
  }, []);
  // Instructor form state and logic (must be at top level, before return)
const [formData, setFormData] = useState({
    name: "",
    phoneNumber: "",
    siteArea: "",
    plotLocation: "",
    construction: "",
    houseType: ""
  });

  const [showToast, setShowToast] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Store in localStorage
    const savedForms = JSON.parse(localStorage.getItem("customPackages") || "[]");
    savedForms.push(formData);
    localStorage.setItem("customPackages", JSON.stringify(savedForms));

    // Show toast
    setShowToast(true);
    setToastVisible(true);

    setTimeout(() => {
      setToastVisible(false); // start fade-out
    }, 2500);

    setTimeout(() => {
      setShowToast(false); // remove completely
    }, 3000);

    // Reset form
    setFormData({
      name: "",
      phoneNumber: "",
      siteArea: "",
      plotLocation: "",
      construction: "",
      houseType: ""
    });
  };

  // ...existing code...
  const [streak, setStreak] = useState(0);
  const [selected, setSelected] = useState(null);
  const [question, setQuestion] = useState({});
  const [attemptedToday, setAttemptedToday] = useState(false);
  const [area, setArea] = useState("");
  const [floors, setFloors] = useState(1);
  const [quality, setQuality] = useState("standard");
  const [projectLocation, setProjectLocation] = useState("urban");
  const [extras, setExtras] = useState({ interior: false, landscaping: false });
  const [estimate, setEstimate] = useState(null);

  // ✅ Calculation function
  const calculateEstimate = (e) => {
    e.preventDefault();

    const qualityRates = {
      standard: 1500,
      premium: 2000,
      luxury: 3000,
    };

    const locationFactor = {
      urban: 1.2,
      semiUrban: 1.0,
      rural: 0.85,
    };

    let cost = area * floors * qualityRates[quality];
    cost *= locationFactor[projectLocation];

    if (extras.interior) cost += area * 400;
    if (extras.landscaping) cost += area * 200;

    setEstimate(cost.toFixed(2));
  };
  
  // Carousel logic moved to top level
  const testimonials = [
  {
    title: "Reliable Team, Solid Results",
    text: "The crew delivered our project on schedule and within budget. Their attention to safety and quality was outstanding.",
    name: "Michael Chen",
    role: "Project Manager, Skyline Developments",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 5,
  },
  {
    title: "Exceptional Workmanship",
    text: "Every detail was handled with precision. From foundation to finish, their craftsmanship speaks for itself.",
    name: "David Lee",
    role: "Architect",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: 5,
  },
  {
    title: "Creative Solutions",
    text: "We had a challenging site, but they came up with smart, cost-effective solutions without cutting corners.",
    name: "Priya Singh",
    role: "Owner, Artistry Interiors",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    rating: 4,
  },
  {
    title: "On Time, Every Time",
    text: "Their scheduling is impressive. Even with tight deadlines, they kept everything moving smoothly.",
    name: "Rahul Sharma",
    role: "Real Estate Developer",
    avatar: "https://randomuser.me/api/portraits/men/76.jpg",
    rating: 5,
  },
  {
    title: "Built to Last",
    text: "The finished building is solid and beautiful. It’s clear they use high-quality materials and skilled labor.",
    name: "Emily Carter",
    role: "Homeowner",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
  {
    title: "Professional & Trustworthy",
    text: "Communication was clear throughout the process. I always knew what stage we were in — no surprises.",
    name: "Amit Patel",
    role: "Business Owner",
    avatar: "https://randomuser.me/api/portraits/men/23.jpg",
    rating: 5,
  },
];

const categories = {
  Residential: {
  img: r,
  heading: "Residential Projects",
  desc: "Our residential projects are designed with families in mind, blending comfort, functionality, and aesthetics to create homes that truly enhance everyday living. From contemporary apartments and gated communities to luxury villas and independent houses, we bring architectural elegance and structural durability together. Every project is carefully planned with attention to detail — from high-quality finishes and sustainable materials to smart space utilization that maximizes natural light, ventilation, and energy efficiency. We also focus on integrating modern amenities and future-ready designs, ensuring homes that not only meet today’s lifestyle needs but also add long-term value. Whether it’s a full-scale renovation or a new build from the ground up, our team is committed to on-time delivery, superior craftsmanship, and creating living environments that reflect comfort, security, and pride of ownership.",
},

Commercial: {
  img: c,
  heading: "Commercial Projects",
  desc: "We deliver high-performance commercial spaces that balance design excellence with business functionality, helping enterprises grow in dynamic markets. Our portfolio includes office complexes, retail outlets, shopping malls, co-working hubs, and mixed-use developments — all engineered to meet modern business requirements. We emphasize efficient layouts that improve workflow, cutting-edge designs that enhance brand identity, and sustainable solutions that reduce operational costs. Each project is built with advanced technology, strong compliance with international safety standards, and premium finishes to ensure long-term durability. By collaborating closely with our clients, we create commercial environments that not only attract customers and partners but also boost productivity, inspire employees, and position businesses for long-term success in competitive industries.",
},

  Industrial: {
    img: i,
    heading: "Industrial Projects",
    desc: "Industrial construction demands strength, reliability, and scalability — and that’s where we excel. Our projects range from warehouses and manufacturing units to logistics hubs and large-scale industrial complexes. We prioritize structural safety, operational efficiency, and compliance with regulatory standards to deliver facilities that withstand demanding environments. With advanced engineering techniques and high-grade materials, we ensure every project supports heavy-duty operations while allowing room for future expansion. Our industrial solutions empower businesses to scale faster, operate smoothly, and achieve long-term growth.",
  },
};


  const [activeCategory, setActiveCategory] = useState("Residential");


  const [carouselIndex, setCarouselIndex] = useState(0);
  const prev = () => setCarouselIndex((i) => (i - 3 + testimonials.length) % testimonials.length);
  const next = () => setCarouselIndex((i) => (i + 3) % testimonials.length);
  let cards = testimonials.slice(carouselIndex, carouselIndex + 3);
  if (cards.length < 3) {
    cards = cards.concat(testimonials.slice(0, 3 - cards.length));
  }

  
  return (
    <div className={
      `${theme === 'dark' ? 'min-h-screen bg-black text-white' : 'min-h-screen bg-white text-white'}`
    }>
      
      {/* Hero Section - Full width */}
      <section
        className="relative w-full h-screen overflow-hidden"
      >
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
        ></video>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 
  className="text-4xl md:text-6xl font-bold" 
  style={{ color: theme === 'dark' ? '#fff' : '#fff' }}
>
Find Your Dream Home <span style={{ color: '#00BFFF' }}>Today</span>
</h1>

<p 
  className={`mt-4 max-w-4xl text-lg md:text-xl ${
    theme === 'dark' ? 'text-fff' : 'text-fff'
  }`}
>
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





      {/* Daily Question - Centered container */}
{/* Featured Listings Section */}
<section
  className={`w-full py-16 sm:py-20 ${
    theme === "dark" ? "bg-[#000]" : "bg-[#FFF]"
  }`}
  id="featured-listings"
>
  <div className="max-w-7xl mx-auto px-4">
    {/* Heading */}
    <h2
      className="text-4xl font-bold text-center mb-4"
      style={{ color: theme === "dark" ? "#fff" : "#000" }}
    >
      Featured Listings
    </h2>
    <p
      className={`text-lg text-center mb-12 ${
        theme === "dark" ? "text-gray-300" : "text-gray-600"
      }`}
    >
      Browse our handpicked collection of properties — premium homes, 
      modern apartments, and commercial spaces built to match your lifestyle 
      and investment goals.
    </p>

    {/* Filter Buttons */}
    <div className="flex justify-center gap-6 mb-12">
      {Object.keys(categories).map((name) => (
        <button
          key={name}
          onClick={() => setActiveCategory(name)}
          className={`px-6 py-2 rounded-lg font-medium transition ${
            activeCategory === name
              ? "bg-[#00BFFF] text-white"
              : theme === "dark"
              ? "bg-[#111] text-gray-300 hover:bg-[#222]"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {name}
        </button>
      ))}
    </div>

    {/* Content Layout */}
    <div className="grid md:grid-cols-2 gap-10 items-center">
      {/* Left Image */}
      <div className="w-full">
        <img
          src={categories[activeCategory].img}
          alt={categories[activeCategory].heading}
          className="w-full h-[350px] object-cover rounded-2xl shadow-lg transition-all duration-500"
        />
      </div>

      {/* Right Content */}
      <div className="text-left">
        <h3 className="text-3xl font-semibold mb-4 text-[#00BFFF]">
          {categories[activeCategory].heading}
        </h3>
        <p
          className={`text-lg ${
            theme === "dark" ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {categories[activeCategory].desc}
        </p>
      </div>
    </div>
  </div>
</section>






      

      {/* Why Choose Us - Full width grid */}
{/* Why Choose Us Section */}
<section
  className={`w-full py-20 ${
    theme === "dark" ? "bg-[#0a0f1c] text-white" : "bg-[#f0f9ff] text-gray-900"
  }`}
  id="why-choose-us"
>
  <div className="max-w-7xl mx-auto px-6">
    {/* Heading */}
    <div className="text-center mb-14">
      <h2 className="text-4xl font-bold mb-4">
        Why <span className="text-[#00BFFF]">Choose Us</span>
      </h2>
      <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300">
        Choosing the right construction and real estate partner is one of the
        most important decisions you’ll ever make. Here’s why hundreds of
        clients continue to trust us with their dream projects:
      </p>
    </div>

    {/* Reasons */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
      {[
        {
          title: "Expert Team",
          desc: "Our team includes highly skilled engineers, architects, and designers with decades of combined experience. We bring innovation and precision to every project we handle.",
          icon: "👷‍♂️",
        },
        {
          title: "Top-Notch Quality",
          desc: "We use premium-grade materials and follow strict quality checks at every stage. Durability, safety, and beauty come standard with every construction we deliver.",
          icon: "🏆",
        },
        {
          title: "On-Time Delivery",
          desc: "With structured planning and expert management, we ensure deadlines are met without compromising quality. No delays, no surprises — only results you can rely on.",
          icon: "⏱️",
        },
        {
          title: "Dedicated Support",
          desc: "From first consultation to final handover, our team supports you every step of the way. Even after project completion, we remain just a call away for assistance.",
          icon: "💬",
        },
      ].map((item, i) => (
        <div
          key={i}
          className="flex flex-col items-center text-center p-6 rounded-xl transition-all duration-300 hover:bg-[#00BFFF]/10 hover:shadow-lg cursor-pointer group"
        >
          {/* Icon */}
          <div className="text-6xl mb-4 transition-transform duration-300 group-hover:scale-125 group-hover:animate-bounce">
            {item.icon}
          </div>
          {/* Title */}
          <h3 className="text-xl font-semibold text-[#00BFFF] mb-3">
            {item.title}
          </h3>
          {/* Description */}
          <p
            className={`text-base leading-relaxed ${
              theme === "dark" ? "text-gray-300" : "text-gray-700"
            }`}
          >
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

















{/* Latest Listings Section */}
{/* Latest Listings Section */}
<section
  className={`w-full py-20 ${
    theme === "dark" ? "bg-[#0a0f1c]" : "bg-[#f8fbff]"
  }`}
  id="listings"
>
  <div className="w-full px-6">
    {/* Heading */}
    <div className="text-center mb-16">
      <h2 className="text-5xl font-bold mb-4 text-[#00BFFF]">
        Latest Listings
      </h2>
      <p
        className={`max-w-3xl mx-auto text-lg ${
          theme === "dark" ? "text-gray-300" : "text-gray-600"
        }`}
      >
        Explore our most recent properties — from cozy apartments to luxury
        villas. Every listing is handpicked and built to meet modern living
        standards with style, comfort, and value.
      </p>
    </div>

    {/* Listings Grid */}
    <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
      {[
        {
          img: image1,
          title: "Modern Apartment",
          specs: "2 Bed • 2 Bath • 1,200 sq ft",
          price: "$250,000",
          location: "New York, USA",
          link: "/property/1",
        },
        {
          img: image2,
          title: "Luxury Villa",
          specs: "4 Bed • 3 Bath • 3,500 sq ft",
          price: "$780,000",
          location: "Los Angeles, USA",
          link: "/property/2",
        },
        {
          img: image3,
          title: "Family Home",
          specs: "3 Bed • 2 Bath • 1,800 sq ft",
          price: "$420,000",
          location: "Chicago, USA",
          link: "/property/3",
        },
      ].map((item, i) => (
        <div
          key={i}
          className="rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-[#111] hover:shadow-2xl transition transform hover:-translate-y-2"
        >
          {/* Image with Location Tag */}
          <div className="relative">
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-72 object-cover transition-transform duration-500 hover:scale-105"
            />
            <span className="absolute top-4 left-4 bg-[#00BFFF] text-white text-sm font-medium px-4 py-1 rounded-lg shadow-md">
              📍 {item.location}
            </span>
          </div>

          {/* Content */}
          <div className="p-8 text-center">
            <h3 className="text-2xl font-semibold mb-3 text-[#00BFFF]">
              {item.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-2">
              {item.specs}
            </p>
            <p className="font-bold text-2xl mb-5 text-gray-800 dark:text-gray-100">
              {item.price}
            </p>

            {/* Button with link */}
            <a
              href={item.link}
              className="inline-block bg-[#00BFFF] text-white font-medium py-3 px-8 rounded-lg hover:bg-[#009acd] transition"
            >
              View Details
            </a>
          </div>
        </div>
      ))}
    </div>

    {/* View All Button */}
    <div className="mt-16 text-center">
      <a
        href="/listings"
        className="bg-[#00BFFF] text-white font-semibold py-3 px-12 rounded-lg hover:bg-[#009acd] transition"
      >
        View All Listings
      </a>
    </div>
  </div>
</section>










    {/* Testimonial Carousel Section */}
{/* Testimonials Section */}
<section
  className={`w-full py-20 ${
    theme === "dark" ? "bg-[#0d1b2a]" : "bg-[#e6f7ff]"
  }`}
  id="testimonials"
>
  <div className="max-w-6xl mx-auto px-6 text-center">
    {/* Heading */}
    <h2 className="text-4xl font-bold mb-6 text-[#00BFFF]">
      What Our Clients Say
    </h2>
    <p
      className={`max-w-2xl mx-auto text-lg mb-12 ${
        theme === "dark" ? "text-gray-300" : "text-gray-600"
      }`}
    >
      Genuine feedback from families, homeowners, and businesses who trusted us
      to build their dream properties.
    </p>

    {/* Testimonials Grid */}
    <div className="grid gap-10 md:grid-cols-3">
      {[
        {
          name: "Sarah Johnson",
          role: "Homeowner",
          text: "They delivered my dream house on time with amazing quality. The team was professional and transparent throughout.",
          img: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
          name: "Michael Smith",
          role: "Investor",
          text: "A trustworthy company! They not only completed my project before the deadline but also ensured world-class finishing.",
          img: "https://randomuser.me/api/portraits/men/46.jpg",
        },
        {
          name: "Emily Davis",
          role: "Business Owner",
          text: "Their dedication to detail and customer satisfaction is unmatched. Highly recommend them for any construction needs.",
          img: "https://randomuser.me/api/portraits/women/68.jpg",
        },
      ].map((t, i) => (
        <div
          key={i}
          className="bg-white dark:bg-[#112240] p-8 rounded-2xl shadow-lg transition transform hover:-translate-y-2 hover:shadow-xl"
          data-aos="fade-up"
          data-aos-delay={i * 100}
        >
          <div className="flex flex-col items-center">
            <img
              src={t.img}
              alt={t.name}
              className="w-16 h-16 rounded-full border-2 border-[#00BFFF] mb-4"
            />
            <h3 className="text-lg font-semibold text-[#00BFFF]">
              {t.name}
            </h3>
            <p
              className={`text-sm mb-4 ${
                theme === "dark" ? "text-gray-400" : "text-gray-500"
              }`}
            >
              {t.role}
            </p>
            <p
              className={`italic ${
                theme === "dark" ? "text-gray-200" : "text-gray-700"
              }`}
            >
              "{t.text}"
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>






<section
  className="w-full relative py-20"
  style={{
    background: "linear-gradient(135deg, #00BFFF 0%, #0077b6 100%)",
  }}
>
  <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
    {/* Heading */}
    <h2 className="text-5xl font-bold text-center mb-14 text-white drop-shadow-lg">
      Our Impact in Numbers
    </h2>

    {/* Metrics */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
      {/* Metric 1 */}
      <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform duration-300">
        <div className="flex justify-center mb-4">
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M3 7l9-4 9 4-9 4-9-4z" />
            <path d="M21 10v6l-9 4-9-4v-6" />
            <path d="M3 10l9 4 9-4" />
          </svg>
        </div>
        <h3 className="text-4xl font-extrabold text-white">250+</h3>
        <p className="mt-2 text-lg text-blue-100">Projects Completed</p>
      </div>

      {/* Metric 2 */}
      <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform duration-300">
        <div className="flex justify-center mb-4">
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M12 20l9-5-9-5-9 5 9 5z" />
            <path d="M12 12l9-5-9-5-9 5 9 5z" />
            <path d="M12 12v8" />
          </svg>
        </div>
        <h3 className="text-4xl font-extrabold text-white">50+</h3>
        <p className="mt-2 text-lg text-blue-100">Ongoing Constructions</p>
      </div>

      {/* Metric 3 */}
      <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform duration-300">
        <div className="flex justify-center mb-4">
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M17.657 16.657L13.414 12m0 0L9.172 7.757m4.242 4.243L20 4m-8 8l-4.243 4.243" />
          </svg>
        </div>
        <h3 className="text-4xl font-extrabold text-white">30+</h3>
        <p className="mt-2 text-lg text-blue-100">Cities Served</p>
      </div>

      {/* Metric 4 */}
      <div className="p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform duration-300">
        <div className="flex justify-center mb-4">
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-4xl font-extrabold text-white">98%</h3>
        <p className="mt-2 text-lg text-blue-100">Client Satisfaction</p>
      </div>
    </div>
  </div>
</section>













<div className="relative">
  {/* FORM */}
  <div className={`max-w-full mx-auto shadow-lg rounded-xl p-6 
    ${theme === 'dark' ? 'bg-[#181818] text-white' : 'bg-white text-gray-900'}`}>
      
    <h2 className={`text-4xl font-bold text-center mb-6 mt-10
      ${theme === 'dark' ? 'text-[#00BFFF]' : 'text-blue-400'}`}>
      Need A Custom Package?
    </h2>

    <p className={`text-center mb-10 
      ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
      Please submit the following form and we will get back to you with the best quotation.
    </p>

    <form onSubmit={handleSubmit} 
      className={`p-8 rounded-lg shadow-lg space-y-6 
        ${theme === 'dark' ? 'bg-[#1f1f1f]' : 'bg-white'}`}>

      {/* Name */}
      <div>
        <label className="block font-semibold mb-2">Name</label>
        <input 
          type="text" 
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 
            ${theme === 'dark' 
              ? 'bg-[#181818] text-white border-gray-600 focus:ring-[#00BFFF]' 
              : 'bg-white text-black border-gray-300 focus:ring-blue-400'}`}
          required 
        />
      </div>

      {/* Phone Number */}
      <div>
        <label className="block font-semibold mb-2">Phone Number</label>
        <input 
          type="tel" 
          name="phoneNumber"
          placeholder="Enter your phone number"
          value={formData.phoneNumber}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 
            ${theme === 'dark' 
              ? 'bg-[#181818] text-white border-gray-600 focus:ring-[#00BFFF]' 
              : 'bg-white text-black border-gray-300 focus:ring-blue-400'}`}
          required 
        />
      </div>

      {/* Site Area */}
      <div>
        <label className="block font-medium mb-2">Site Area (Sq.ft)</label>
        <input 
          type="text" 
          name="siteArea"
          placeholder="Enter site area in Sq.ft"
          value={formData.siteArea}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 
            ${theme === 'dark' 
              ? 'bg-[#181818] text-white border-gray-600 focus:ring-[#00BFFF]' 
              : 'bg-white text-black border-gray-300 focus:ring-blue-400'}`}
          required
        />
      </div>

      {/* Plot Location */}
      <div>
        <label className="block font-medium mb-2">Plot Location</label>
        <input 
          type="text" 
          name="plotLocation"
          placeholder="Enter plot location"
          value={formData.plotLocation}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 
            ${theme === 'dark' 
              ? 'bg-[#181818] text-white border-gray-600 focus:ring-[#00BFFF]' 
              : 'bg-white text-black border-gray-300 focus:ring-blue-400'}`}
        />
      </div>

      {/* Construction Type */}
      <div>
        <label className="block font-medium mb-2">Construction Type</label>
        <select 
          name="construction"
          value={formData.construction}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 
            ${theme === 'dark' 
              ? 'bg-[#181818] text-white border-gray-600 focus:ring-[#00BFFF]' 
              : 'bg-white text-black border-gray-300 focus:ring-blue-400'}`}
        >
          <option value="">Select</option>
          <option value="Residential construction">Residential construction</option>
          <option value="Commercial construction">Commercial construction</option>
        </select>
      </div>

      {/* House Type */}
      <div>
        <label className="block font-medium mb-2">House Type</label>
        <select 
          name="houseType"
          value={formData.houseType}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 
            ${theme === 'dark' 
              ? 'bg-[#181818] text-white border-gray-600 focus:ring-[#00BFFF]' 
              : 'bg-white text-black border-gray-300 focus:ring-blue-400'}`}
        >
          <option value="">Select</option>
          <option value="Ground floor">Ground floor</option>
          <option value="Duplex">Duplex</option>
          <option value="Triplex">Triplex</option>
        </select>
      </div>

      {/* Submit Button */}
      <button 
        type="submit"
        className={`w-full font-bold py-3 rounded 
          ${theme === 'dark' 
            ? 'bg-[#00BFFF] text-white hover:bg-blue-500' 
            : 'bg-blue-400 text-white hover:bg-blue-500'}`}
      >
        Submit
      </button>
    </form>
  </div>

  {/* TOAST */}
  {showToast && (
    <div
      className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-lg shadow-lg transition-all duration-500 
        ${toastVisible 
          ? 'opacity-100 translate-y-0 bg-green-600 text-white' 
          : 'opacity-0 translate-y-4 bg-green-600 text-white'}`}
    >
      Your details have been saved!
    </div>
  )}
</div>



    

    </div>
  );
}
