// src/pages/aboutus.jsx
import React from "react";
import aboutHero from "../assets/he3.mp4";
import missionImg from "../assets/mission.avif";
import e1 from "../assets/e1.avif";
import e2 from "../assets/e2.jpeg";
import e3 from "../assets/e3.jpg";
import e4 from "../assets/e4.jpg";
import e5 from "../assets/e5.jpg";
import e6 from "../assets/e6.jpg";

const communityPrograms = [
  {
    title: "Free Learning Access",
    description:
      "We've provided over 10,000 free course enrollments to students from underprivileged communities, helping bridge the digital education gap.",
    stat: "10,000+ Students Empowered",
  },
  {
    title: "Environmental Awareness",
    description:
      "Our platform promotes eco-friendly practices by using digital-first content delivery, reducing paper usage and carbon footprint by 35%.",
    stat: "35% Carbon Reduction",
  },
  {
    title: "Scholarship & Grants",
    description:
      "We offer scholarships and micro-grants to support talented learners, enabling them to access premium courses and skill-building programs.",
    stat: "$200K+ in Scholarships",
  },
  {
    title: "Diversity & Inclusion",
    description:
      "Our students come from over 40 countries and diverse backgrounds. We are committed to creating an inclusive learning environment for all.",
    stat: "40+ Countries Represented",
  },
  {
    title: "Volunteer Mentorship",
    description:
      "Our educators and alumni have volunteered over 5,000 hours mentoring students, guiding them through career and project challenges.",
    stat: "5,000+ Volunteer Hours",
  },
  {
    title: "Tech for Social Good",
    description:
      "We develop tools and projects that leverage technology to enhance learning accessibility and provide educational resources to underserved communities.",
    stat: "5+ Digital Initiatives",
  },
];

