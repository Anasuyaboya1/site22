import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import backgroudvedio from "../assets/contactus vedio.mp4";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  Building2,
  Users,
  ChevronDown,
  Linkedin,
  Instagram,
  Facebook
} from "lucide-react";

const ContactUs = () => {
  // ✅ Theme state
  const [theme, setTheme] = useState("light");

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

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  // ✅ FAQ state
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How can I schedule a property visit?",
      answer:
        "You can book a visit through our contact form, call us, or WhatsApp directly. Our team will confirm your appointment within 24 hours."
    },
    {
      question: "Do you assist with home loans?",
      answer:
        "Yes! We partner with leading banks to provide assistance with home loan approvals and documentation."
    },
    {
      question: "Where are your offices located?",
      answer:
        "We have offices in multiple cities across India. Check the offices section for more details."
    },
    {
      question: "Can I list my property with your agency?",
      answer:
        "Absolutely. Please contact our sales team, and we’ll guide you through the listing process."
    }
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        theme === "dark" ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
       

      {/* 1) HERO SECTION */}
      <section className="relative w-full h-screen">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={backgroudvedio}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold text-white text-center drop-shadow-lg"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      {/* 2) QUICK CONTACT CARDS */}
      <section className="py-20 px-6 md:px-20 grid md:grid-cols-4 gap-6 text-center">
        {[
          { icon: <Phone />, title: "Call Us", info: "+91 98765 43210" },
          { icon: <Mail />, title: "Email", info: "info@realestate.com" },
          { icon: <MessageSquare />, title: "WhatsApp", info: "+91 98765 43210" },
          { icon: <MapPin />, title: "Visit", info: "Hyderabad, India" }
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className={`p-6 rounded-2xl shadow-lg transition-colors ${
              theme === "dark" ? "bg-gray-800" : "bg-gray-100"
            }`}
          >
            <div className="text-blue-600 dark:text-blue-400 flex justify-center mb-4">
              {card.icon}
            </div>
            <h3 className="font-bold text-lg mb-2">{card.title}</h3>
            <p>{card.info}</p>
          </motion.div>
        ))}
      </section>

      {/* 3) CONTACT FORM */}
      <section className="py-20 px-6 md:px-20">
        <div
          className={`max-w-3xl mx-auto transition-colors ${
            theme === "dark" ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          <h2 className="text-3xl font-bold text-center mb-8">
            Send Us a Message
          </h2>
          <form className="grid gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="p-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
            ></textarea>
            <button
              type="submit"
              className="px-6 py-3 flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              Send <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

      {/* 4) OFFICES & MAP */}
      <section className="py-20 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">Our Offices</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Building2 className="text-blue-600 dark:text-blue-400 w-6 h-6" />
              <div>
                <h3 className="font-bold">Hyderabad</h3>
                <p>Madhapur, HiTech City</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="text-blue-600 dark:text-blue-400 w-6 h-6" />
              <div>
                <h3 className="font-bold">Office Hours</h3>
                <p>Mon - Sat, 9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.19949928722!2d78.3826!3d17.4478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93c5a49d6f11%3A0x99d68b41b8c0f9a5!2sHitech%20City%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1616400830105!5m2!1sen!2sin"
            width="100%"
            height="300"
            allowFullScreen=""
            loading="lazy"
            className="rounded-2xl shadow-lg"
          ></iframe>
        </div>
      </section>

      {/* 5) TEAM */}
      <section
        className={`py-20 px-6 md:px-20 transition-colors ${
          theme === "dark" ? "bg-gray-900" : "bg-gray-50"
        }`}
      >
        <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Rahul Sharma", role: "Sales Manager" },
            { name: "Ananya Gupta", role: "Marketing Lead" },
            { name: "Vikram Singh", role: "Customer Support" }
          ].map((member, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className={`p-6 rounded-2xl shadow-lg text-center transition-colors ${
                theme === "dark" ? "bg-gray-800" : "bg-white"
              }`}
            >
              <Users className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="font-bold">{member.name}</h3>
              <p>{member.role}</p>
              <div className="flex justify-center gap-3 mt-3 text-blue-600 dark:text-blue-400">
                <Linkedin className="w-5 h-5 cursor-pointer" />
                <Instagram className="w-5 h-5 cursor-pointer" />
                <Facebook className="w-5 h-5 cursor-pointer" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6) FAQ */}
      <section className="py-20 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border-b border-gray-300 dark:border-gray-700 py-4"
            >
              <button
                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                className="flex justify-between items-center w-full font-medium text-left"
              >
                {faq.question}
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    openFAQ === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openFAQ === i && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 text-gray-600 dark:text-gray-300"
                >
                  {faq.answer}
                </motion.p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
