import React, { useState } from "react";

import heroVideo from "../assets/he9.mp4";
import a1 from "../assets/Residential Properties.jpg"; // main service image
import a2 from "../assets/thanks1.jpg"; // background image for benefits section
import a3 from "../assets/a3.jpg"; // CTA image

const faqs = [
  {
    question: "What types of interior design services do you offer?",
    answer:
      "We provide complete interior design, renovation, remodeling, space optimization, and custom furniture solutions for residential and commercial properties.",
  },
  {
    question: "Do you handle renovation projects for individual homeowners?",
    answer:
      "Yes, we specialize in helping individual homeowners transform their spaces according to their style, needs, and budget.",
  },
  {
    question: "Can you help with both modern and traditional designs?",
    answer:
      "Absolutely! Our designers are skilled in various styles including modern, contemporary, traditional, minimalist, and luxury interiors.",
  },
  {
    question: "Do you manage the entire renovation process?",
    answer:
      "Yes, from initial design concepts to material procurement and execution, we handle every stage for a seamless renovation experience.",
  },
  {
    question: "How long does a typical renovation take?",
    answer:
      "Project timelines vary depending on the scope, but we provide a detailed schedule and regular updates to ensure timely completion.",
  },
];

export default function InteriorRenovationPage() {
  const [theme, setTheme] = useState("light");
  const [openIndex, setOpenIndex] = useState(null);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const storedTheme = localStorage.getItem("theme") || "light";
      setTheme(storedTheme);
      const handleThemeChange = () => {
        const newTheme = localStorage.getItem("theme") || "light";
        setTheme(newTheme);
      };
      window.addEventListener("theme-changed", handleThemeChange);
      window.addEventListener("storage", handleThemeChange);
      return () => {
        window.removeEventListener("theme-changed", handleThemeChange);
        window.removeEventListener("storage", handleThemeChange);
      };
    }
  }, []);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      className={`${
        theme === "dark"
          ? "min-h-screen bg-black text-white"
          : "min-h-screen bg-white text-black"
      }`}
    >
      {/* Hero Section */}
      <section className="relative w-full h-screen grid place-items-center text-center overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
        <div className="relative z-10 px-4 sm:px-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 leading-snug text-white">
            Transform Your Space with <span style={{ color: "#00bfff" }}>Interior & Renovation Services</span>
          </h1>
          
        </div>
      </section>

      {/* Featured Services */}
<section
  className={`py-16 transition-colors duration-500 ${
    theme === "dark" ? "bg-[#181818] text-white" : "bg-[#f0f8ff] text-black"
  }`}
>
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
    {/* Left: Service Image */}
    <div className="flex justify-center animate-fadeInLeft">
      <img
        src={a1}
        alt="Interior & Renovation"
        className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full"
      />
    </div>

    {/* Right: Service Details */}
    <div className="space-y-4 animate-fadeInRight">
      <h2
        className={`text-3xl font-bold ${
          theme === "dark" ? "text-white" : "text-gray-900"
        }`}
      >
        Our Interior & Renovation Services
      </h2>

      <p
        className={`${
          theme === "dark" ? "text-gray-300" : "text-gray-700"
        }`}
        style={{ textAlign: "justify" }}
      >
        We offer personalized interior design and renovation solutions for
        individual homeowners. Our services include full home redesign, modular
        kitchen design, bathroom and bedroom renovation, furniture
        customization, and project management. We ensure every detail aligns
        with your vision and lifestyle.
      </p>

      <ul
        className={`space-y-2 ${
          theme === "dark" ? "text-gray-200" : "text-gray-800"
        }`}
      >
        <li className="flex items-center">
          <span className="mr-2">🏡</span>
          Residential Spaces
        </li>
        <li className="flex items-center">
          <span className="mr-2">🎨</span>
          Custom Designs
        </li>
        <li className="flex items-center">
          <span className="mr-2">🛠️</span>
          Full Renovation Services
        </li>
      </ul>

      <a href="/contactus" target="_blank" rel="noopener noreferrer">
        <button
          className={`mt-6 px-6 py-3 rounded-lg transition ${
            theme === "dark"
              ? "bg-blue-500 hover:bg-blue-400 text-white"
              : "bg-blue-600 hover:bg-blue-500 text-white"
          }`}
        >
          Schedule Consultation
        </button>
      </a>
    </div>
  </div>