export default function AboutHero() {
  // Theme state synced with Header
  const [theme, setTheme] = React.useState("light");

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

  // ----- Construction Cost Estimator state + logic (added to fix crash) -----
  const [area, setArea] = React.useState("");
  const [floors, setFloors] = React.useState(1);
  const [quality, setQuality] = React.useState("standard");
  const [projectLocation, setProjectLocation] = React.useState("urban");
  const [extras, setExtras] = React.useState({
    interior: false,
    landscaping: false,
  });
  const [estimate, setEstimate] = React.useState(null);

  const calculateEstimate = (e) => {
    e.preventDefault();

    const a = parseFloat(area) || 0;
    const f = parseInt(floors, 10) || 1;

    let baseRate = 1200; // ₹/sqft
    if (quality === "premium") baseRate = 1600;
    if (quality === "luxury") baseRate = 2000;

    if (projectLocation === "semiUrban") baseRate *= 0.9;
    if (projectLocation === "rural") baseRate *= 0.8;

    let extraCost = 0;
    if (extras.interior) extraCost += 400; // ₹/sqft
    if (extras.landscaping) extraCost += 200; // ₹/sqft

    const total = a * f * (baseRate + extraCost);
    setEstimate(total.toLocaleString("en-IN"));
  };
  // -------------------------------------------------------------------------

  return (
    <div
      className={`${
        theme === "dark" ? "min-h-screen bg-black text-white" : "min-h-screen bg-white text-black"
      }`}
    >
      {/* Hero Section */}
      <section className="relative w-full h-screen overflow-hidden">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={aboutHero}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white">
            About <span style={{ color: "#00BFFF" }}>Us</span>
          </h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl text-white">
            We are a leading real estate company committed to helping you find your dream
            property. From residential homes to commercial spaces
          </p>
        </div>
      </section>

      {/* Our Journey Through the Years Timeline Section */}
      <section className={`w-full py-16 ${theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"}`}>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-14" style={{ color: "#00BFFF" }}>
            Our Journey Through the Years
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 top-0 w-1 bg-[#00BFFF] h-full transform -translate-x-1/2" />
            <div className="flex flex-col gap-16">
              {/* 2018 */}
              <div className="relative flex items-center min-h-[180px]">
                <div className="w-1/2 flex justify-end pr-8">
                  <div
                    className={`rounded-lg shadow-lg p-8 w-full max-w-md ml-auto transition-transform duration-300 hover:scale-105 hover:shadow-2xl ${
                      theme === "dark" ? "bg-[#222]" : "bg-white"
                    }`}
                  >
                    <div className="font-bold mb-2" style={{ color: "#00BFFF" }}>
                      2018
                    </div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Company Founded
                    </h3>
                    <p className={theme === "dark" ? "text-gray-200" : "text-gray-700"}>
                      Started with a small team and a vision to provide quality real estate
                      solutions to clients.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center z-10">
                  <span className="bg-[#00BFFF] text-white rounded-full px-4 py-2 font-bold text-lg shadow-lg">
                    2018
                  </span>
                </div>
                <div className="w-1/2" />
              </div>

              {/* 2019 */}
              <div className="relative flex items-center min-h-[180px]">
                <div className="w-1/2" />
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center z-10">
                  <span className="bg-[#00BFFF] text-white rounded-full px-4 py-2 font-bold text-lg shadow-lg">
                    2019
                  </span>
                </div>
                <div className="w-1/2 flex justify-start pl-8">
                  <div
                    className={`rounded-lg shadow-lg p-8 w-full max-w-md mr-auto transition-transform duration-300 hover:scale-105 hover:shadow-2xl ${
                      theme === "dark" ? "bg-[#222]" : "bg-white"
                    }`}
                  >
                    <div className="font-bold mb-2" style={{ color: "#00BFFF" }}>
                      2019
                    </div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      First 50 Properties Sold
                    </h3>
                    <p className={theme === "dark" ? "text-gray-200" : "text-gray-700"}>
                      Successfully completed transactions for our first 50 residential and
                      commercial properties.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2020 */}
              <div className="relative flex items-center min-h-[180px]">
                <div className="w-1/2 flex justify-end pr-8">
                  <div
                    className={`rounded-lg shadow-lg p-8 w-full max-w-md ml-auto transition-transform duration-300 hover:scale-105 hover:shadow-2xl ${
                      theme === "dark" ? "bg-[#222]" : "bg-white"
                    }`}
                  >
                    <div className="font-bold mb-2" style={{ color: "#00BFFF" }}>
                      2020
                    </div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Digital Listings Launched
                    </h3>
                    <p className={theme === "dark" ? "text-gray-200" : "text-gray-700"}>
                      Introduced a fully online property listing platform for easier client
                      access and virtual tours.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center z-10">
                  <span className="bg-[#00BFFF] text-white rounded-full px-4 py-2 font-bold text-lg shadow-lg">
                    2020
                  </span>
                </div>
                <div className="w-1/2" />
              </div>

              {/* 2021 */}
              <div className="relative flex items-center min-h-[180px]">
                <div className="w-1/2" />
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center z-10">
                  <span className="bg-[#00BFFF] text-white rounded-full px-4 py-2 font-bold text-lg shadow-lg">
                    2021
                  </span>
                </div>
                <div className="w-1/2 flex justify-start pl-8">
                  <div
                    className={`rounded-lg shadow-lg p-8 w-full max-w-md mr-auto transition-transform duration-300 hover:scale-105 hover:shadow-2xl ${
                      theme === "dark" ? "bg-[#222]" : "bg-white"
                    }`}
                  >
                    <div className="font-bold mb-2" style={{ color: "#00BFFF" }}>
                      2021
                    </div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Regional Expansion
                    </h3>
                    <p className={theme === "dark" ? "text-gray-200" : "text-gray-700"}>
                      Expanded operations to 3 new cities, increasing our property portfolio
                      and client base.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2022 */}
              <div className="relative flex items-center min-h-[180px]">
                <div className="w-1/2 flex justify-end pr-8">
                  <div
                    className={`rounded-lg shadow-lg p-8 w-full max-w-md ml-auto transition-transform duration-300 hover:scale-105 hover:shadow-2xl ${
                      theme === "dark" ? "bg-[#222]" : "bg-white"
                    }`}
                  >
                    <div className="font-bold mb-2" style={{ color: "#00BFFF" }}>
                      2022
                    </div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Luxury Properties Launch
                    </h3>
                    <p className={theme === "dark" ? "text-gray-200" : "text-gray-700"}>
                      Introduced a premium range of luxury homes and commercial properties
                      for elite clients.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center z-10">
                  <span className="bg-[#00BFFF] text-white rounded-full px-4 py-2 font-bold text-lg shadow-lg">
                    2022
                  </span>
                </div>
                <div className="w-1/2" />
              </div>

              {/* 2023 */}
              <div className="relative flex items-center min-h-[180px]">
                <div className="w-1/2" />
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center z-10">
                  <span className="bg-[#00BFFF] text-white rounded-full px-4 py-2 font-bold text-lg shadow-lg">
                    2023
                  </span>
                </div>
                <div className="w-1/2 flex justify-start pl-8">
                  <div
                    className={`rounded-lg shadow-lg p-8 w-full max-w-md mr-auto transition-transform duration-300 hover:scale-105 hover:shadow-2xl ${
                      theme === "dark" ? "bg-[#222]" : "bg-white"
                    }`}
                  >
                    <div className="font-bold mb-2" style={{ color: "#00BFFF" }}>
                      2023
                    </div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Green Housing Initiative
                    </h3>
                    <p className={theme === "dark" ? "text-gray-200" : "text-gray-700"}>
                      Launched eco-friendly housing projects focusing on sustainability and
                      energy efficiency.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2024 */}
              <div className="relative flex items-center min-h-[180px]">
                <div className="w-1/2 flex justify-end pr-8">
                  <div
                    className={`rounded-lg shadow-lg p-8 w-full max-w-md ml-auto transition-transform duration-300 hover:scale-105 hover:shadow-2xl ${
                      theme === "dark" ? "bg-[#222]" : "bg-white"
                    }`}
                  >
                    <div className="font-bold mb-2" style={{ color: "#00BFFF" }}>
                      2024
                    </div>
                    <h3
                      className={`text-xl font-bold mb-2 ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      50,000+ Happy Clients
                    </h3>
                    <p className={theme === "dark" ? "text-gray-200" : "text-gray-700"}>
                      Reached a milestone of serving over 50,000 satisfied clients across
                      multiple cities.
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center z-10">
                  <span className="bg-[#00BFFF] text-white rounded-full px-4 py-2 font-bold text-lg shadow-lg">
                    2024
                  </span>
                </div>
                <div className="w-1/2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values Cards Section */}
      <section className={`w-full py-16 ${theme === "dark" ? "bg-[#222]" : "bg-[#00BFFF]"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Our Vision, Mission & Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 - Vision */}
            <div className="relative rounded-3xl p-8 flex flex-col items-center bg-white shadow-lg transition-transform duration-300 hover:scale-105">
              <div className="bg-[#00BFFF] rounded-full p-5 mb-4 shadow-lg flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21v-6a9 9 0 0118 0v6H3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#00BFFF] text-center">Our Vision</h3>
              <p className="text-gray-700 text-left">
                To become the most trusted real estate company delivering dream homes and commercial spaces,
                empowering clients to invest wisely and live comfortably.
              </p>
            </div>

            {/* Card 2 - Mission */}
            <div className="relative rounded-3xl p-8 flex flex-col items-center bg-white shadow-lg transition-transform duration-300 hover:scale-105">
              <div className="bg-[#00BFFF] rounded-full p-5 mb-4 shadow-lg flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#00BFFF] text-center">Our Mission</h3>
              <p className="text-gray-700 text-left">
                Provide exceptional real estate services with integrity and transparency. Help clients find perfect
                residential and commercial properties seamlessly.
              </p>
            </div>

            {/* Card 3 - Values */}
            <div className="relative rounded-3xl p-8 flex flex-col items-center bg-white shadow-lg transition-transform duration-300 hover:scale-105">
              <div className="bg-[#00BFFF] rounded-full p-5 mb-4 shadow-lg flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8l-4 4h8l-4-4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#00BFFF] text-center">Our Values</h3>
              <ul className="text-gray-700 list-disc list-inside space-y-2 text-left">
                <li>Integrity, transparency, and dedication in every transaction</li>
                <li>Client satisfaction and trust above all</li>
                <li>Innovation in property solutions and sustainability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Construction Cost Estimator */}
    <section
  className={`w-full min-h-screen flex items-center justify-center p-6 transition-colors duration-300 
  ${theme === "dark" ? "bg-[#181818] text-white" : "bg-[#e6f7ff] text-gray-900"}`}
