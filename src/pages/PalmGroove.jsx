import React, { useState } from "react";

import heroVideo from "../assets/he8.mp4";
import a1 from "../assets/Residential Properties.jpg"; // villa image
import a2 from "../assets/thanks1.jpg"; // background image for benefits section
import a3 from "../assets/a3.jpg"; // CTA image

const faqs = [
  {
    question: "Where are Palm Grove Villas located?",
    answer:
      "Palm Grove Villas are situated in a prime, serene location with easy access to schools, hospitals, shopping centers, and IT hubs.",
  },
  {
    question: "What types of villas are available?",
    answer:
      "We offer 3BHK, 4BHK, and 5BHK luxury villas with spacious layouts, private gardens, and modern interiors.",
  },
  {
    question: "Are the villas ready-to-move-in?",
    answer:
      "Yes, select villas are ready-to-move-in while others are under final stages of construction with timely possession guarantees.",
  },
  {
    question: "What amenities are included?",
    answer:
      "Palm Grove Villas come with clubhouse, swimming pool, landscaped gardens, jogging tracks, and 24/7 security.",
  },
  {
    question: "Is financing available for buyers?",
    answer:
      "Yes, we provide assistance with home loans, easy EMI options, and tie-ups with multiple banks to make purchasing convenient.",
  },
];

export default function PalmGroveVillasPage() {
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
    <div className={`${theme === "dark" ? "min-h-screen bg-black text-white" : "min-h-screen bg-white text-black"}`}>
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
            Welcome to <span style={{ color: "#00bfff" }}>Palm Grove Villas</span>
          </h1>
          
        </div>
      </section>

      {/* Featured Villas */}
<section
  className={`py-16 transition-colors duration-500 ${
    theme === "dark" ? "bg-[#181818] text-white" : "bg-[#f0f8ff] text-black"
  }`}
>
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
    {/* Left: Image */}
    <div className="flex justify-center animate-fadeInLeft">
      <img
        src={a1}
        alt="Palm Grove Villas"
        className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full"
      />
    </div>

    {/* Right: Text Content */}
    <div className="space-y-4 animate-fadeInRight">
      <h2
        className={`text-3xl font-bold ${
          theme === "dark" ? "text-white" : "text-gray-900"
        }`}
      >
        Luxury Villas Designed for Modern Living
      </h2>

      <p
        className={`${
          theme === "dark" ? "text-gray-300" : "text-gray-700"
        }`}
        style={{ textAlign: "justify" }}
      >
        Palm Grove Villas offer premium 3BHK, 4BHK, and 5BHK homes with
        contemporary designs, private gardens, and ample space for families to
        live comfortably. Enjoy serene surroundings, lush landscapes, and
        state-of-the-art amenities that cater to a sophisticated lifestyle.
      </p>

      <ul
        className={`space-y-2 ${
          theme === "dark" ? "text-gray-200" : "text-gray-800"
        }`}
      >
        <li className="flex items-center">
          <span className="mr-2">🏡</span>3-5 BHK Luxury Villas
        </li>
        <li className="flex items-center">
          <span className="mr-2">🌳</span>Private Gardens & Landscaped Areas
        </li>
        <li className="flex items-center">
          <span className="mr-2">🏊</span>Clubhouse & Swimming Pool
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
          Book Your Villa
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
              Who Should Consider Palm Grove Villas?
            </h2>
            <p className={`text-lg mb-6 text-justify ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}>
              Ideal for families, investors, and professionals looking for a luxurious and peaceful lifestyle with modern amenities and excellent connectivity.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {[
              { title: "Families", desc: "Spacious villas with private gardens and top-class amenities for family living." },
              { title: "Investors", desc: "High-potential real estate investment with guaranteed value appreciation." },
              { title: "Professionals", desc: "Serene and secure environment perfect for modern professionals." },
              { title: "Retirees", desc: "Peaceful living with luxury comforts and community facilities." },
            ].map((card) => (
              <div key={card.title} className={`p-6 rounded-2xl shadow-md hover:shadow-lg transition ${theme === "dark" ? "bg-[#222]" : "bg-[#fdfcf9]"}`}>
                <h3 className="text-xl font-semibold mb-2" style={{ color: "#00bfff" }}>{card.title}</h3>
                <p className={theme === "dark" ? "text-gray-200" : "text-gray-600"}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative w-full bg-cover bg-center py-20" style={{ backgroundImage: `url(${a2})` }}>
        <div className="absolute inset-0" style={{ background: "rgba(0,191,255,0.7)" }}></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12 drop-shadow-lg">Why Choose Palm Grove Villas?</h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { title: "Prime Location", desc: "Convenient access to schools, hospitals, and shopping hubs." },
              { title: "Modern Amenities", desc: "Swimming pool, clubhouse, jogging tracks, and landscaped gardens." },
              { title: "Luxury Living", desc: "Spacious, high-quality villas with premium interiors." },
              { title: "Secure Community", desc: "24/7 security and gated community for peace of mind." },
              { title: "Investment Potential", desc: "High-value property with excellent appreciation opportunities." },
              { title: "Eco-Friendly Design", desc: "Sustainable architecture and greenery integrated within the villas." },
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
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" style={{ color: "#00bfff" }}>Frequently Asked Questions</h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className={`rounded-2xl shadow-md p-6 cursor-pointer transition hover:shadow-lg ${theme === "dark" ? "bg-[#222] text-white" : "bg-white text-black"}`} onClick={() => toggleFAQ(index)}>
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <span className="font-bold text-xl" style={{ color: "#00bfff" }}>{openIndex === index ? "-" : "+"}</span>
                </div>
                {openIndex === index && <p className={theme === "dark" ? "mt-4 text-gray-200" : "mt-4 text-gray-600"}>{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`py-20 ${theme === "dark" ? "bg-[#222]" : "bg-[#00bfff]"}`}>
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center px-6">
          <div className="space-y-6 flex flex-col justify-center h-full">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">Ready to <span style={{ color: "#fff" }}>Own Your Dream Villa?</span></h2>
            <p className={`text-lg ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}>
              Contact us today to schedule a visit and secure your luxurious Palm Grove Villa.
            </p>
            <button className={`px-8 py-4 font-semibold rounded-xl shadow-md transition self-start lg:self-auto ${theme === "dark" ? "bg-white text-black hover:bg-gray-200" : "bg-[#fff] text-black hover:bg-[#0099cc]"}`}>
              Schedule a Visit
            </button>
          </div>
          <div className="flex justify-center items-center h-full">
            <img src={a3} alt="Palm Grove Villas CTA" className="rounded-2xl shadow-lg w-full max-w-xl object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