</section>


      {/* Who It's For */}
      <section className={`py-16 ${theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"}`}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug" style={{ color: theme === "dark" ? "#00bfff" : "#222" }}>
              Who Can Benefit From Our Services?
            </h2>
            <p className={`text-lg mb-6 text-justify ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}>
              Our interior and renovation services are perfect for homeowners, apartment owners, and real estate investors looking to enhance property value, functionality, and aesthetics.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {[
              { title: "Homeowners", desc: "Transform your living spaces with expert design and renovation." },
              { title: "Apartment Owners", desc: "Upgrade your units for comfort, style, and functionality." },
              { title: "Investors", desc: "Increase property value with strategic renovations." },
              { title: "Interior Enthusiasts", desc: "Bring your dream interiors to life with our team." },
            ].map((card) => (
              <div key={card.title} className={`p-6 rounded-2xl shadow-md hover:shadow-lg transition ${theme === "dark" ? "bg-[#222]" : "bg-[#fdfcf9]"}`}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: "#00bfff" }}>
                  {card.title}
                </h3>
                <p className={theme === "dark" ? "text-gray-200" : "text-gray-600"}>
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative w-full bg-cover bg-center py-20" style={{ backgroundImage: `url(${a2})` }}>
        <div className="absolute inset-0" style={{ background: "rgba(0,191,255,0.7)" }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12 drop-shadow-lg">
            Why Choose Our Interior & Renovation Services?
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { title: "Customized Designs", desc: "Tailored interiors to match your style and preferences." },
              { title: "Expert Craftsmanship", desc: "Professional execution for flawless results." },
              { title: "Material Selection", desc: "High-quality materials and finishes for durability." },
              { title: "Project Management", desc: "End-to-end management for hassle-free renovations." },
              { title: "Timely Completion", desc: "We stick to schedules and keep you updated." },
              { title: "Enhanced Property Value", desc: "Increase comfort, aesthetics, and market value." },
            ].map((card) => (
              <div key={card.title} className={`backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition ${theme === "dark" ? "bg-[#222] text-white" : "bg-white text-black"}`}>
                <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                <p className="text-sm">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className={`py-16 ${theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"}`}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: "#00bfff" }}>
            Frequently Asked Questions
          </h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`rounded-2xl shadow-md p-6 cursor-pointer transition hover:shadow-lg ${theme === "dark" ? "bg-[#222] text-white" : "bg-white text-black"}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <span className="font-bold text-xl" style={{ color: "#00bfff" }}>
                    {openIndex === index ? "-" : "+"}
                  </span>
                </div>
                {openIndex === index && (
                  <p className={theme === "dark" ? "mt-4 text-gray-200" : "mt-4 text-gray-600"}>
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-20 ${theme === "dark" ? "bg-[#222]" : "bg-[#00bfff]"}`}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center px-6">
          <div className="space-y-6 flex flex-col justify-center h-full">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Ready to <span style={{ color: "#fff" }}>Transform Your Home?</span>
            </h2>
            <p className={`text-lg ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}>
              Contact us today to schedule a consultation and start your interior design or renovation project with our experts.
            </p>
            <button className={`px-8 py-4 font-semibold rounded-xl shadow-md transition self-start lg:self-auto ${theme === "dark" ? "bg-white text-black hover:bg-gray-200" : "bg-[#fff] text-black hover:bg-[#0099cc]"}`}>
              Schedule Consultation
            </button>
          </div>
          <div className="flex justify-center items-center h-full">
            <img src={a3} alt="Interior Renovation CTA" className="rounded-2xl shadow-lg w-full max-w-xl object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
