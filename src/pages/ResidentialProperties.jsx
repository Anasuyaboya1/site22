import React, { useState } from "react";

import heroVideo from "../assets/he2.mp4";
import a1 from "../assets/Residential Properties.jpg"; // main residential property image
import a2 from "../assets/thanks1.jpg"; // background image for benefits section
import a3 from "../assets/a3.jpg"; // CTA image

const faqs = [
  {
    question: "What types of residential properties are available?",
    answer:
      "We offer apartments, villas, penthouses, and gated community plots designed to suit different family needs and budgets.",
  },
  {
    question: "Do you provide budget-friendly options?",
    answer:
      "Yes, we have affordable homes starting from ₹35 Lakhs, as well as premium villas and luxury apartments.",
  },
  {
    question: "Are the properties located in prime areas?",
    answer:
      "Absolutely. All our projects are strategically located near schools, hospitals, IT hubs, and shopping centers.",
  },
  {
    question: "Is home financing support available?",
    answer:
      "Yes, we provide assistance with bank tie-ups, home loans, and easy EMI options to make your purchase hassle-free.",
  },
  {
    question: "Can I expect good returns on investment?",
    answer:
      "Yes, our residential properties are located in high-growth areas with excellent potential for appreciation and rental income.",
  },
];

export default function ResidentialPropertiesPage() {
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
      Explore Premium{" "}
      <span style={{ color: "#00bfff" }}>Residential Properties</span>
    </h1>
    
  </div>
</section>






      {/* Featured Properties */}
<section
  className={`py-16 transition-colors duration-500 ${
    theme === "dark" ? "bg-[#181818] text-white" : "bg-[#f0f8ff] text-black"
  }`}
>
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
    {/* Left: Property Image */}
    <div className="flex justify-center animate-fadeInLeft">
      <img
        src={a1} // replace with your residential property image
        alt="Residential Property"
        className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full"
      />
    </div>

    {/* Right: Property Details */}
    <div className="space-y-4 animate-fadeInRight">
      <h2
        className={`text-3xl font-bold ${
          theme === "dark" ? "text-white" : "text-gray-900"
        }`}
      >
        Residential Properties
      </h2>

      <p
        className={`${
          theme === "dark" ? "text-gray-300" : "text-gray-700"
        }`}
        style={{ textAlign: "justify" }}
      >
        Residential Properties along a sparkling coastline, Sunshine Bay homes boast airy
        interiors and panoramic ocean views. Perfect for families, retirees, or anyone
        dreaming of a relaxed, sun-soaked lifestyle by the sea. Nestled amidst lush
        greenery, Green Valley offers modern apartments with eco-friendly designs,
        walking trails, and serene parks—ideal for nature lovers seeking peace without
        compromising on city connectivity. Luxury villas surrounded by swaying palm trees,
        offering private gardens, spacious layouts, and world-class amenities. A perfect
        blend of tropical living and modern comfort. Stylish high-rise apartments
        overlooking a tranquil lake, designed for those who value both breathtaking views
        and vibrant community living. Each property comes with dedicated parking and 24/7
        security, ensuring peace of mind. Nearby schools, hospitals.
      </p>

      <ul
        className={`space-y-2 ${
          theme === "dark" ? "text-gray-200" : "text-gray-800"
        }`}
      >
        <li className="flex items-center">
          <span className="mr-2">📍</span>
          Facing West
        </li>
        <li className="flex items-center">
          <span className="mr-2">🏠</span>
          Location: FL, USA
        </li>
        <li className="flex items-center">
          <span className="mr-2">🛏️</span>
          3 BHK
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
          Contact Now
        </button>
      </a>
    </div>
  </div>
</section>










      {/* Who It's For */}
      <section
        className={`py-16 ${
          theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"
        }`}
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
          <div>
            <h2
              className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug"
              style={{ color: theme === "dark" ? "#00bfff" : "#222" }}
            >
              Who Should Buy Our Homes?
            </h2>
            <p
              className={`text-lg mb-6 text-justify ${
                theme === "dark" ? "text-gray-200" : "text-gray-700"
              }`}
            >
              Our residential properties are ideal for families, young
              professionals, retirees, and investors looking for secure, modern,
              and well-connected living spaces.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {[
              {
                title: "Families",
                desc: "Spacious homes with parks, schools, and community amenities.",
              },
              {
                title: "Young Professionals",
                desc: "Stylish apartments close to offices, IT parks, and transport.",
              },
              {
                title: "Investors",
                desc: "High-growth properties with excellent rental returns.",
              },
              {
                title: "Retirees",
                desc: "Peaceful gated communities for comfortable senior living.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`p-6 rounded-2xl shadow-md hover:shadow-lg transition ${
                  theme === "dark" ? "bg-[#222]" : "bg-[#fdfcf9]"
                }`}
              >
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ color: "#00bfff" }}
                >
                  {card.title}
                </h3>
                <p
                  className={
                    theme === "dark" ? "text-gray-200" : "text-gray-600"
                  }
                >
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>







      {/* Benefits */}
      <section
        className="relative w-full bg-cover bg-center py-20"
        style={{ backgroundImage: `url(${a2})` }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "rgba(0,191,255,0.7)" }}
        ></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-12 drop-shadow-lg">
            Why Choose Our Residential Properties?
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "Prime Locations",
                desc: "Close to IT hubs, schools, hospitals, and shopping centers.",
              },
              {
                title: "Modern Amenities",
                desc: "Clubhouse, swimming pool, gyms, and kids’ play areas.",
              },
              {
                title: "Luxury & Comfort",
                desc: "Spacious layouts and high-quality interiors.",
              },
              {
                title: "Investment Value",
                desc: "Excellent potential for appreciation and rental income.",
              },
              {
                title: "Trusted Developers",
                desc: "Reliable projects with clear documentation and quality build.",
              },
              {
                title: "Flexible Options",
                desc: "Choose from apartments, villas, and duplexes.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`backdrop-blur-md p-6 rounded-2xl shadow-lg hover:scale-105 transition ${
                  theme === "dark"
                    ? "bg-[#222] text-white"
                    : "bg-white text-black"
                }`}
              >
                <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                <p className="text-sm">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>






      {/* FAQs */}
      <section
        className={`py-16 ${
          theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2
            className="text-4xl md:text-5xl font-bold text-center mb-12"
            style={{ color: "#00bfff" }}
          >
            Frequently Asked Questions
          </h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`rounded-2xl shadow-md p-6 cursor-pointer transition hover:shadow-lg ${
                  theme === "dark"
                    ? "bg-[#222] text-white"
                    : "bg-white text-black"
                }`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <span
                    className="font-bold text-xl"
                    style={{ color: "#00bfff" }}
                  >
                    {openIndex === index ? "-" : "+"}
                  </span>
                </div>
                {openIndex === index && (
                  <p
                    className={
                      theme === "dark" ? "mt-4 text-gray-200" : "mt-4 text-gray-600"
                    }
                  >
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className={`py-20 ${theme === "dark" ? "bg-[#222]" : "bg-[#00bfff]"}`}
      >
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center px-6">
          <div className="space-y-6 flex flex-col justify-center h-full">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Ready to{" "}
              <span style={{ color: "#fff" }}>Book Your Dream Home</span>?
            </h2>
            <p
              className={`text-lg ${
                theme === "dark" ? "text-gray-200" : "text-gray-700"
              }`}
            >
              Explore our exclusive range of apartments and villas today and
              find a home that matches your lifestyle.
            </p>
            <button
              className={`px-8 py-4 font-semibold rounded-xl shadow-md transition self-start lg:self-auto ${
                theme === "dark"
                  ? "bg-white text-black hover:bg-gray-200"
                  : "bg-[#fff] text-black hover:bg-[#0099cc]"
              }`}
            >
              Contact Us Today
            </button>
          </div>
          <div className="flex justify-center items-center h-full">
            <img
              src={a2}
              alt="Residential CTA"
              className="rounded-2xl shadow-lg w-full max-w-xl object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
