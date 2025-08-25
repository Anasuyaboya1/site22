import React from "react";
import blogHero from "../assets/he5.mp4";
import { motion } from "framer-motion";
import image from "../assets/villa2.jpg";
import image1 from "../assets/villa.jpg";
import image2 from "../assets/villa3.jpg";
// ✅ Sample Blog Data
const latestBlogsDefault = [
  {
    title: "Top 10 Investment-Friendly Cities in 2025",
    description: "Discover the best cities to invest in real estate this year and maximize your ROI.",
    author: "John Realtor",
    image: "https://example.com/images/investment-cities.jpg",
    createdAt: "2025-08-20T10:00:00",
    link: "#"
  },
  {
    title: "How to Stage Your Home for Quick Sale",
    description: "Learn effective home staging tips to sell your property faster and at the best price.",
    author: "Sarah Homes",
    image: "https://example.com/images/home-staging.jpg",
    createdAt: "2025-08-18T14:30:00",
    link: "#"
  },
  {
    title: "Is 2025 the Right Year to Buy Property?",
    description: "An in-depth analysis of the real estate market trends to help you make an informed decision.",
    author: "Mark Realty",
    image: "https://example.com/images/market-trends.jpg",
    createdAt: "2025-08-15T09:15:00",
    link: "#"
  }
];

// ✅ Featured Article
const featuredArticle = {
  title: "Luxury Homes Market Boom in 2025",
  description:
    "Discover why the luxury real estate market is thriving this year and what it means for investors and homebuyers.",
  author: "Emily Realtor",
  image:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1350&q=80",
  createdAt: "2025-08-20T08:00:00",
  link: "#",
  readTime: "5 min read",
  tag: "Luxury"
};

// ✅ Myths & Facts Data
const mythsFacts = [
  { myth: "You must have 20% down payment to buy a house.", fact: "Many lenders allow as little as 3-5% down payment." },
  { myth: "Real estate always appreciates in value.", fact: "Markets fluctuate; research and timing matter." },
  { myth: "The asking price is the final price.", fact: "Negotiations are common in real estate transactions." }
];

// ✅ Features for Service Comparison
const features = [
  "Property Listings",
  "Virtual Tours",
  "Agent Assistance",
  "Home Valuation",
  "Legal Support",
  "Mortgage Assistance",
  "Customer Support"
];

const services = [
  { name: "Basic Plan", features: ["✔️", "—", "—", "✔️", "—", "—", "Email Only"] },
  { name: "Premium Plan", features: ["✔️", "✔️", "✔️", "✔️", "✔️", "—", "24/7 Support"] },
  { name: "Elite Plan", features: ["✔️", "✔️", "✔️", "✔️", "✔️", "✔️", "Priority Support"] }
];

