import React, { useState } from "react";

import heroVideo from "../assets/he6.mp4";
import a1 from "../assets/Residential Properties.jpg"; // main service image
import a2 from "../assets/thanks1.jpg"; // background image for benefits section
import a3 from "../assets/a3.jpg"; // CTA image

const faqs = [
  {
    question: "What types of real estate investments do you offer?",
    answer:
      "We provide investment opportunities in residential apartments, villas, commercial spaces, and land plots to suit diverse investor needs.",
  },
  {
    question: "Can beginners invest in real estate?",
    answer:
      "Absolutely! We guide individual investors through the process, offering personalized investment strategies and market insights.",
  },
  {
    question: "Do you help with property acquisition and legal processes?",
    answer:
      "Yes, we handle property selection, documentation, legal compliance, and registration to ensure a seamless investment experience.",
  },
  {
    question: "What kind of returns can I expect?",
    answer:
      "Returns vary by property type and location, but we focus on high-growth areas that offer excellent potential for capital appreciation and rental income.",
  },
  {
    question: "Is property management included?",
    answer:
      "Yes, we provide optional property management services to help investors maximize rental income and maintain their properties efficiently.",
  },
];

export default function RealEstateInvestmentsPage() {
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
            Invest in <span style={{ color: "#00bfff" }}>Real Estate</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto text-white">
            
          </p>
        </div>
      </section>

      {/* Featured Investments */}
      {/* Investment Section */}
<section
  className={`py-16 transition-colors duration-500 ${
    theme === "dark" ? "bg-[#181818] text-white" : "bg-[#f0f8ff] text-black"
  }`}
>
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
    {/* Left: Investment Image */}
    <div className="flex justify-center animate-fadeInLeft">
      <img
        src={a1}
        alt="Real Estate Investments"
        className="rounded-2xl shadow-lg w-full max-w-md md:max-w-full"
      />
    </div>

    {/* Right: Investment Details */}
    <div className="space-y-4 animate-fadeInRight">
      <h2
        className={`text-3xl font-bold ${
          theme === "dark" ? "text-white" : "text-gray-900"
        }`}
      >
        Our Real Estate Investment Opportunities
      </h2>

      <p
        className={`${
          theme === "dark" ? "text-gray-300" : "text-gray-700"
        }`}
        style={{ textAlign: "justify" }}
      >
        We provide a curated selection of investment options tailored for
        individual investors. Choose from residential apartments, villas,
        commercial properties, and high-potential land plots. Our team ensures
        transparency, expert guidance, and support throughout your investment
        journey.
      </p>

      <ul
        className={`space-y-2 ${
          theme === "dark" ? "text-gray-200" : "text-gray-800"
        }`}
      >
        <li className="flex items-center">
          <span className="mr-2">🏢</span>
          Residential & Commercial
        </li>
        <li className="flex items-center">
          <span className="mr-2">💹</span>
          High ROI Potential
        </li>
        <li className="flex items-center">
          <span className="mr-2">🔑</span>
          Hassle-Free Process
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
          Start Investing
        </button>
      </a>
    </div>
  </div>
</section>

{/* Who It's For Section */}
<section
  className={`py-16 transition-colors duration-500 ${
    theme === "dark" ? "bg-[#222] text-white" : "bg-[#e6f7ff] text-black"
  }`}
>
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
    {/* Left: Heading & Text */}
    <div>
      <h2
        className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug"
        style={{ color: theme === "dark" ? "#00bfff" : "#222" }}
      >
        Who Can Benefit From Real Estate Investments?
      </h2>
      <p
        className={`text-lg mb-6 text-justify ${
          theme === "dark" ? "text-gray-200" : "text-gray-700"
        }`}
      >
        Our investment solutions are ideal for individual investors, first-time
        buyers, seasoned property owners, and anyone looking to diversify their
        portfolio with secure, high-return real estate options.
      </p>
    </div>

    {/* Right: Cards */}
    <div className="grid lg:grid-cols-2 gap-6">
      {[
        {
          title: "Individual Investors",
          desc: "Grow wealth with high-potential real estate properties.",
        },
        {
          title: "First-Time Buyers",
          desc: "Guidance and support for safe entry into property investment.",
        },
        {
          title: "Seasoned Investors",
          desc: "Expand and diversify your existing property portfolio.",
        },
        {
          title: "Real Estate Enthusiasts",
          desc: "Access curated properties with strong growth prospects.",
        },
      ].map((card) => (
        <div
          key={card.title}
          className={`p-6 rounded-2xl shadow-md hover:shadow-lg transition ${
            theme === "dark" ? "bg-[#181818]" : "bg-[#fdfcf9]"
          }`}
        >
          <h3
            className="text-xl font-semibold mb-2"
            style={{ color: "#00bfff" }}
          >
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
              Ready to <span style={{ color: "#fff" }}>Start Your Real Estate Investment</span>?
            </h2>
            <p className={`text-lg ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}>
              Contact us today to explore profitable real estate investment opportunities tailored for individual investors.
            </p>
            <button className={`px-8 py-4 font-semibold rounded-xl shadow-md transition self-start lg:self-auto ${theme === "dark" ? "bg-white text-black hover:bg-gray-200" : "bg-[#fff] text-black hover:bg-[#0099cc]"}`}>
              Contact Us Today
            </button>
          </div>
          <div className="flex justify-center items-center h-full">
            <img src={a3} alt="Real Estate Investment CTA" className="rounded-2xl shadow-lg w-full max-w-xl object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
