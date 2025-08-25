import React, { useState } from "react";

import heroVideo from "../assets/he7.mp4";
import a1 from "../assets/Residential Properties.jpg"; // main service image
import a2 from "../assets/thanks1.jpg"; // background image for benefits section
import a3 from "../assets/a3.jpg"; // CTA image

const faqs = [
  {
    question: "What services do you provide under property management?",
    answer:
      "We offer tenant management, rent collection, maintenance coordination, property inspections, and legal compliance services to ensure hassle-free property ownership.",
  },
  {
    question: "Do you handle both residential and commercial properties?",
    answer:
      "Yes, we manage residential apartments, villas, and commercial spaces, ensuring maximum returns and minimal stress for property owners.",
  },
  {
    question: "Can you help with tenant placement?",
    answer:
      "Absolutely! We handle tenant screening, leasing agreements, and move-in coordination to find reliable tenants for your property.",
  },
  {
    question: "How do you handle maintenance requests?",
    answer:
      "Our team coordinates all maintenance and repair requests promptly, using trusted vendors to keep your property in top condition.",
  },
  {
    question: "Is there a service fee for property management?",
    answer:
      "Yes, our service fee is competitive and transparent, calculated as a percentage of rental income or a fixed monthly fee depending on the service package.",
  },
];

export default function PropertyManagementPage() {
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
            Professional <span style={{ color: "#00bfff" }}>Property Management</span>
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
        alt="Property Management"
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
        Our Property Management Services
      </h2>

      <p
        className={`${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}
        style={{ textAlign: "justify" }}
      >
        We manage your properties professionally to maximize your returns while
        minimizing your stress. Our services include tenant management, rent
        collection, regular inspections, maintenance coordination, and legal
        compliance. Whether you own residential or commercial properties, our
        experienced team ensures your investments are protected and profitable.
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
          <span className="mr-2">💼</span>
          Full-Service Management
        </li>
        <li className="flex items-center">
          <span className="mr-2">📈</span>
          Maximize Returns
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
          Get Started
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
              Our property management solutions are ideal for individual property owners, real estate investors, and landlords seeking reliable management services for residential or commercial properties.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            {[
              { title: "Property Owners", desc: "Stress-free management of your residential or commercial properties." },
              { title: "Investors", desc: "Maximize rental returns and property value with professional oversight." },
              { title: "Landlords", desc: "Reliable tenant placement, rent collection, and maintenance services." },
              { title: "Real Estate Professionals", desc: "Comprehensive support for property portfolios." },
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
            Why Choose Our Property Management?
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { title: "Tenant Management", desc: "Screening, leasing, and reliable tenant coordination." },
              { title: "Maintenance & Repairs", desc: "Prompt handling of all property maintenance needs." },
              { title: "Rent Collection", desc: "Timely collection and accounting of rental income." },
              { title: "Legal Compliance", desc: "Ensuring your property adheres to all regulations." },
              { title: "Transparent Reporting", desc: "Regular updates on property status and financials." },
              { title: "Maximized ROI", desc: "Optimize income and property value with expert management." },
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
              Ready to <span style={{ color: "#fff" }}>Simplify Your Property Management</span>?
            </h2>
            <p className={`text-lg ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}>
              Contact us today and let our experts manage your properties efficiently while maximizing returns.
            </p>
            <button className={`px-8 py-4 font-semibold rounded-xl shadow-md transition self-start lg:self-auto ${theme === "dark" ? "bg-white text-black hover:bg-gray-200" : "bg-[#fff] text-black hover:bg-[#0099cc]"}`}>
              Contact Us Today
            </button>
          </div>
          <div className="flex justify-center items-center h-full">
            <img src={a3} alt="Property Management CTA" className="rounded-2xl shadow-lg w-full max-w-xl object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
}