const Blog = () => {
  const [theme, setTheme] = React.useState("light");
  const [latestBlogs, setLatestBlogs] = React.useState(latestBlogsDefault);

  // ✅ Theme Sync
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

  // ✅ Load blogs from localStorage
  React.useEffect(() => {
    const stored = localStorage.getItem("blogs");
    if (stored) {
      setLatestBlogs(JSON.parse(stored));
    }
  }, []);

  // ✅ Helper Classes
  const textMain = theme === "dark" ? "text-white" : "text-gray-900";
  const subText = theme === "dark" ? "text-gray-300" : "text-gray-700";
  const cardBg = theme === "dark" ? "bg-[#1e1e1e]" : "bg-white";
  const bgMain = theme === "dark" ? "bg-[#121212]" : "bg-[#f0faff]";

  return (
    <div className={theme === "dark" ? "min-h-screen bg-black text-white" : "min-h-screen bg-white text-black"}>
      {/* ================= HERO ================= */}
      <section className="relative w-full h-screen flex items-center justify-center">
        <video className="absolute inset-0 w-full h-full object-cover" src={blogHero} autoPlay muted loop />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center px-6 text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover Our <span className="text-[#00bfff]">Real Estate Insights</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Stay ahead in the property market with expert tips, investment strategies, home buying guides, and real estate trends.
          </p>
        </div>
      </section>

      {/* ================= FEATURED ARTICLE ================= */}
<section
  className={`py-20 px-6 transition-colors duration-500 ${
    theme === "dark" ? "bg-[#181818] text-white" : "bg-[#f0f8ff] text-black"
  }`}
>
  <h2
    className={`text-4xl md:text-5xl font-bold text-center mb-12 ${
      theme === "dark" ? "text-white" : "text-black"
    }`}
  >
    Featured <span className="text-[#00bfff]">Article</span>
  </h2>

  <div
    className={`group relative flex flex-col md:flex-row rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500 ${
      theme === "dark" ? "bg-[#222]" : "bg-white"
    }`}
  >
    {/* Image Section - LEFT */}
    <div className="w-full md:w-1/2 relative overflow-hidden">
      <img
        src={featuredArticle.image}
        alt={featuredArticle.title}
        className="w-full h-64 md:h-[400px] object-cover transform transition duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div
        className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full shadow ${
          theme === "dark"
            ? "bg-[#00bfff] text-black"
            : "bg-[#00bfff] text-black"
        }`}
      >
        {featuredArticle.tag}
      </div>
    </div>

    {/* Content Section - RIGHT */}
    <div className="w-full md:w-1/2 p-8 lg:p-10 flex flex-col justify-center">
      <h3
        className={`text-3xl lg:text-4xl font-bold mb-4 ${
          theme === "dark" ? "text-white" : "text-black"
        }`}
      >
        {featuredArticle.title}
      </h3>
      <p
        className={`text-lg leading-relaxed mb-6 text-justify ${
          theme === "dark" ? "text-gray-300" : "text-gray-700"
        }`}
      >
        {featuredArticle.description}
      </p>

      <div
        className={`flex flex-wrap items-center gap-3 text-sm ${
          theme === "dark" ? "text-gray-400" : "text-gray-600"
        }`}
      >
        <span>By {featuredArticle.author}</span>
        <span className="opacity-40">•</span>
        <span>{new Date(featuredArticle.createdAt).toLocaleDateString()}</span>
        <span className="opacity-40">•</span>
        <span>{featuredArticle.readTime}</span>
      </div>

      <a
        href={featuredArticle.link}
        className={`inline-flex items-center w-fit mt-6 px-6 py-3 rounded-full font-semibold transition ${
          theme === "dark"
            ? "bg-blue-500 hover:bg-blue-400 text-white"
            : "bg-[#00bfff] text-white hover:bg-[#009acd]"
        }`}
      >
        Read More →
      </a>
    </div>
  </div>
</section>





      {/* ================= LATEST BLOGS ================= */}
      <section
  className={`py-16 ${theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"}`}
>
  <div className="max-w-7xl mx-auto px-6">
    <h2
      className={`text-4xl md:text-5xl font-bold text-center mb-12 ${textMain}`}
    >
      Latest <span className="text-[#00bfff]">Real Estate Blogs</span>
    </h2>

    <div className="grid md:grid-cols-3 gap-8">
      {/* Blog 1 */}
      <article
        className={`group rounded-2xl shadow transition duration-300 overflow-hidden hover:shadow-xl ${
          theme === "dark" ? "bg-[#222] text-white" : "bg-white text-black"
        }`}
      >
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt="Luxury Apartment Trends"
            className="w-full h-48 object-cover transform transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
        </div>
        <div className="p-6">
          <h3 className={`text-xl font-semibold mb-2 ${textMain}`}>
            Luxury Apartment Trends in 2025
          </h3>
          <p className={`text-sm leading-relaxed mb-3 ${subText}`}>
            Explore the latest features and amenities buyers are seeking in
            premium apartments this year.
          </p>
          <div
            className={`text-xs mb-1 ${
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
          >
            By John Doe
          </div>
          <div
            className={`text-xs ${
              theme === "dark" ? "text-gray-500" : "text-gray-500"
            }`}
          >
            {new Date("2025-08-21").toLocaleString()}
          </div>

          {/* Button 1 */}
          <a
            href="/article"
            className="inline-block mt-4 px-4 py-2 rounded-lg bg-[#00bfff] text-white hover:bg-[#009acd] transition"
          >
            Read More
          </a>
        </div>
      </article>

      {/* Blog 2 */}
      <article
        className={`group rounded-2xl shadow transition duration-300 overflow-hidden hover:shadow-xl ${
          theme === "dark" ? "bg-[#222] text-white" : "bg-white text-black"
        }`}
      >
        <div className="relative overflow-hidden">
          <img
            src={image1}
            alt="Smart Homes"
            className="w-full h-48 object-cover transform transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
        </div>
        <div className="p-6">
          <h3 className={`text-xl font-semibold mb-2 ${textMain}`}>
            Smart Homes: Future of Real Estate
          </h3>
          <p className={`text-sm leading-relaxed mb-3 ${subText}`}>
            How technology and AI are transforming the way we live in modern
            smart homes.
          </p>
          <div
            className={`text-xs mb-1 ${
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
          >
            By Sarah Lee
          </div>
          <div
            className={`text-xs ${
              theme === "dark" ? "text-gray-500" : "text-gray-500"
            }`}
          >
            {new Date("2025-08-20").toLocaleString()}
          </div>

          {/* Button 2 */}
          <a
            href="/article"
            className="inline-block mt-4 px-4 py-2 rounded-lg bg-[#00bfff] text-white hover:bg-[#009acd] transition"
          >
            Explore
          </a>
        </div>
      </article>

      {/* Blog 3 */}
      <article
        className={`group rounded-2xl shadow transition duration-300 overflow-hidden hover:shadow-xl ${
          theme === "dark" ? "bg-[#222] text-white" : "bg-white text-black"
        }`}
      >
        <div className="relative overflow-hidden">
          <img
            src={image2}
            alt="Affordable Housing"
            className="w-full h-48 object-cover transform transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
        </div>
        <div className="p-6">
          <h3 className={`text-xl font-semibold mb-2 ${textMain}`}>
            Affordable Housing in Cities
          </h3>
          <p className={`text-sm leading-relaxed mb-3 ${subText}`}>
            A deep dive into the challenges and opportunities of affordable
            housing projects in urban areas.
          </p>
          <div
            className={`text-xs mb-1 ${
              theme === "dark" ? "text-gray-400" : "text-gray-600"
            }`}
          >
            By Mark Wilson
          </div>
          <div
            className={`text-xs ${
              theme === "dark" ? "text-gray-500" : "text-gray-500"
            }`}
          >
            {new Date("2025-08-18").toLocaleString()}
          </div>

          {/* Button 3 */}
          <a
            href="/article"
            className="inline-block mt-4 px-4 py-2 rounded-lg bg-[#00bfff] text-white hover:bg-[#009acd] transition"
          >
            Details
          </a>
        </div>
      </article>
    </div>
  </div>
</section>


      {/* ================= SERVICE COMPARISON ================= */}
      <section className={`py-16 ${theme === "dark" ? "bg-[#222]" : "bg-[#00bfff]"}`}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">
            Real Estate Service Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border rounded-lg shadow-md text-left border-gray-200">
              <thead className="bg-black text-white">
                <tr>
                  <th className="px-6 py-3">Features</th>
                  {services.map((service, idx) => (
                    <th key={idx} className="px-6 py-3 text-center">
                      {service.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {features.map((feature, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4 font-semibold text-gray-700">{feature}</td>
                    {services.map((service, j) => (
                      <td key={j} className="px-6 py-4 text-center text-gray-600">
                        {service.features[i] || "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= MYTHS & FACTS ================= */}
      <section className={`py-16 ${theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"}`}>
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-[#00bfff]">
            Real Estate Myths & Facts
          </h2>
          <div className="grid md:grid-cols-2 gap-10">
            {mythsFacts.map((item, index) => (
              <div key={index} className="space-y-4">
                <div className="flex gap-2">
                  <h3 className="text-red-600 font-bold">Myth:</h3>
                  <p className={theme === "dark" ? "text-white" : "text-black"}>{item.myth}</p>
                </div>
                <div className="flex gap-2">
                  <h3 className="text-green-600 font-bold">Fact:</h3>
                  <p className={theme === "dark" ? "text-white" : "text-black"}>{item.fact}</p>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-[#00bfff]/40 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