>
  <div
    className={`rounded-2xl shadow-2xl w-full max-w-4xl p-8 transition-colors duration-300
    ${theme === "dark" ? "bg-gray-900" : "bg-white"}`}
  >
    <h2
      className="text-3xl md:text-4xl font-bold text-center mb-6"
      style={{ color: "#00BFFF" }}
    >
      Construction Cost Estimator
    </h2>

    <form
      onSubmit={calculateEstimate}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {/* Area */}
      <div>
        <label
          className={`block mb-2 font-medium ${
            theme === "dark" ? "text-gray-200" : "text-gray-800"
          }`}
        >
          Built-up Area (sqft)
        </label>
        <input
          type="number"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          required
          className={`w-full px-4 py-2 rounded-lg border transition 
            ${theme === "dark"
              ? "bg-gray-800 border-gray-600 text-white focus:ring-[#00BFFF]"
              : "bg-gray-50 border-gray-300 text-gray-900 focus:ring-[#00BFFF]"}`}
        />
      </div>

      {/* Floors */}
      <div>
        <label
          className={`block mb-2 font-medium ${
            theme === "dark" ? "text-gray-200" : "text-gray-800"
          }`}
        >
          Number of Floors
        </label>
        <input
          type="number"
          min="1"
          value={floors}
          onChange={(e) => setFloors(e.target.value)}
          required
          className={`w-full px-4 py-2 rounded-lg border transition 
            ${theme === "dark"
              ? "bg-gray-800 border-gray-600 text-white focus:ring-[#00BFFF]"
              : "bg-gray-50 border-gray-300 text-gray-900 focus:ring-[#00BFFF]"}`}
        />
      </div>

      {/* Quality */}
      <div>
        <label
          className={`block mb-2 font-medium ${
            theme === "dark" ? "text-gray-200" : "text-gray-800"
          }`}
        >
          Construction Quality
        </label>
        <select
          value={quality}
          onChange={(e) => setQuality(e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border transition 
            ${theme === "dark"
              ? "bg-gray-800 border-gray-600 text-white"
              : "bg-gray-50 border-gray-300 text-gray-900"}`}
        >
          <option value="standard">Standard</option>
          <option value="premium">Premium</option>
          <option value="luxury">Luxury</option>
        </select>
      </div>

      {/* Location */}
      <div>
        <label
          className={`block mb-2 font-medium ${
            theme === "dark" ? "text-gray-200" : "text-gray-800"
          }`}
        >
          Project Location
        </label>
        <select
          value={projectLocation}
          onChange={(e) => setProjectLocation(e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border transition 
            ${theme === "dark"
              ? "bg-gray-800 border-gray-600 text-white"
              : "bg-gray-50 border-gray-300 text-gray-900"}`}
        >
          <option value="urban">Urban</option>
          <option value="semiUrban">Semi-Urban</option>
          <option value="rural">Rural</option>
        </select>
      </div>

      {/* Extras */}
      <div className="md:col-span-2 flex flex-col gap-3">
        <label
          className={`block mb-2 font-medium ${
            theme === "dark" ? "text-gray-200" : "text-gray-800"
          }`}
        >
          Additional Services
        </label>
        <div className="flex gap-6 flex-wrap">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={extras.interior}
              onChange={(e) =>
                setExtras({ ...extras, interior: e.target.checked })
              }
              className="accent-[#00BFFF]"
            />
            Interior Work (+ ₹400/sqft)
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={extras.landscaping}
              onChange={(e) =>
                setExtras({ ...extras, landscaping: e.target.checked })
              }
              className="accent-[#00BFFF]"
            />
            Landscaping (+ ₹200/sqft)
          </label>
        </div>
      </div>

      {/* Button */}
      <div className="md:col-span-2 flex justify-center">
        <button
          type="submit"
          className="px-8 py-3 rounded-lg bg-[#00BFFF] text-white font-semibold 
            hover:bg-blue-500 focus:ring-4 focus:ring-blue-300 transition"
        >
          Calculate Estimate
        </button>
      </div>
    </form>

    {/* Result */}
    {estimate && (
      <div className="mt-8 text-center">
        <h3 className="text-2xl font-bold">Estimated Cost</h3>
        <p
          className="text-3xl font-extrabold mt-2"
          style={{ color: "#00BFFF" }}
        >
          ₹ {estimate}
        </p>
      </div>
    )}
  </div>
</section>


      {/* Awards & Certificates Section */}
      <section className={`w-full py-16 ${theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Left */}
          <div>
            <h2 className="text-4xl font-bold mb-6" style={{ color: "#00BFFF" }}>
              Awards & Certificates
            </h2>
            <p className={`text-lg mb-4 ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}>
              Our commitment to excellence in real estate has been recognized by industry leaders
              and organizations. Over the years, we have received numerous awards and certificates
              for innovation, quality service, and client satisfaction.
            </p>
            <ul className={`list-disc pl-5 space-y-2 ${theme === "dark" ? "text-gray-200" : "text-gray-700"}`}>
              <li>Best Real Estate Agency 2022 - Global Property Awards</li>
              <li>Top 10 Innovative Property Solutions 2023 - Realty Excellence</li>
              <li>Fastest Growing Real Estate Company 2024 - Business Insights</li>
              <li>Certified by National Association of Realtors</li>
            </ul>
          </div>

          {/* Image Right */}
          <div className="flex justify-center">
            <img
              src={missionImg}
              alt="Awards & Certificates"
              className="rounded-2xl shadow-xl w-full max-w-md object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Agents & Experts Section */}
      <section className={`w-full py-16 ${theme === "dark" ? "bg-[#222]" : "bg-[#00BFFF]"}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Meet Our Real Estate Experts
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {/* Agent 1 */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105">
              <img src={e1} alt="Agent 1" className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Priya Sharma</h3>
                <p className="text-white text-sm">
                  Senior Residential Agent specializing in luxury apartments and family homes. Over 10 years of
                  experience helping clients find their dream property.
                </p>
              </div>
            </div>

            {/* Agent 2 */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105">
              <img src={e2} alt="Agent 2" className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Rahul Verma</h3>
                <p className="text-white text-sm">
                  Commercial Real Estate Expert with a strong track record in office spaces and retail properties.
                  Passionate about maximizing client investments.
                </p>
              </div>
            </div>

            {/* Agent 3 */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105">
              <img src={e3} alt="Agent 3" className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Anita Desai</h3>
                <p className="text-white text-sm">
                  Property Investment Advisor helping clients identify high-value investment opportunities and build
                  profitable real estate portfolios.
                </p>
              </div>
            </div>

            {/* Agent 4 */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105">
              <img src={e4} alt="Agent 4" className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Suresh Kumar</h3>
                <p className="text-white text-sm">
                  Commercial Leasing Specialist with expertise in office and retail space negotiations, ensuring
                  seamless property deals.
                </p>
              </div>
            </div>

            {/* Agent 5 */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105">
              <img src={e5} alt="Agent 5" className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Meera Joshi</h3>
                <p className="text-white text-sm">
                  Residential Leasing & Sales Expert helping families find their ideal homes with a personalized
                  approach and attention to detail.
                </p>
              </div>
            </div>

            {/* Agent 6 */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105">
              <img src={e6} alt="Agent 6" className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
                <h3 className="text-2xl font-bold text-white mb-2">Vikram Singh</h3>
                <p className="text-white text-sm">
                  Luxury Property Consultant focusing on high-end residential and commercial properties, providing
                  clients with premium real estate solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Impact Section */}
      <section
        className={`py-20 ${theme === "dark" ? "bg-[#181818]" : "bg-[#e6f7ff]"}`}
        style={{ borderRadius: "100px 0 100px 0" }}
      >
        <div className="container mx-auto px-6">
          <h2
            className={`text-4xl font-bold text-center mb-16 ${
              theme === "dark" ? "text-white" : "text-black"
            }`}
          >
            Our <span style={{ color: "#00bfff" }}>Community Impact</span> in Real Estate
          </h2>

          <div className="grid gap-10 md:grid-cols-3">
            {/* Card 1 */}
            <div
              className={`rounded-2xl p-8 shadow-lg transform transition duration-300 hover:-translate-y-2 ${
                theme === "dark" ? "bg-[#222]" : "bg-white"
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#00BFFF]/10 mb-4">🏠</div>
                <h3 className={`text-xl font-semibold mb-3 ${"text-[#00BFFF]"}`}>Affordable Housing</h3>
                <p className={`mb-4 text-justify ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}>
                  We are committed to developing affordable homes for families, ensuring comfort, safety, and modern
                  amenities.
                </p>
                <span className="inline-block bg-[#00BFFF] text-white font-semibold px-5 py-2 rounded-full shadow-md">
                  500+ Homes Built
                </span>
              </div>
            </div>

            {/* Card 2 */}
            <div
              className={`rounded-2xl p-8 shadow-lg transform transition duration-300 hover:-translate-y-2 ${
                theme === "dark" ? "bg-[#222]" : "bg-white"
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#00BFFF]/10 mb-4">🌿</div>
                <h3 className={`text-xl font-semibold mb-3 ${"text-[#00BFFF]"}`}>Green Communities</h3>
                <p className={`mb-4 text-justify ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}>
                  Our eco-friendly projects feature solar energy, parks, and sustainable construction practices.
                </p>
                <span className="inline-block bg-[#00BFFF] text-white font-semibold px-5 py-2 rounded-full shadow-md">
                  20+ Eco Projects
                </span>
              </div>
            </div>

            {/* Card 3 */}
            <div
              className={`rounded-2xl p-8 shadow-lg transform transition duration-300 hover:-translate-y-2 ${
                theme === "dark" ? "bg-[#222]" : "bg-white"
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#00BFFF]/10 mb-4">👷</div>
                <h3 className={`text-xl font-semibold mb-3 ${"text-[#00BFFF]"}`}>Employment Opportunities</h3>
                <p className={`mb-4 text-justify ${theme === "dark" ? "text-gray-300" : "text-gray-700"}`}>
                  Through real estate development, we create jobs and empower local communities with economic growth.
                </p>
                <span className="inline-block bg-[#00BFFF] text-white font-semibold px-5 py-2 rounded-full shadow-md">
                  2,000+ Jobs Created
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
